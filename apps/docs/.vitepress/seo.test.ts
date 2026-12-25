// @vitest-environment node
import { globSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { describePage, llmsTxt, pagePath, seoHead, titleTemplate } from './seo';

const docsDir = resolve(import.meta.dirname, '..');
const pages = globSync('{guide,vue,web,react-native,icons,email,core}/*.md', {
  cwd: docsDir,
}).map(path => {
  const markdown = readFileSync(resolve(docsDir, path), 'utf8');
  const written = markdown.match(/^---\n[\s\S]*?^description:\s*(.+)$/m)?.[1];
  return {
    path,
    heading: markdown.match(/^# (.+)$/m)?.[1] ?? '',
    description: written ?? describePage(markdown) ?? '',
  };
});

const page = {
  relativePath: 'vue/button.md',
  heading: 'Button',
  title: 'Button – Vue component | grundtone',
  description: 'A button.',
};

describe('pagePath', () => {
  it.each([
    ['index.md', '/'],
    ['icons/index.md', '/icons/'],
    ['vue/button.md', '/vue/button.html'],
  ])('%s is served at %s', (path, url) => expect(pagePath(path)).toBe(url));
});

describe('describePage', () => {
  it('takes the first paragraph of prose, without its markup', () => {
    const markdown =
      '---\nlayout: doc\n---\n# Button\n\n<ButtonDemo />\n\n```ts\nconst no = 1;\n\nno();\n```\n\nImport it:\n\n- no\n\nA **bold** [link](/x) and `code`\non two lines.\n\nLater.';
    expect(describePage(markdown)).toBe('A bold link and code on two lines.');
  });

  it('keeps whole sentences when it has to shorten', () => {
    const first = `${'word '.repeat(15)}end.`;
    expect(describePage(`${first} ${'more '.repeat(30)}`)).toBe(first);
  });

  it('keeps whole words when the first sentence is too long', () => {
    const text = describePage('sentence '.repeat(40))!;
    expect(text.length).toBeLessThanOrEqual(160);
    expect(text).toMatch(/sentence…$/);
  });

  it('drops tags, but keeps one that is written as code', () => {
    expect(describePage('Text<br> about `<nav>`.')).toBe('Text about <nav>.');
  });

  it('has nothing to say about a page without prose', () => {
    expect(describePage('# Title\n\n| a | b |\n')).toBeUndefined();
  });
});

describe('the pages', () => {
  it('all have a description that says something', () => {
    const poor = pages.filter(p => p.description.length < 40);
    expect(poor.map(p => `${p.path}: ${p.description}`)).toEqual([]);
  });

  it.each([
    ['description', (p: (typeof pages)[number]) => p.description],
    [
      'title',
      (p: (typeof pages)[number]) =>
        titleTemplate(p.path).replace(':title', p.heading),
    ],
  ])('each have their own %s', (_, read) => {
    const seen = new Map<string, string[]>();
    for (const p of pages) {
      seen.set(read(p), [...(seen.get(read(p)) ?? []), p.path]);
    }
    expect([...seen].filter(([, paths]) => paths.length > 1)).toEqual([]);
  });
});

describe('seoHead', () => {
  const head = seoHead(page);
  const json = head.find(([tag]) => tag === 'script')![2]!;

  it('points the canonical address and the share card at the page', () => {
    const url = 'https://docs.grundtone.dev/vue/button.html';
    expect(head).toContainEqual(['link', { rel: 'canonical', href: url }]);
    expect(head).toContainEqual(['meta', { property: 'og:url', content: url }]);
  });

  it('describes the way to the page', () => {
    const trail = JSON.parse(json)['@graph'][1].itemListElement;
    expect(trail.map((step: { name: string }) => step.name)).toEqual([
      'Docs',
      'Vue',
      'Button',
    ]);
  });

  it('cannot be ended early by a text on the page', () => {
    const [, , unsafe] = seoHead({ ...page, heading: '</script>' }).at(-1)!;
    expect(unsafe).not.toContain('</script>');
    expect(JSON.parse(unsafe!)['@graph'][0].headline).toBe('</script>');
  });
});

it('llmsTxt lists the pages under their section', () => {
  expect(llmsTxt([page], 'A design system.')).toBe(
    '# grundtone\n\n> A design system.\n\n## Vue\n\n- [Button](https://docs.grundtone.dev/vue/button.html): A button.\n',
  );
});
