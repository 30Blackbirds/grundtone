#!/usr/bin/env node
/**
 * The changeset gate: every touched publishable package must either be named
 * by a changeset, or have no touched file that ships to consumers.
 *
 * 🔴 REPLACES a bare `changeset status --since=<base>` (riff f9xld6w1).
 * That command has one way to say "no release needed": an EMPTY changeset —
 * the exact file that makes changesets/action@a45c4d59 return before
 * publishing. The gate and the publish path read `.changeset/` with opposite
 * signs, so the cheapest way past the gate switched releases off. Three
 * instances in this repo (#21/#76, #208).
 *
 * Here the honest answer needs no placeholder: if nothing shipped changed,
 * that is printed as the decision and the gate passes.
 *
 * Usage: node scripts/assert-changeset-decision.mjs [baseRef]
 */
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import readChangesets from '@changesets/read';
import {
  changesetRequirement,
  manifestChangeShips,
} from './lib/changeset-requirement.mjs';
import {
  assertPlausible,
  globParents,
  workspaceGlobs,
} from './lib/workspace-packages.mjs';

const root = process.cwd();
const base = process.argv[2] ?? 'origin/main';

// The one place this gate starts a process: every git read goes through here,
// so the PATH lookup is a single site to review rather than one per call.
function git(args, stdio) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio });
}

const changedFiles = git(['diff', '--name-only', `${base}...HEAD`])
  .split('\n')
  .filter(Boolean);

// 🔴 DERIVED FROM pnpm-workspace.yaml, NOT LISTED HERE (riff KH-1101).
// This used to read `['packages', 'apps']` while the workspace globs are
// `packages/*`, `apps/*` AND `apps/playground/*`. A publishable package under a
// parent nobody listed would be covered by neither guard, and the failure is
// SILENT — the gate stays green because its denominator never grew.
//
// Measured honestly when this was written: the hardcoded list missed exactly
// the four playground apps, and all four are `private`, so this gate skipped
// them anyway. It changed no decision. Cured because the failure mode is
// silent, not because it was biting.
function workspacePackages() {
  const parents = assertPlausible(
    globParents(
      workspaceGlobs(readFileSync(join(root, 'pnpm-workspace.yaml'), 'utf8')),
    ),
    2,
    'workspace parents',
  );

  const out = [];
  for (const parent of parents) {
    let entries;
    try {
      entries = readdirSync(join(root, parent));
    } catch {
      continue;
    }
    for (const dir of entries) {
      try {
        const pkg = JSON.parse(
          readFileSync(join(root, parent, dir, 'package.json'), 'utf8'),
        );
        out.push({
          name: pkg.name,
          dir: `${parent}/${dir}`,
          private: Boolean(pkg.private),
        });
      } catch {
        // not a package directory
      }
    }
  }
  return out;
}

const changesets = await readChangesets(root);
const releasedPackages = [
  ...new Set(changesets.flatMap(c => c.releases.map(r => r.name))),
];

// 🔴 An empty changeset is not an answer here either: it names no package, so
// it satisfies nothing below, and assert-release-published.mjs fails the
// release if one ever reaches the default branch.
const empty = changesets
  .filter(c => c.releases.length === 0)
  .map(c => `${c.id}.md`);
if (empty.length > 0) {
  console.error(
    `::error::${empty.join(', ')} declare no releases. An empty changeset switches publishing ` +
      'off on the default branch; delete it. If nothing ships, this gate says so on its own.',
  );
  process.exit(1);
}

// A package manifest is judged by which keys changed (see
// manifestChangeShips): a devDependencies-only bump reaches no consumer.
const mergeBase = git(['merge-base', base, 'HEAD']).trim();

function manifestAt(ref, path) {
  try {
    return JSON.parse(
      git(['show', `${ref}:${path}`], ['ignore', 'pipe', 'ignore']),
    );
  } catch {
    return null;
  }
}

const packages = workspacePackages();
const nonShippingFiles = packages
  .filter(p => !p.private)
  .map(p => `${p.dir}/package.json`)
  .filter(
    f =>
      changedFiles.includes(f) &&
      !manifestChangeShips(manifestAt(mergeBase, f), manifestAt('HEAD', f)),
  );
for (const f of nonShippingFiles) {
  console.log(`· ${f}: only devDependencies changed`);
}

const { ok, decisions } = changesetRequirement({
  changedFiles,
  packages,
  releasedPackages,
  nonShippingFiles,
});

if (decisions.length === 0) {
  console.log(`changeset gate: no publishable package touched vs ${base}`);
  process.exit(0);
}

for (const d of decisions) {
  const mark = d.status === 'needs-changeset' ? '✗' : '✓';
  console.log(`${mark} ${d.name}: ${d.status} — ${d.reason}`);
}

if (!ok) {
  console.error(
    '::error::a touched package ships files to consumers without a changeset. Run `pnpm changeset` ' +
      'and describe the change; do not add an empty changeset.',
  );
  process.exit(1);
}
