import type { HeadConfig } from 'vitepress';

export const DOCS_URL = 'https://docs.grundtone.dev';
export const REPO_URL = 'https://github.com/30Blackbirds/grundtone';

/** Search results show about this much of a description. */
const MAX_DESCRIPTION = 160;

/** `vue/button.md` → `/vue/button.html`, `icons/index.md` → `/icons/` */
export function pagePath(relativePath: string): string {
  return `/${relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html')}`;
}

interface Section {
  name: string;
  /** Where the section starts, for the breadcrumb */
  path: string;
}

const SECTIONS: Record<string, Section> = {
  guide: { name: 'Guide', path: '/guide/welcome.html' },
  vue: { name: 'Vue', path: '/vue/installation.html' },
  web: { name: 'CSS', path: '/web/colors.html' },
  'react-native': { name: 'React Native', path: '/react-native/colors.html' },
  icons: { name: 'Icons', path: '/icons/' },
  email: { name: 'Email', path: '/email/' },
  core: { name: 'Core', path: '/core/package-architecture.html' },
};

const sectionOf = (relativePath: string): Section | undefined =>
  SECTIONS[relativePath.split('/')[0]];

/**
 * What a page is about, after its heading in the title. Three sections have a
 * page called "Button", and a search result has to tell them apart.
 */
export function titleTemplate(relativePath: string): string {
  const [section, page = ''] = relativePath.replace(/\.md$/, '').split('/');
  const kinds: Record<string, string> = {
    vue: /^(installation|nuxt|composables|use-)/.test(page)
      ? 'Vue'
      : 'Vue component',
    web: page.startsWith('c-')
      ? 'CSS component'
      : page.startsWith('el-')
        ? 'CSS element'
        : 'CSS',
    'react-native': 'React Native',
    icons: 'Icons',
    email: 'Email',
  };
  const kind = kinds[section];
  return kind ? `:title – ${kind} | grundtone` : ':title | grundtone';
}

function plainText(markdown: string): string {
  return (
    markdown
      // Tags go, but `<nav>` written as code is a word in the sentence
      .replace(/`([^`]*)`|<[^>]+>/g, '$1')
      .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/[*]|\b_|_\b/g, '')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

/** Shorten to whole sentences when they say enough, else to whole words. */
function shorten(text: string): string {
  if (text.length <= MAX_DESCRIPTION) return text;
  const cut = text.slice(0, MAX_DESCRIPTION);
  const sentence = cut.match(/^.{60,}[.!?](?= )/)?.[0];
  return (
    sentence ?? `${cut.slice(0, cut.lastIndexOf(' ')).replace(/\W+$/, '')}…`
  );
}

/** The first paragraph of prose on a page, as a meta description. */
export function describePage(markdown: string): string | undefined {
  const prose = markdown
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
    .replace(/^ *```[\s\S]*?^ *```/gm, '')
    .split(/\n\s*\n/)
    .map(block => block.trim())
    // Not a heading, tag, table, list, quote or container, nor a lead-in to one
    .find(
      block =>
        /^[\w`*["']/.test(block) &&
        !/^(\*|\d+\.) /.test(block) &&
        !block.endsWith(':'),
    );
  return prose && shorten(plainText(prose));
}

export interface PageMeta {
  relativePath: string;
  /** The page's own heading */
  heading: string;
  /** The full title, as in the browser tab */
  title: string;
  description: string;
}

const publisher = {
  '@type': 'Organization',
  name: '30blackbirds',
  url: 'https://github.com/30Blackbirds',
};

function structuredData({ relativePath, heading, description }: PageMeta) {
  const url = DOCS_URL + pagePath(relativePath);
  if (relativePath === 'index.md') {
    return [
      {
        '@type': 'WebSite',
        name: 'grundtone docs',
        url,
        description,
        publisher,
      },
      {
        '@type': 'SoftwareSourceCode',
        name: 'grundtone',
        description,
        url: 'https://grundtone.dev/',
        codeRepository: REPO_URL,
        license: 'https://opensource.org/license/mit',
        programmingLanguage: ['TypeScript', 'Vue', 'SCSS'],
        author: publisher,
      },
    ];
  }
  const section = sectionOf(relativePath);
  const trail = [
    { name: 'Docs', item: `${DOCS_URL}/` },
    ...(section ? [{ name: section.name, item: DOCS_URL + section.path }] : []),
    { name: heading, item: url },
  ];
  return [
    { '@type': 'TechArticle', headline: heading, description, url, publisher },
    {
      '@type': 'BreadcrumbList',
      itemListElement: trail.map((step, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        ...step,
      })),
    },
  ];
}

/** Canonical address, share card and structured data for one page. */
export function seoHead(page: PageMeta): HeadConfig[] {
  const url = DOCS_URL + pagePath(page.relativePath);
  const property = (name: string, content: string): HeadConfig => [
    'meta',
    { property: name, content },
  ];
  const json = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': structuredData(page),
  });
  return [
    ['link', { rel: 'canonical', href: url }],
    property(
      'og:type',
      page.relativePath === 'index.md' ? 'website' : 'article',
    ),
    property('og:site_name', 'grundtone docs'),
    property('og:title', page.title),
    property('og:description', page.description),
    property('og:url', url),
    property('og:image', `${DOCS_URL}/og.png`),
    property('og:image:width', '1200'),
    property('og:image:height', '630'),
    property('og:image:alt', 'grundtone, a part of 30blackbirds'),
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    // "<" escaped, so no text can end the script element.
    ['script', { type: 'application/ld+json' }, json.replace(/</g, '\\u003c')],
  ];
}

/** llms.txt: every page with its description, for tools that read the docs. */
export function llmsTxt(pages: PageMeta[], summary: string): string {
  const line = (page: PageMeta) =>
    `- [${page.heading}](${DOCS_URL}${pagePath(page.relativePath)}): ${page.description}`;
  const groups = Object.entries(SECTIONS).map(([directory, { name }]) => {
    const own = pages
      .filter(page => page.relativePath.startsWith(`${directory}/`))
      .sort((a, b) => a.relativePath.localeCompare(b.relativePath));
    return own.length ? `## ${name}\n\n${own.map(line).join('\n')}\n` : '';
  });
  return [`# grundtone\n\n> ${summary}\n`, ...groups.filter(Boolean)].join(
    '\n',
  );
}
