// @vitest-environment node
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { contentTypeFor, createZone, publishSite } from './bunny-site.mjs';

const OLD = '2020-01-01T00:00:00.000';

/** A storage zone in memory that answers as Bunny does. */
function fakeBunny(stored = {}) {
  const files = new Map(Object.entries(stored));
  const calls = [];
  /** Return a Response to answer in place of the zone. */
  const intercept = vi.fn();

  function list(dir) {
    const entries = new Map();
    for (const [path, { lastChanged }] of files) {
      if (!path.startsWith(dir)) continue;
      const [name, ...deeper] = path.slice(dir.length).split('/');
      entries.set(name, {
        ObjectName: name,
        IsDirectory: deeper.length > 0,
        LastChanged: lastChanged,
      });
    }
    return entries.size
      ? Response.json([...entries.values()])
      : new Response('', { status: 404 });
  }

  async function fetchImpl(url, { method = 'GET', headers, body } = {}) {
    const { host, pathname } = new URL(url);
    const path = pathname.replace(/^\/zone\//, '');
    calls.push({ method, host, path, headers });
    const answer = await intercept({ method, path });
    if (answer) return answer;
    if (method === 'GET') return list(path);
    if (method === 'DELETE') files.delete(path);
    else
      files.set(path, {
        body: String(body),
        type: headers['Content-Type'],
        lastChanged: new Date().toISOString().replace('Z', ''),
      });
    return new Response('');
  }

  const paths = method =>
    calls.filter(c => c.method === method).map(c => c.path);
  return { files, calls, paths, intercept, fetchImpl };
}

const refuse = status => new Response('no', { status });

let dist;
beforeEach(() => {
  dist = mkdtempSync(join(tmpdir(), 'bunny-site-'));
  vi.stubEnv('SENTRY_DSN', '');
});
afterEach(() => {
  rmSync(dist, { recursive: true, force: true });
  vi.unstubAllEnvs();
});

function build(...paths) {
  for (const path of paths) {
    mkdirSync(dirname(join(dist, path)), { recursive: true });
    writeFileSync(join(dist, path), `new ${path}`);
  }
}

async function publish(bunny, site = {}) {
  const io = { log: vi.fn(), warn: vi.fn(), error: vi.fn() };
  const exit = vi.fn();
  const Sentry = {
    init: vi.fn(),
    makeNodeTransport: vi.fn(),
    startSpan: (_, fn) => fn(),
    captureException: vi.fn(),
    flush: vi.fn(async () => {
      // The process must not end before this.
      expect(exit).not.toHaveBeenCalled();
      return true;
    }),
  };
  await publishSite(
    {
      name: 'example.test',
      packageName: '@example/site',
      dist,
      zone: { name: 'THE_ZONE', value: 'zone' },
      apiKey: { name: 'THE_KEY', value: 'secret-key' },
      ...site,
    },
    { Sentry, fetchImpl: bunny.fetchImpl, wait: async () => {}, io, exit },
  );
  const said = Object.values(io)
    .flatMap(fn => fn.mock.calls)
    .flat()
    .join('\n');
  return { exit, Sentry, said };
}

describe('publishSite', () => {
  it('uploads every file with its type, and the pages last', async () => {
    build('index.html', 'assets/app.js', 'vue/modal.html');
    const bunny = fakeBunny();
    const { exit, said } = await publish(bunny);

    expect(exit).not.toHaveBeenCalled();
    expect(bunny.paths('PUT')[0]).toBe('assets/app.js');
    expect([...bunny.files.keys()].sort()).toEqual([
      'assets/app.js',
      'index.html',
      'vue/modal.html',
    ]);
    expect(bunny.files.get('vue/modal.html')).toMatchObject({
      body: 'new vue/modal.html',
      type: 'text/html; charset=utf-8',
    });
    expect(bunny.calls[0].headers.AccessKey).toBe('secret-key');
    expect(said).toContain('uploaded 3/3');
    expect(said).not.toContain('secret-key');
  });

  it('deletes what the build no longer has, and keeps recent assets', async () => {
    build('index.html');
    const recent = new Date().toISOString().replace('Z', '');
    const bunny = fakeBunny({
      'gone.html': { lastChanged: recent },
      'vue/gone.html': { lastChanged: OLD },
      'assets/recent.js': { lastChanged: recent },
      'assets/old.js': { lastChanged: OLD },
    });
    await publish(bunny);
    expect([...bunny.files.keys()].sort()).toEqual([
      'assets/recent.js',
      'index.html',
    ]);
  });

  it('stays inside its folder when it shares the zone', async () => {
    build('index.html');
    const bunny = fakeBunny({
      'other/index.html': { lastChanged: OLD },
      'site/gone.html': { lastChanged: OLD },
    });
    await publish(bunny, { prefix: '/site/' });
    expect([...bunny.files.keys()].sort()).toEqual([
      'other/index.html',
      'site/index.html',
    ]);
  });

  it('uses the endpoint of the region', async () => {
    build('index.html');
    const bunny = fakeBunny();
    await publish(bunny, { region: 'ny' });
    expect(new Set(bunny.calls.map(c => c.host))).toEqual(
      new Set(['ny.storage.bunnycdn.com']),
    );
  });

  it.each(['', ' ', undefined])(
    'fails before any request when a secret is %j',
    async value => {
      build('index.html');
      const bunny = fakeBunny();
      const { exit, said } = await publish(bunny, {
        apiKey: { name: 'THE_KEY', value },
      });
      expect(exit).toHaveBeenCalledWith(1);
      expect(said).toContain('THE_KEY');
      expect(bunny.calls).toEqual([]);
    },
  );

  it('fails, and deletes nothing, when the build is empty', async () => {
    const bunny = fakeBunny({ 'index.html': { lastChanged: OLD } });
    const { exit } = await publish(bunny);
    expect(exit).toHaveBeenCalledWith(1);
    expect(bunny.calls).toEqual([]);
  });

  it('fails, and deletes nothing, when a file cannot be uploaded', async () => {
    build('index.html');
    const bunny = fakeBunny({ 'gone.html': { lastChanged: OLD } });
    bunny.intercept.mockImplementation(({ method }) =>
      method === 'PUT' ? refuse(403) : undefined,
    );
    const { exit, said } = await publish(bunny);
    expect(exit).toHaveBeenCalledWith(1);
    expect(said).toContain('PUT /index.html → 403');
    expect(bunny.paths('DELETE')).toEqual([]);
  });

  it('says what a 401 means', async () => {
    build('index.html');
    const bunny = fakeBunny();
    bunny.intercept.mockImplementation(({ method }) =>
      method === 'PUT' ? refuse(401) : undefined,
    );
    const { exit, said } = await publish(bunny);
    expect(exit).toHaveBeenCalledWith(1);
    expect(said).toContain('READ-ONLY');
  });

  it('only warns when the cleanup fails', async () => {
    build('index.html');
    const bunny = fakeBunny({ 'gone.html': { lastChanged: OLD } });
    bunny.intercept.mockImplementation(({ method }) =>
      method === 'DELETE' ? refuse(500) : undefined,
    );
    const { exit, said } = await publish(bunny);
    expect(exit).not.toHaveBeenCalled();
    expect(said).toContain('cleanup pass failed');
    expect(said).toContain('Published example.test');
  });

  it('sends the failure to Sentry before the process ends', async () => {
    vi.stubEnv('SENTRY_DSN', 'https://public@o0.ingest.sentry.io/0');
    build('index.html');
    const bunny = fakeBunny();
    bunny.intercept.mockImplementation(() => refuse(403));
    const { exit, Sentry } = await publish(bunny);
    expect(Sentry.captureException).toHaveBeenCalledOnce();
    expect(Sentry.flush).toHaveBeenCalledOnce();
    expect(exit).toHaveBeenCalledWith(1);
  });
});

describe('createZone().put', () => {
  const put = bunny =>
    createZone({
      zone: 'zone',
      apiKey: 'key',
      fetchImpl: bunny.fetchImpl,
      wait: async () => {},
    }).put('a.txt', 'a', 'text/plain');

  it.each([
    ['a server error', () => refuse(503)],
    ['too many requests', () => refuse(429)],
    [
      'a dropped connection',
      () => {
        throw new Error('ECONNRESET');
      },
    ],
  ])('tries again after %s', async (_, fail) => {
    const bunny = fakeBunny();
    bunny.intercept.mockImplementationOnce(fail).mockImplementationOnce(fail);
    await put(bunny);
    expect(bunny.calls).toHaveLength(3);
    expect(bunny.files.has('a.txt')).toBe(true);
  });

  it('gives up after three attempts', async () => {
    const bunny = fakeBunny();
    bunny.intercept.mockImplementation(() => refuse(503));
    await expect(put(bunny)).rejects.toThrow('503');
    expect(bunny.calls).toHaveLength(3);
  });

  it('does not repeat a request that was refused', async () => {
    const bunny = fakeBunny();
    bunny.intercept.mockImplementation(() => refuse(400));
    await expect(put(bunny)).rejects.toMatchObject({ status: 400 });
    expect(bunny.calls).toHaveLength(1);
  });
});

describe('contentTypeFor', () => {
  it('knows the type by the extension, in any case', () => {
    expect(contentTypeFor('a/B.SVG')).toBe('image/svg+xml');
    expect(contentTypeFor('a/unknown.bin')).toBe('application/octet-stream');
  });
});
