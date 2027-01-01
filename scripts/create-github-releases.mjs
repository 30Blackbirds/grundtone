#!/usr/bin/env node
/**
 * Creates a GitHub release for each package that was just published, with the
 * text from its changelog. changesets/action can do this too, but only finds a
 * changelog heading without a date.
 *
 * Used by release.yml, with PUBLISHED_PACKAGES and GH_TOKEN in the env. Safe to
 * run again: a release that exists is left alone. `--dry-run` only prints.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { ghArguments, missingReleases } from './lib/github-releases.mjs';
import { parsePublishedPackages } from './lib/release-decision.mjs';

const packages = new URL('../packages/', import.meta.url);
const read = path => readFileSync(new URL(path, packages), 'utf8');
const gh = (args, input) =>
  execFileSync('gh', args, {
    encoding: 'utf8',
    input,
    stdio: ['pipe', 'pipe', 'inherit'],
  });

const published = parsePublishedPackages(process.env.PUBLISHED_PACKAGES);
if (!published.length) throw new Error('PUBLISHED_PACKAGES names no package');

const folders = new Map(
  readdirSync(packages)
    .filter(name => existsSync(new URL(`${name}/package.json`, packages)))
    .map(name => [JSON.parse(read(`${name}/package.json`)).name, name]),
);
const existing = JSON.parse(
  gh(['release', 'list', '--limit', '1000', '--json', 'tagName']),
).map(({ tagName }) => tagName);

const missing = missingReleases(
  published,
  name => read(`${folders.get(name)}/CHANGELOG.md`),
  existing,
);
for (const release of missing) {
  const args = ghArguments(release);
  if (process.argv.includes('--dry-run')) {
    console.log(`gh ${args.join(' ')}\n${release.notes}\n`);
  } else {
    console.log(gh(args, release.notes).trim());
  }
}
console.log(
  `${missing.length} of ${published.length} release(s) were missing.`,
);
