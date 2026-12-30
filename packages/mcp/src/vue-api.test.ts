// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { resolve } from 'node:path';
import { buildCatalog } from './catalog';
import { extractCssVars } from './css-vars';
import { readVueApi } from './vue-api';

const root = resolve(__dirname, '../../..');
const catalog = buildCatalog(root);
const component = (name: string) => {
  const doc = catalog.components.find(c => c.name === name);
  if (!doc) throw new Error(`${name} is not in the catalog`);
  return doc;
};
const names = (docs: { name: string }[]) => docs.map(d => d.name);
const prop = (name: string, key: string) =>
  component(name).props.find(p => p.name === key);

/** Read a component written inline, as if it sat in the Tabs folder. */
const read = (script: string, template = '') =>
  readVueApi(
    resolve(root, 'packages/vue/src/molecules/Tabs/Inline.vue'),
    `<script setup lang="ts">${script}</script>\n<template>${template}</template>`,
  );

describe('component API in the catalog', () => {
  it('gives each component of a folder its own props', () => {
    expect(names(component('GTTabs').props)).not.toContain('id');
    expect(names(component('GTTabPanel').props)).toEqual(['id']);
    expect(component('GTNavList').props).toEqual([]);
  });

  it('reads events with their payload', () => {
    expect(component('GTMenuBar').events).toEqual([
      {
        name: 'select',
        payload: 'item: MenuBarItem, menu: MenuBarMenu',
        description: '',
      },
    ]);
    expect(component('GTModal').events).toContainEqual({
      name: 'close',
      payload: '',
      description: '',
    });
  });

  it('reads declared slots with scope type, members and description', () => {
    const label = component('GTMenuBar').slots.find(s => s.name === 'label');
    expect(label?.scope).toBe('MenuBarLabelSlotProps');
    expect(names(label?.scopeProps ?? [])).toEqual(['menu', 'open']);
    expect(label?.description).toMatch(/^Replaces the text/);
  });

  it('reads template slots with the keys they bind', () => {
    expect(component('GTPagination').slots).toEqual([
      { name: 'default', scope: '{ from, to, total }', description: '' },
    ]);
    expect(names(component('GTSummaryItem').slots)).toEqual([
      'default',
      'actions',
    ]);
  });

  it('marks slots named at runtime with a star', () => {
    expect(names(component('GTTable').slots)).toEqual([
      'empty',
      'footer',
      'cell-*',
      'edit-*',
    ]);
    expect(names(component('GTRadioGroup').slots)).toEqual(['content-*']);
  });

  it('reads defaults as values, and leaves undefined out', () => {
    expect(prop('GTTabs', 'variant')?.default).toBe("'underline'");
    expect(prop('GTTable', 'modelValue')?.default).toBe('[]');
    expect(prop('GTCountdown', 'announceAt')?.default).toBe('[30, 10]');
    expect(prop('GTKbd', 'keyNames')?.default).toBe('{}');
    expect(prop('GTTag', 'removeLabel')?.default).toMatch(/^\(label: string\)/);
    expect(prop('GTTable', 'caption')).not.toHaveProperty('default');
  });

  it('lists exposed members and custom properties with their default', () => {
    expect(component('GTRichText').exposed).toEqual(['editor']);
    expect(component('GTMediaGrid').cssVars).toEqual([
      { name: '--gt-media-grid-min', default: '10rem' },
    ]);
    expect(component('GTMediaTile').cssVars).toEqual([]);
    expect(component('GTStatusLamp').cssVars).toEqual([
      {
        name: '--gt-status-lamp-color',
        default: 'var(--color-text-tertiary)',
      },
    ]);
  });

  it('includes the theme provider, whose props come from another package', () => {
    const provider = component('GrundtoneThemeProvider');
    expect(provider.kind).toBe('provider');
    expect(names(provider.props)).toContain('storageKey');
  });
});

describe('icons in the catalog', () => {
  it('lists every icon of the registry with its category', async () => {
    const { iconRegistry } = await import('../../icons/src');
    expect(catalog.icons).toEqual(
      Object.entries(iconRegistry).map(([name, { category }]) => ({
        name,
        category,
      })),
    );
  });
});

describe('readVueApi', () => {
  it('reads defineModel as a prop and its update event', () => {
    const api = read(`
      /** Whether it is open */
      const open = defineModel<boolean>('open', { default: false });
      const value = defineModel<string>({ required: true });
    `);
    expect(api.props).toEqual([
      {
        name: 'open',
        type: 'boolean',
        optional: true,
        description: 'Whether it is open',
        default: 'false',
      },
      {
        name: 'modelValue',
        type: 'string',
        optional: false,
        description: '',
      },
    ]);
    expect(api.events.map(e => [e.name, e.payload])).toEqual([
      ['update:open', 'value: boolean'],
      ['update:modelValue', 'value: string'],
    ]);
  });

  it('reads destructured defaults and props inherited with extends', () => {
    const api = read(`
      import type { TabPanelProps } from './types';
      interface InlineProps extends TabPanelProps { size?: string }
      const { size = 'md' } = defineProps<InlineProps>();
    `);
    expect(api.props.map(p => [p.name, p.default])).toEqual([
      ['id', undefined],
      ['size', "'md'"],
    ]);
  });

  it('reads a generic component, whose script tag holds a ">"', () => {
    const api = readVueApi(
      resolve(root, 'packages/vue/src/molecules/Tabs/Inline.vue'),
      `<script setup lang="ts" generic="T extends Record<string, unknown>">
        interface RowProps<T> { rows: T[] }
        defineProps<RowProps<T>>();
      </script>`,
    );
    expect(api.props.map(p => [p.name, p.type])).toEqual([['rows', 'T[]']]);
  });

  it('reads slot tags with ">" in an attribute, and skips comments', () => {
    const api = read(
      '',
      '<!-- <slot name="old" /> --><slot v-if="a > b" name="row" :is-open="a > b" />',
    );
    expect(api.slots).toEqual([
      { name: 'row', scope: '{ isOpen }', description: '' },
    ]);
  });

  it.each([
    ['props', 'defineProps<MissingProps>()', /cannot find the props type/],
    ['props without a type', "defineProps(['a'])", /no type argument/],
    [
      'an unreadable base',
      'interface P extends Missing {} defineProps<P>()',
      /cannot read what P extends/,
    ],
    ['events', 'defineEmits<Missing>()', /needs a type literal/],
    ['a payload', 'defineEmits<{ a: string }>()', /cannot read the event/],
    ['slots', 'defineSlots<Missing>()', /cannot read the slots/],
  ])('throws on %s it cannot follow', (_, script, message) => {
    expect(() => read(script)).toThrow(message);
  });
});

describe('extractCssVars', () => {
  it('takes the fallback or the first declared value', () => {
    const vars = extractCssVars(`
      .a { --gt-a-color: #{tokens.color('text')}; color: var(--gt-a-color); }
      .a--on { --gt-a-color: red; }
      .b { width: calc(var(--gt-b-size, min(4rem, 10vw)) * 2); }
      .c { z-index: var(--gt-c-z, #{tokens.z-index('modal')}); }
      .d { transition: opacity 1s var(--gt-d-ease, #{tokens.ease('ease-out')}); }
      .e { top: var(--gt-e-top); }
    `);
    expect(Object.fromEntries(vars)).toEqual({
      '--gt-a-color': 'var(--color-text)',
      '--gt-b-size': 'min(4rem, 10vw)',
      '--gt-c-z': 'var(--z-modal)',
      '--gt-d-ease': 'var(--ease-out)',
      '--gt-e-top': undefined,
    });
  });
});
