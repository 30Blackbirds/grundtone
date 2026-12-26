// @vitest-environment node
import { globSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const docs = resolve(import.meta.dirname, '..');

// Every `*-examples.ts` exports one record of examples; CodePreview merges them.
const modules = import.meta.glob<Record<string, Record<string, string>>>(
  './theme/*-examples.ts',
  { eager: true },
);
const examples = Object.assign(
  {},
  ...Object.values(modules).flatMap(module => Object.values(module)),
) as Record<string, string>;

const previews = globSync('**/*.md', {
  cwd: docs,
  exclude: ['node_modules/**', '**/node_modules/**'],
}).flatMap(page =>
  [
    ...readFileSync(resolve(docs, page), 'utf8').matchAll(
      /<CodePreview\b([^>]*)>/g,
    ),
  ].map(match => ({ page, attributes: match[1]! })),
);

describe('CodePreview', () => {
  it('shows an example everywhere it is used', () => {
    expect(previews.length).toBeGreaterThan(200);
    const empty = previews.filter(({ attributes }) => {
      if (/\s:?code=/.test(attributes)) return false;
      const name = attributes.match(/\sname="([^"]*)"/)?.[1];
      return !name || !examples[name];
    });
    expect(empty).toEqual([]);
  });
});
