import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { componentCount, componentGroups, docsPage } from './components';

const docs = resolve(import.meta.dirname, '../../docs/vue');
/** Docs pages in the same folder that are not about a component. */
const OTHER = /^(installation|nuxt|composables|use-.*)$/;

describe('the component list', () => {
  const slugs = componentGroups.flatMap(g => g.items.map(([slug]) => slug));

  it('names every documented component once', () => {
    const pages = readdirSync(docs)
      .filter(file => file.endsWith('.md'))
      .map(file => file.slice(0, -'.md'.length))
      .filter(page => !OTHER.test(page));
    expect([...slugs].sort()).toEqual(pages.sort());
    expect(componentCount).toBe(pages.length);
  });

  it('links to the page the docs site serves', () => {
    expect(docsPage('vue/button')).toBe(
      'https://docs.grundtone.dev/vue/button.html',
    );
  });
});
