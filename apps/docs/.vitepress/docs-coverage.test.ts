// @vitest-environment node
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  buildCatalog,
  type ComponentDoc,
} from '../../../packages/mcp/src/catalog';
import { componentGaps, docsGaps } from './docs-coverage';
import knownGaps from './docs-gaps.json';

const root = resolve(import.meta.dirname, '../../..');
const catalog = buildCatalog(root);
const gaps = docsGaps(catalog, resolve(root, 'apps/docs'));

/** Entries in docs-gaps.json. Lower it with every entry removed; never raise it. */
const KNOWN_GAPS = 2;

describe('Vue component docs cover the public API', () => {
  it('has a page for every component, with every prop, event and slot', () => {
    const missing = gaps.filter(gap => !knownGaps.includes(gap));
    expect(missing, `not in apps/docs/vue: ${missing.join(', ')}`).toEqual([]);
  });

  it('has no stale entry in docs-gaps.json, and none added', () => {
    const stale = knownGaps.filter(gap => !gaps.includes(gap));
    expect(stale, `remove from docs-gaps.json: ${stale.join(', ')}`).toEqual(
      [],
    );
    expect(knownGaps).toHaveLength(KNOWN_GAPS);
  });

  it('sees exactly the components @grundtone/vue exports', () => {
    const index = readFileSync(
      resolve(root, 'packages/vue/src/index.ts'),
      'utf8',
    );
    const exported = [...index.matchAll(/^export \{([^}]*)\}/gm)]
      .flatMap(([, names]) => names.split(','))
      .map(name => name.trim().replace(/^default as /, ''))
      .filter(name => /^GT[A-Z][a-z]|Provider$/.test(name));
    expect(catalog.components.map(c => c.name).sort()).toEqual(exported.sort());
  });
});

describe('the overviews in packages/vue', () => {
  const names = [
    ...catalog.components.map(component => component.name),
    ...readFileSync(
      resolve(root, 'packages/vue/src/index.ts'),
      'utf8',
    ).matchAll(/^export \{ (use\w+)/gm),
  ].map(name => (typeof name === 'string' ? name : name[1]!));

  it.each(['README.md', 'CLAUDE.md'])('name everything in %s', file => {
    const text = readFileSync(resolve(root, 'packages/vue', file), 'utf8');
    const missing = names.filter(
      name => !new RegExp(`\\b${name}\\b`).test(text),
    );
    expect(missing, `add to packages/vue/${file}`).toEqual([]);
  });
});

describe('componentGaps', () => {
  const component = (name: string): ComponentDoc => {
    const doc = catalog.components.find(c => c.name === name);
    if (!doc) throw new Error(`${name} is not in the catalog`);
    return doc;
  };
  const siblings = ['GTTabs', 'GTTabPanel'];
  const gapsOf = (name: string, page: string) =>
    componentGaps(component(name), siblings, () => page);
  const table = (header: string, ...names: string[]) =>
    [`| ${header} | Type |`, '| --- | --- |']
      .concat(names.map(name => `| \`${name}\` | x |`))
      .join('\n');

  it('names every prop, event and slot an empty page leaves out', () => {
    const { props, events, slots } = component('GTTabs');
    const missing = gapsOf('GTTabs', '# Tabs');
    expect(missing).toHaveLength(props.length + events.length + slots.length);
    expect(missing).toEqual(
      expect.arrayContaining([
        'GTTabs prop tabs',
        'GTTabs event update:modelValue',
        'GTTabs slot default',
      ]),
    );
  });

  it('reports a component without a page', () => {
    const { docsUrl: _, ...doc } = component('GTTabs');
    expect(componentGaps(doc, siblings, () => '')).toEqual(['GTTabs page']);
  });

  it("does not count a sibling's table, or a table that describes a type", () => {
    const page = [
      '## GTTabs props',
      table('Prop', 'id'),
      '### TabItem',
      table('Property', 'id'),
      '## Slots',
      table('Slot', 'default'),
    ].join('\n');
    expect(gapsOf('GTTabPanel', page)).toEqual(['GTTabPanel prop id']);
  });

  it('counts a table under its own heading and one shared by the page', () => {
    const page = [
      '## Props — GTTabPanel',
      table('Prop', 'id'),
      '## Slots',
      table('Slot', 'default'),
    ].join('\n');
    expect(gapsOf('GTTabPanel', page)).toEqual([]);
  });

  it('accepts any placeholder for a slot named at runtime', () => {
    const gapsFor = (slot: string) =>
      componentGaps(component('GTRadioGroup'), ['GTRadioGroup'], () =>
        table('Slot', slot),
      ).filter(gap => gap.includes(' slot '));
    expect(gapsFor('content-{value}')).toEqual([]);
    expect(gapsFor('other')).toEqual(['GTRadioGroup slot content-*']);
  });
});
