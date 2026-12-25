#!/usr/bin/env node
// Fails when a generated site holds source maps: everything in the folder is
// published. Runs in CI and right before the deploy, on the built output,
// because which plugin removes the maps depends on the build's environment.
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = process.argv[2];
if (!root || !existsSync(join(root, 'index.html'))) {
  console.error(`✗ ${root ?? '(no folder given)'} is not a generated site.`);
  process.exit(1);
}

const files = readdirSync(root, { recursive: true }).map(String);
const maps = files.filter(file => file.endsWith('.map'));
for (const map of maps) console.error(`  ✗ ${map}`);
if (maps.length) {
  console.error(`${maps.length} source map(s) in ${root} would be public.`);
  process.exit(1);
}
console.log(`✓ no source maps among ${files.length} files in ${root}`);
