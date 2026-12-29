import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = join(__dirname, 'components');
const sources = readdirSync(root, { recursive: true, encoding: 'utf8' }).filter(
  file => file.endsWith('.tsx'),
);
const code = (file: string) =>
  readFileSync(join(root, file), 'utf8').replace(
    /\/\*[\s\S]*?\*\/|\/\/.*$/gm,
    '',
  );

describe('built-in texts', () => {
  it.each(sources)('%s has no Danish text', file => {
    expect(code(file)).not.toMatch(/[æøå]|\b(Luk|Tilbage|Vis alle|Du har)\b/i);
  });
});

describe('colours', () => {
  // A colour behind a dialog must follow the theme: dark has a darker one.
  it.each(sources)('%s takes see-through black from the theme', file => {
    expect(code(file)).not.toMatch(/rgba\(\s*0\s*,\s*0\s*,\s*0/);
  });
});
