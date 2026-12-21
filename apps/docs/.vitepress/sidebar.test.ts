// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { DefaultTheme } from 'vitepress';
import { describe, expect, it } from 'vitest';
import { COMPONENT_NAMES } from '../../../packages/nuxt/src/registrations';
import config from './config';

const docsDir = resolve(import.meta.dirname, '..');
const sidebar = config.themeConfig!.sidebar as Record<
  string,
  DefaultTheme.SidebarItem[]
>;

/**
 * Pages left out on purpose: classes the design system no longer ships, and
 * icon pages that /icons/ replaced. Do not add a new page here; link it.
 */
const UNLINKED: Record<string, string[]> = {
  '/web/': [
    '/web/c-article-card',
    '/web/c-article-meta',
    '/web/c-author-card',
    '/web/c-callout',
    '/web/c-product-card',
    '/web/c-product-gallery',
    '/web/icon',
  ],
  '/react-native/': ['/react-native/icons'],
};

const linksIn = (items: DefaultTheme.SidebarItem[]): string[] =>
  items.flatMap(({ link, items: children = [] }) => [
    ...(link ? [link.replace(/#.*$/, '')] : []),
    ...linksIn(children),
  ]);

const pagesIn = (section: string) =>
  readdirSync(resolve(docsDir, `.${section}`))
    .filter(file => file.endsWith('.md'))
    .sort()
    .map(file => section + file.replace(/^index\.md$|\.md$/, ''));

describe('docs sidebar', () => {
  it.each(Object.keys(sidebar))('links every page in %s', section => {
    const links = linksIn(sidebar[section]);
    expect(pagesIn(section).filter(page => !links.includes(page))).toEqual(
      UNLINKED[section] ?? [],
    );
  });

  it.each(Object.keys(sidebar))('has no dead link in %s', section => {
    const pages = pagesIn(section);
    const links = linksIn(sidebar[section]).filter(l => l.startsWith(section));
    expect(links.filter(link => !pages.includes(link))).toEqual([]);
  });
});

describe('Vue component docs', () => {
  it('mention every registered component', () => {
    const text = pagesIn('/vue/')
      .map(page => readFileSync(resolve(docsDir, `.${page}.md`), 'utf8'))
      .join('\n');
    const missing = COMPONENT_NAMES.filter(
      name => !new RegExp(`\\b${name}\\b`).test(text),
    );
    expect(missing).toEqual([]);
  });
});
