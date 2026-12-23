// AUTO-GENERATED file generator — do not edit this script's output manually.
// Source of truth: packages/icons/src/icons/svg/**/*.svg

import { writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';
import { collectPixelIcons } from './pixel-source';
import { collectSvgs } from './svg-source';

const __dirname = dirname(fileURLToPath(import.meta.url));
const svgDir = resolve(__dirname, '../src/icons/svg');
const pixelDir = resolve(__dirname, '../src/icons/pixel');
const outPath = resolve(__dirname, '../src/icons/registry.generated.ts');
const pixelOutPath = resolve(
  __dirname,
  '../src/icons/pixel-registry.generated.ts',
);

const icons = collectSvgs(svgDir);

if (icons.length === 0) {
  console.warn('⚠ No SVG files found in', svgDir);
  process.exit(1);
}

// Check for duplicate names across categories
const seen = new Map<string, string>();
for (const icon of icons) {
  const existing = seen.get(icon.name);
  if (existing) {
    console.error(
      `✗ Duplicate icon name "${icon.name}" in categories "${existing}" and "${icon.category}"`,
    );
    process.exit(1);
  }
  seen.set(icon.name, icon.category);
}

// Collect unique categories in order
const categories = [...new Set(icons.map(i => i.category))];

// Generate TypeScript
const lines: string[] = [
  '// AUTO-GENERATED — do not edit. Source: packages/icons/src/icons/svg/**/*.svg',
  '// Run: pnpm generate:icons',
  '',
  'export interface IconDefinition {',
  '  body: string;',
  '  viewBox: string;',
  '  category?: string;',
  '}',
  '',
  'export const iconRegistry = {',
];

for (const icon of icons) {
  const escapedBody = icon.body
    .replace(/\\/g, String.raw`\\`)
    .replace(/'/g, "\\'");
  lines.push(`  '${icon.name}': {`);
  lines.push(`    body: '${escapedBody}',`);
  lines.push(`    viewBox: '${icon.viewBox}',`);
  lines.push(`    category: '${icon.category}',`);
  lines.push('  },');
}

lines.push('} as const;');
lines.push('');
lines.push('export type IconName = keyof typeof iconRegistry;');
lines.push('');
lines.push(
  `export const iconCategories = ${JSON.stringify(categories)} as const;`,
);
lines.push('');
lines.push('export type IconCategory = (typeof iconCategories)[number];');
lines.push('');

writeFileSync(outPath, lines.join('\n'), 'utf-8');

// The pixel set: the same names and categories, drawn on a 16 by 16 grid.
const pixelIcons = collectPixelIcons(pixelDir, icons);
const pixelLines = [
  '// AUTO-GENERATED — do not edit. Source: packages/icons/src/icons/pixel/*.txt',
  '// Run: pnpm generate:icons',
  '',
  "import type { IconDefinition, IconName } from './registry.generated';",
  '',
  '/**',
  ' * Every icon of `iconRegistry` as a pixel drawing on a 16 by 16 grid, under the',
  ' * same names. Provide it instead of `iconRegistry` to switch the look.',
  ' */',
  'export const pixelIconRegistry: Record<IconName, IconDefinition> = {',
  ...pixelIcons.flatMap(icon => [
    `  '${icon.name}': {`,
    `    body: '${icon.body}',`,
    `    viewBox: '${icon.viewBox}',`,
    `    category: '${icon.category}',`,
    '  },',
  ]),
  '};',
  '',
];
writeFileSync(pixelOutPath, pixelLines.join('\n'), 'utf-8');

// Format with prettier
execSync(`prettier --write "${outPath}" "${pixelOutPath}"`, {
  stdio: 'inherit',
  cwd: resolve(__dirname, '..'),
});

console.log(
  `✓ Generated icon registry with ${icons.length} icons in ${categories.length} categories, line and pixel`,
);
