/**
 * Publishes a built static site to Bunny Edge Storage. The docs and the
 * website both use it; their `scripts/publish-bunny.ts` only says what goes
 * where.
 *
 * A site is mutable, so each deploy overwrites the one before:
 *   1. Upload every file, in parallel and with retries. Hashed assets go
 *      first, so no page goes live before its scripts.
 *   2. Delete what the build no longer has. A failure here is a warning, not a
 *      failed deploy: a leftover file is much less serious. Replaced hashed
 *      assets stay for 7 days, because cached pages still ask for them.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join, relative, sep } from 'node:path';
import {
  applyDeployMode,
  checkUploaded,
  deletableFiles,
  reportBunnyAuthFailure,
  resolveDeployMode,
  sentryZoneRedaction,
  uploadOrder,
} from './bunny-deploy.mjs';

const LABEL = 'publish-bunny';
const AT_ONCE = 12;
const ATTEMPTS = 3;

const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

/** @param {string} path */
export function contentTypeFor(path) {
  return (
    CONTENT_TYPES[extname(path).toLowerCase()] ?? 'application/octet-stream'
  );
}

/** Every file under `dir`, as absolute paths. */
function listFiles(dir) {
  return readdirSync(dir).flatMap(entry => {
    const full = join(dir, entry);
    return statSync(full).isDirectory() ? listFiles(full) : [full];
  });
}

/** Runs `items` through `fn` with at most `limit` in flight at once. */
async function mapLimit(items, limit, fn) {
  let index = 0;
  async function worker() {
    while (index < items.length) await fn(items[index++]);
  }
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, worker),
  );
}

/**
 * One storage zone, over HTTP.
 *
 * @param {object} input
 * @param {string} input.zone
 * @param {string} input.apiKey
 * @param {string} [input.region]   empty = Falkenstein
 * @param {typeof fetch} [input.fetchImpl]
 * @param {(ms: number) => Promise<void>} [input.wait]  between two attempts
 */
export function createZone({
  zone,
  apiKey,
  region,
  fetchImpl = fetch,
  wait = ms => new Promise(r => setTimeout(r, ms)),
}) {
  const host = region
    ? `${region}.storage.bunnycdn.com`
    : 'storage.bunnycdn.com';
  const base = `https://${host}/${zone}`;
  const headers = { AccessKey: apiKey };

  async function put(path, body, contentType) {
    let lastErr;
    for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
      try {
        const res = await fetchImpl(`${base}/${path}`, {
          method: 'PUT',
          headers: { ...headers, 'Content-Type': contentType },
          body,
        });
        if (res.ok) return;
        lastErr = Object.assign(
          new Error(`PUT /${path} → ${res.status} ${await res.text()}`),
          // Carried so the failure path can ask WHICH kind of rejection this
          // was; the message text is for a human, not for a branch.
          { status: res.status },
        );
        if (res.status < 500 && res.status !== 429) break;
      } catch (err) {
        // DNS, a dropped connection, a timeout: these pass, so try again.
        lastErr = err;
      }
      if (attempt < ATTEMPTS) await wait(attempt * 500);
    }
    throw lastErr;
  }

  /**
   * Everything under `dir`; '' is the root of the zone.
   * @returns {Promise<{path: string, lastChanged: string}[]>}
   */
  async function list(dir) {
    const res = await fetchImpl(dir ? `${base}/${dir}/` : `${base}/`, {
      headers,
    });
    if (res.status === 404) return []; // nothing published yet
    if (!res.ok)
      throw new Error(`list /${dir} → ${res.status} ${await res.text()}`);

    const files = [];
    for (const entry of await res.json()) {
      // No leading slash at the root: it breaks the URL of the next list, and
      // the path then matches no local file.
      const path = dir ? `${dir}/${entry.ObjectName}` : entry.ObjectName;
      if (entry.IsDirectory) files.push(...(await list(path)));
      else files.push({ path, lastChanged: entry.LastChanged });
    }
    return files;
  }

  async function remove(path) {
    const res = await fetchImpl(`${base}/${path}`, {
      method: 'DELETE',
      headers,
    });
    if (!res.ok)
      throw new Error(`DELETE /${path} → ${res.status} ${await res.text()}`);
  }

  return { host, put, list, remove };
}

/**
 * @typedef {object} Site
 * @property {string} name         where it is served, for messages
 * @property {string} packageName  for Sentry
 * @property {string} dist         the built site, as an absolute path
 * @property {string} envPrefix    names the two secrets in messages: `<envPrefix>_ZONE` and `_API_KEY`
 * @property {string|undefined} zone
 * @property {string|undefined} apiKey
 * @property {string} [region]
 * @property {string} [prefix]     folder in the zone, to share it with others
 */

/**
 * Publishes `site`. Ends the process with 1 when a secret is missing or an
 * upload fails: the job exists to deploy, so a skip must not look like one.
 *
 * @param {Site} site
 * @param {object} deps
 * @param {typeof import('@sentry/node')} deps.Sentry
 * @param {typeof fetch} [deps.fetchImpl]
 * @param {(ms: number) => Promise<void>} [deps.wait]
 * @param {Pick<Console, 'log'|'warn'|'error'>} [deps.io]
 * @param {(code: number) => void} [deps.exit]
 */
export async function publishSite(
  site,
  { Sentry, fetchImpl, wait, io = console, exit = process.exit },
) {
  const { zone, apiKey } = site;
  const region = site.region?.trim();
  const prefix = site.prefix?.trim().replace(/^\/+|\/+$/g, '') ?? '';

  const sentryEnabled = Boolean(process.env.SENTRY_DSN);
  if (sentryEnabled) {
    Sentry.init({
      dsn: process.env.SENTRY_DSN,
      environment: process.env.SENTRY_ENVIRONMENT ?? 'ci',
      tracesSampleRate: 1.0,
      tags: { script: LABEL, package: site.packageName },
      ...sentryZoneRedaction(zone, Sentry.makeNodeTransport),
    });
  } else {
    io.warn(
      `${LABEL}: SENTRY_DSN not set — upload failures will only surface as a failed CI job, not in Sentry.`,
    );
  }

  const decision = resolveDeployMode({
    required: [
      { name: `${site.envPrefix}_ZONE`, value: zone },
      { name: `${site.envPrefix}_API_KEY`, value: apiKey },
    ],
    label: LABEL,
  });
  applyDeployMode(decision, { warn: io.warn, error: io.error, exit });
  if (decision.mode !== 'deploy') return;

  const storage = createZone({ zone, apiKey, region, fetchImpl, wait });
  const remotePath = file => {
    // `path.relative` returns the separators of the system; Bunny wants `/`.
    const rel = relative(site.dist, file).split(sep).join('/');
    return prefix ? `${prefix}/${rel}` : rel;
  };

  async function upload(files) {
    let uploaded = 0;
    for (const batch of uploadOrder(files, remotePath)) {
      await mapLimit(batch, AT_ONCE, async file => {
        const path = remotePath(file);
        await Sentry.startSpan(
          { name: `bunny.upload ${path}`, op: 'http.client' },
          () => storage.put(path, readFileSync(file), contentTypeFor(file)),
        );
        uploaded++;
      });
    }
    io.log(`  ✓ uploaded ${uploaded}/${files.length} files`);
    // 0 uploaded files is also "done" for a loop; the count is the only
    // difference between "published nothing" and "published something".
    const counted = checkUploaded(uploaded, LABEL);
    if (!counted.ok) throw new Error(counted.reason);
  }

  async function cleanUp(files) {
    const current = new Set(files.map(remotePath));
    const old = deletableFiles(await storage.list(prefix), current, Date.now());
    if (old.length === 0) {
      io.log('  ✓ no orphaned remote files');
      return;
    }
    io.log(`Deleting ${old.length} orphaned remote file(s)...`);
    await mapLimit(old, AT_ONCE, async path => {
      await storage.remove(path);
      io.log(`  ✓ deleted ${path}`);
    });
  }

  let failed = false;
  try {
    const files = listFiles(site.dist);
    if (files.length === 0)
      throw new Error(`${LABEL}: ${site.dist} is empty — run the build first`);
    io.log(
      `Uploading ${files.length} files to the storage zone${prefix ? ` under /${prefix}` : ''}...`,
    );
    await Sentry.startSpan({ name: `${LABEL} upload`, op: 'ci.publish' }, () =>
      upload(files),
    );

    try {
      await Sentry.startSpan(
        { name: `${LABEL} cleanup`, op: 'ci.cleanup' },
        () => cleanUp(files),
      );
    } catch (err) {
      io.warn(
        `${LABEL}: cleanup pass failed (deploy itself already succeeded) —`,
        err instanceof Error ? err.message : err,
      );
      if (sentryEnabled)
        Sentry.captureException(err, { tags: { phase: 'cleanup' } });
    }
    io.log(
      `Published ${site.name} (${files.length} files) to the storage zone.`,
    );
  } catch (err) {
    io.error(
      `${LABEL}: deploy failed —`,
      err instanceof Error ? err.message : err,
    );
    // A bare 401 is not actionable: Bunny answers 401 for a wrong key, a wrong
    // zone, the wrong regional endpoint AND a read-only password.
    await reportBunnyAuthFailure({
      err,
      zone,
      host: storage.host,
      apiKey,
      label: LABEL,
      error: io.error,
      fetchImpl,
    });
    if (sentryEnabled)
      Sentry.captureException(err, { tags: { region: region ?? 'default' } });
    failed = true;
  }
  // Sentry sends in the background; ending the process drops what is left.
  if (sentryEnabled) await Sentry.flush(2000);
  if (failed) exit(1);
}
