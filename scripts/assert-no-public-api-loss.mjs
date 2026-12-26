#!/usr/bin/env node
/**
 * Stops a publish that would remove public API nobody declared as removed.
 *
 * The downgrade gate next to it only compares version numbers, so it is green
 * for a higher version with less in it. This one compares what the published
 * package offers with what the build offers: entry points, exported names (for
 * every entry point with types) and `gt-` keyframes.
 *
 * Removing something on purpose is fine. Declare it in `.api-removals.json`
 * ({"@grundtone/vue": ["GTFoo"]}) and release it as a major.
 *
 * Both sides are read from BUILT .d.ts files, so build the packages first. The
 * list of packages is discovered, and a package that cannot be fetched from npm
 * stops the gate: not being able to look is not the same as nothing being lost.
 */
import { execFileSync } from 'node:child_process';
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { lookupPublished } from './lib/npm-dist-tag.mjs';
import { auditPackage, typeEntries } from './lib/public-api.mjs';
import {
  changesetIgnored,
  publishablePackages,
} from './lib/publishable-packages.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const readJson = file => JSON.parse(readFileSync(file, 'utf8'));

const removalsFile = join(root, '.api-removals.json');
const declared = existsSync(removalsFile) ? readJson(removalsFile) : {};

const fs = { readdirSync, readFileSync };
const packages = publishablePackages(root, fs, {
  ignore: changesetIgnored(root, fs),
}).filter(pkg => !pkg.ignored);
if (!packages.length) {
  console.error(
    '::error::found no publishable packages, so nothing to compare',
  );
  process.exit(1);
}

/** What a package on disk offers: its manifest, types per entry, stylesheet. */
function surfaceOf(name, base, { published = false } = {}) {
  const pkg = readJson(join(base, 'package.json'));
  const types = {};
  for (const [entry, file] of Object.entries(typeEntries(pkg))) {
    const path = join(base, file);
    if (!existsSync(path)) {
      // Broken on npm already: nothing to lose, and the fix must get out.
      if (published) continue;
      throw new Error(
        `${name}: package.json promises types in "${file}" for "${entry}", but ${path} does not exist`,
      );
    }
    types[entry] = readFileSync(path, 'utf8');
  }
  const css = pkg.exports?.['./css'];
  const cssFile = typeof css === 'string' ? join(base, css) : null;
  return {
    pkg,
    types,
    css: cssFile && existsSync(cssFile) ? readFileSync(cssFile, 'utf8') : null,
  };
}

/** Downloads the published package and reads what it offers. */
function publishedSurface(name, version) {
  const dir = mkdtempSync(join(tmpdir(), 'apiloss-'));
  try {
    execFileSync('npm', ['pack', `${name}@${version}`, '--silent'], {
      cwd: dir,
      stdio: 'pipe',
    });
    const tgz = readdirSync(dir).find(f => f.endsWith('.tgz'));
    execFileSync('tar', ['xzf', tgz], { cwd: dir });
    return surfaceOf(name, join(dir, 'package'), { published: true });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

let failed = 0;

for (const { name, dir } of packages) {
  const latest = lookupPublished(name, 'latest');
  if (latest.state === 'unpublished') {
    console.log(`· ${name}: never published, so nothing to lose`);
    continue;
  }

  const audit = auditPackage({
    local: surfaceOf(name, join(root, 'packages', dir)),
    published: publishedSurface(name, latest.version),
    allowedRemovals: declared[name],
  });

  if (audit.removed.length) {
    console.error(
      `::error::${name}: a publish would remove ${audit.removed.length} public name(s) that ` +
        `${latest.version} has: ${audit.removed.join(', ')}. Put them back, or declare them in ` +
        `.api-removals.json and release a major.`,
    );
    failed++;
  } else {
    console.log(
      `✓ ${name}: nothing lost since ${latest.version} (${audit.compared.join(', ')})`,
    );
  }
}

if (failed) {
  console.error(`\n✗ ${failed} package(s) would lose public API.`);
  process.exit(1);
}
console.log('\n✓ no package loses public API.');
