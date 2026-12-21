// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildCatalog } from '../../../packages/mcp/src/catalog';
import { readFolderApi } from './component-api';

const root = resolve(import.meta.dirname, '../../..');
const docsDir = resolve(root, 'apps/docs/vue');
const catalog = buildCatalog(root);

const kebab = (name: string) =>
  name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

/**
 * Gaps that another change closes. The test fails when one is fixed, so the
 * entry has to go with it. Do not add a new entry here; document the API.
 */
const PENDING: Record<string, string[]> = {
  'molecules/Accordion': ['prop transition'],
  'atoms/Icon': ['prop icon', 'prop color'],
};

type Kind = 'props' | 'emits' | 'slots' | 'exposed';
const KIND_OF_HEADER: [RegExp, Kind][] = [
  [/^(prop|property|option|attribute)/i, 'props'],
  [/^(event|emit)/i, 'emits'],
  [/^slot/i, 'slots'],
  [/^(method|exposed|member|name)/i, 'exposed'],
];

/**
 * Names a page documents, by what the table they sit in lists (props, events,
 * slots or methods, told apart by the header's first cell). A name is the first
 * cell without backticks, link syntax and the `@`, `#` and `v-model:` prefixes,
 * split at ` / `, commas and spaces; `v-model` stands for `modelValue`.
 */
function documentedNames(markdown: string): Record<Kind, Set<string>> {
  const found: Record<Kind, Set<string>> = {
    props: new Set(),
    emits: new Set(),
    slots: new Set(),
    exposed: new Set(),
  };
  let kind: Kind | undefined;
  const prose = markdown.replace(/^```[\s\S]*?^```/gm, '');
  for (const line of prose.split('\n')) {
    const cell = line.match(/^\|\s*([^|]+?)\s*\|/)?.[1];
    if (!cell) {
      kind = undefined;
      continue;
    }
    const header = KIND_OF_HEADER.find(([re]) => re.test(cell));
    if (header) kind = header[1];
    if (!kind) continue;
    for (const token of cell
      .replace(/[`[\]]|\([^)]*\)/g, '')
      .split(/[\s,/]+/)) {
      const name = token.replace(/^[@#]|^v-model:?/, '');
      if (name) found[kind].add(name);
      else if (token) {
        found[kind].add('modelValue');
        found.emits.add('update:modelValue');
      }
    }
  }
  return found;
}

const folders = [...new Set(catalog.components.map(c => c.folder))];

describe('Vue component docs cover the public API', () => {
  it.each(folders)('%s', folder => {
    const dir = folder.split('/')[1];
    const page = resolve(docsDir, `${kebab(dir)}.md`);
    expect(existsSync(page), `no docs page for ${folder}`).toBe(true);

    const documented = documentedNames(readFileSync(page, 'utf8'));
    const has = (kind: Kind, name: string) =>
      documented[kind].has(name) || documented[kind].has(kebab(name));
    const inFolder = catalog.components.filter(c => c.folder === folder);
    const api = readFolderApi(resolve(root, 'packages/vue/src', folder));

    const missing = [
      ...[...new Set(inFolder.flatMap(c => c.props.map(p => p.name)))]
        .filter(name => !has('props', name))
        .map(name => `prop ${name}`),
      ...api.emits
        .filter(name => !has('emits', name))
        .map(name => `emit ${name}`),
      ...api.slots
        .filter(name => !has('slots', name))
        .map(name => `slot ${name}`),
      ...api.slotPrefixes
        .filter(
          prefix => ![...documented.slots].some(n => n.startsWith(prefix)),
        )
        .map(prefix => `slot ${prefix}*`),
      ...api.exposed
        .filter(name => !has('exposed', name))
        .map(name => `exposed ${name}`),
    ];
    expect(missing, `missing: ${missing.join(', ')}`).toEqual(
      PENDING[folder] ?? [],
    );
  });
});

describe('component API reader', () => {
  const api = (folder: string) =>
    readFolderApi(resolve(root, 'packages/vue/src', folder));

  it('finds events, slots and exposed members', () => {
    expect(api('molecules/Modal')).toMatchObject({
      emits: ['update:open', 'close'],
    });
    expect(api('molecules/Modal').slots).toEqual(
      expect.arrayContaining(['default']),
    );
    expect(api('molecules/MenuBar').slots).toEqual(['start', 'label', 'end']);
    expect(api('molecules/RichText').exposed).toEqual(['editor']);
  });

  it('keeps slots named at runtime as a prefix', () => {
    expect(api('molecules/RadioGroup').slotPrefixes).toEqual(['content-']);
    expect(api('molecules/Table').slotPrefixes).toEqual(['edit-', 'cell-']);
  });

  it('reads every component a folder exports', () => {
    expect(api('molecules/Toast').emits).toEqual(['dismiss']);
    expect(api('molecules/CommandPalette').emits).toContain('select');
  });
});
