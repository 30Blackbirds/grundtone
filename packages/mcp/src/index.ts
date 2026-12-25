#!/usr/bin/env node
/**
 * grundtone-mcp-server
 *
 * Serves a machine-readable catalog of the @grundtone/vue design system —
 * component APIs (props, slots, events, CSS custom properties, docs links),
 * design tokens, icons, CSS classes, SCSS mixins, the exports of the packages,
 * and recent changes — so
 * agents building UIs across projects get accurate, version-locked knowledge
 * without reading the grundtone source. The catalog is generated from source
 * (see catalog.ts) at build time and read here at runtime.
 */

import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import type { Catalog } from './catalog.js';
import {
  componentMarkdown,
  cssClassLine,
  cssGroupMarkdown,
  cssGroupsMarkdown,
  exportMarkdown,
  exportNamesMarkdown,
  iconsMarkdown,
  scssMarkdown,
  tokensMarkdown,
} from './markdown.js';
import { rankByTerms, searchTerms } from './search.js';

const CHARACTER_LIMIT = 25000;
/** Best matches shown for a search; the count tells how many there are. */
const MAX_HITS = 40;
const MAX_EXPORTS = 15;
const countOf = (shown: number, total: number) =>
  shown < total ? `${shown} best of ${total}` : `${total}`;
const here = dirname(fileURLToPath(import.meta.url));

// Prefer the pre-generated catalog (ships with the package, version-locked to
// the installed @grundtone/vue). Fall back to building live from a repo root
// (GRUNDTONE_ROOT) for local dev inside the monorepo.
async function loadCatalog(): Promise<Catalog> {
  const bundled = join(here, '..', 'catalog.json');
  if (existsSync(bundled)) {
    return JSON.parse(readFileSync(bundled, 'utf8')) as Catalog;
  }
  const root = process.env.GRUNDTONE_ROOT ?? join(here, '..', '..', '..');
  // Loaded only here: it needs the compilers, which are not dependencies of the
  // published package.
  const { buildCatalog } = await import('./catalog.js');
  return buildCatalog(root);
}

const catalog = await loadCatalog();
const byName = new Map(catalog.components.map(c => [c.name.toLowerCase(), c]));

/** The version of this package; package.json is one level up from src and dist. */
function ownVersion(): string {
  const text = readFileSync(join(here, '..', 'package.json'), 'utf8');
  return (JSON.parse(text) as { version: string }).version;
}

function capText(text: string): string {
  if (text.length <= CHARACTER_LIMIT) return text;
  return `${text.slice(0, CHARACTER_LIMIT)}\n\n…truncated. Narrow your query or request a specific component.`;
}

const server = new McpServer({
  name: 'grundtone-mcp-server',
  version: ownVersion(),
});

server.registerTool(
  'grundtone_list_components',
  {
    title: 'List Grundtone components',
    description:
      'List every @grundtone/vue component (atoms, molecules and the theme provider) with its kind and one-line summary. Use this first to discover what the design system offers before building UI, so you reuse existing components instead of reinventing them.',
    inputSchema: {},
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  async () => {
    const output = {
      vueVersion: catalog.vueVersion,
      count: catalog.components.length,
      components: catalog.components.map(c => ({
        name: c.name,
        kind: c.kind,
        summary: c.summary,
      })),
    };
    const md = [
      `# Grundtone components (@grundtone/vue ${catalog.vueVersion}) — ${output.count}`,
      '',
      ...catalog.components.map(
        c => `- **${c.name}** (${c.kind})${c.summary ? ` — ${c.summary}` : ''}`,
      ),
    ].join('\n');
    return {
      content: [{ type: 'text', text: capText(md) }],
      structuredContent: output,
    };
  },
);

server.registerTool(
  'grundtone_get_component',
  {
    title: 'Get a Grundtone component API',
    description:
      'Return the full API of one @grundtone/vue component: every prop with its TypeScript type, optionality, default and description, its slots with their scope, its events with their payload, the --gt-* CSS custom properties it reads or sets, the import path and the docs page. Look up a type named in the answer (e.g. `MenuBarMenu`) with grundtone_search_exports. Use before writing markup so you pass correct names and types. Case-insensitive; accepts "GTButton" or "button".',
    inputSchema: {
      name: z
        .string()
        .min(1)
        .describe('Component name, e.g. "GTDrawer" or "drawer".'),
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  async ({ name }: { name: string }) => {
    const key = name.toLowerCase().startsWith('gt')
      ? name.toLowerCase()
      : `gt${name.toLowerCase()}`;
    const comp = byName.get(name.toLowerCase()) ?? byName.get(key);
    if (!comp) {
      const suggestions = catalog.components
        .filter(c => c.name.toLowerCase().includes(name.toLowerCase()))
        .map(c => c.name);
      return {
        content: [
          {
            type: 'text',
            text: `No component named "${name}". ${suggestions.length ? `Did you mean: ${suggestions.join(', ')}?` : 'Use grundtone_list_components to see all.'}`,
          },
        ],
      };
    }
    return {
      content: [{ type: 'text', text: componentMarkdown(comp) }],
      structuredContent: { ...comp },
    };
  },
);

server.registerTool(
  'grundtone_search_components',
  {
    title: 'Search Grundtone components',
    description:
      'Find components by keyword matched against name, summary, and prop names — e.g. "modal", "overlay", "date", "nav". Several words are matched SEPARATELY and ranked by how many hit, so more words widen the search rather than narrowing it to nothing. Use when you know the UI need but not the component name, so you pick an existing component over building a new one.',
    inputSchema: {
      query: z
        .string()
        .min(2)
        .describe('Keyword to match, e.g. "modal" or "sidebar".'),
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  async ({ query }: { query: string }) => {
    const hits = rankByTerms(catalog.components, query, c => [
      c.name,
      c.summary,
      ...c.props.map(p => p.name),
    ]);
    const output = {
      query,
      count: hits.length,
      components: hits.map(c => ({
        name: c.name,
        kind: c.kind,
        summary: c.summary,
      })),
    };
    // Built before the string: a nested template literal is harder to read
    // than it is short (S4624).
    const quoted = searchTerms(query)
      .map(t => '"' + t + '"')
      .join(', ');
    const md = hits.length
      ? [
          `# Matches for "${query}" — ${hits.length}`,
          '',
          ...hits.map(
            c =>
              `- **${c.name}** (${c.kind})${c.summary ? ` — ${c.summary}` : ''}`,
          ),
        ].join('\n')
      : `No component matches any of: ${quoted}.\n\n` +
        `Each word was tried separately, so this is not a "too many words" ` +
        `result — none of them appears in a component name, summary or prop. ` +
        `Try a different word, or grundtone_list_components for the full list ` +
        `(${catalog.components.length} components, @grundtone/vue ${catalog.vueVersion}).`;
    return {
      content: [{ type: 'text', text: capText(md) }],
      structuredContent: output,
    };
  },
);

server.registerTool(
  'grundtone_list_tokens',
  {
    title: 'List Grundtone design tokens',
    description:
      'Return the design-system token values by category, with the dark-mode value of each colour that has its own: colors, space, radius, shadow, z-index, duration, easing, font-family, font-size, font-weight, line-height and border-width. Use these instead of hardcoding hex/spacing values; reference them as CSS vars (`var(--color-primary)`) or component props. Optionally filter to one category.',
    inputSchema: {
      category: z
        .string()
        .optional()
        .describe('Optional category filter, e.g. "colors" or "space".'),
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  async ({ category }: { category?: string }) => {
    const groups = category
      ? catalog.tokens.filter(g => g.category === category)
      : catalog.tokens;
    const output = { categories: groups.map(g => g.category), tokens: groups };
    const md = groups.length
      ? tokensMarkdown(groups)
      : `No token category "${category ?? ''}". Available: ${catalog.tokens.map(g => g.category).join(', ') || '(none)'}.`;
    return {
      content: [{ type: 'text', text: capText(md) }],
      structuredContent: output,
    };
  },
);

server.registerTool(
  'grundtone_search_icons',
  {
    title: 'Search Grundtone icons',
    description:
      'Search or list the icon names in @grundtone/icons, for `<GTIcon name="…" />` and every prop that takes an icon name. Words are matched SEPARATELY against name and category and ranked by how many hit. Without arguments it lists every icon by category. Use before naming an icon, so you pick one that exists.',
    inputSchema: {
      query: z
        .string()
        .optional()
        .describe('Words to match, e.g. "arrow left". Omit to list all.'),
      category: z
        .string()
        .optional()
        .describe('Optional category filter, e.g. "navigation".'),
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  async ({ query, category }: { query?: string; category?: string }) => {
    const inCategory = category
      ? catalog.icons.filter(i => i.category === category)
      : catalog.icons;
    const icons = query?.trim()
      ? rankByTerms(inCategory, query, i => [i.name, i.category])
      : inCategory;
    const categories = [...new Set(catalog.icons.map(i => i.category))];
    const md = icons.length
      ? iconsMarkdown(icons, catalog.icons.length)
      : `No icon matches. Categories: ${categories.join(', ')}. ` +
        `Call without arguments to list all ${catalog.icons.length} icons.`;
    return {
      content: [{ type: 'text', text: capText(md) }],
      structuredContent: { count: icons.length, categories, icons },
    };
  },
);

server.registerTool(
  'grundtone_search_css',
  {
    title: 'Search Grundtone CSS classes',
    description:
      'Find the CSS classes that @grundtone/design-system ships: utilities (grid, spacing, flex, text, colour …), component classes for plain HTML, and element classes. Words are matched SEPARATELY against class name, description and declarations and ranked by how many hit. `group` lists every class of one group with its optional custom properties; without arguments you get the groups. Use before writing CSS of your own, so you pick a class that exists. The classes come with @grundtone/vue too.',
    inputSchema: {
      query: z
        .string()
        .optional()
        .describe('Words to match, e.g. "striped" or "sticky".'),
      group: z
        .string()
        .optional()
        .describe('One group, e.g. "card" or "spacing". Exact name.'),
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  async ({ query, group }: { query?: string; group?: string }) => {
    const groups = group
      ? catalog.css.filter(g => g.name === group)
      : catalog.css;
    if (!groups.length || (!query?.trim() && !group)) {
      const intro = groups.length ? '' : `No CSS group "${group}".\n\n`;
      return {
        content: [
          { type: 'text', text: intro + cssGroupsMarkdown(catalog.css) },
        ],
        structuredContent: {
          count: 0,
          groups: catalog.css.map(g => ({
            name: g.name,
            kind: g.kind,
            count: g.classes.length,
          })),
        },
      };
    }
    if (!query?.trim()) {
      return {
        content: [
          {
            type: 'text',
            text: capText(groups.map(cssGroupMarkdown).join('\n\n')),
          },
        ],
        structuredContent: {
          count: groups.reduce((n, g) => n + g.classes.length, 0),
          groups,
        },
      };
    }
    const hits = rankByTerms(
      groups.flatMap(g => g.classes.map(c => ({ ...c, group: g.name }))),
      query,
      c => [c.name, c.description ?? '', c.css ?? ''],
    );
    const shown = hits.slice(0, MAX_HITS);
    const md = hits.length
      ? [
          `# CSS classes for "${query}" — ${countOf(shown.length, hits.length)}`,
          '',
          ...shown.map(c => `${cssClassLine(c)} · ${c.group}`),
        ].join('\n')
      : `No CSS class matches "${query}".\n\n${cssGroupsMarkdown(catalog.css)}`;
    return {
      content: [{ type: 'text', text: capText(md) }],
      structuredContent: { count: hits.length, classes: shown },
    };
  },
);

server.registerTool(
  'grundtone_search_scss',
  {
    title: 'Search Grundtone SCSS mixins and functions',
    description:
      'Search or list the mixins and functions of the SCSS library (`@grundtone/design-system/scss/lib`), with parameters, defaults and description. Words are matched SEPARATELY. Without `query` it lists all. Use when you write SCSS and need tokens, breakpoints or a look the design system already has, e.g. `button-raised` or `window-frame`.',
    inputSchema: {
      query: z
        .string()
        .optional()
        .describe('Words to match, e.g. "breakpoint". Omit to list all.'),
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  async ({ query }: { query?: string }) => {
    const docs = query?.trim()
      ? rankByTerms(catalog.scss, query, d => [d.name, d.description])
      : catalog.scss;
    const md = docs.length
      ? scssMarkdown(docs, catalog.scss.length)
      : `No mixin or function matches "${query}". Call without arguments to list all ${catalog.scss.length}.`;
    return {
      content: [{ type: 'text', text: capText(md) }],
      structuredContent: { count: docs.length, scss: docs },
    };
  },
);

server.registerTool(
  'grundtone_search_exports',
  {
    title: 'Search Grundtone functions, composables and types',
    description:
      'Find what the packages export besides components: helper functions and stores (@grundtone/utils), theme functions and presets (@grundtone/core), composables and helpers (@grundtone/vue), and every exported type with its definition. Each hit has its import, signature and description. Words are matched SEPARATELY; an exact name comes first. Without `query` it lists the names. Use before writing a helper of your own, and to look up a type named in a prop.',
    inputSchema: {
      query: z
        .string()
        .optional()
        .describe('Words or a name, e.g. "focus trap" or "MenuBarMenu".'),
      package: z
        .enum(['core', 'utils', 'vue'])
        .optional()
        .describe('Only this package.'),
      kind: z
        .enum(['function', 'constant', 'class', 'type'])
        .optional()
        .describe('Only this kind.'),
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  async ({
    query,
    package: pkg,
    kind,
  }: {
    query?: string;
    package?: string;
    kind?: string;
  }) => {
    const pool = catalog.exports.filter(
      e =>
        (!pkg || e.importPath === `@grundtone/${pkg}`) &&
        (!kind || e.kind === kind),
    );
    if (!query?.trim()) {
      return {
        content: [{ type: 'text', text: capText(exportNamesMarkdown(pool)) }],
        structuredContent: {
          count: pool.length,
          exports: pool.map(({ name, kind, importPath }) => ({
            name,
            kind,
            importPath,
          })),
        },
      };
    }
    const hits = rankByTerms(pool, query, e => [e.name, e.description]);
    const shown = hits.slice(0, MAX_EXPORTS);
    const md = hits.length
      ? [
          `# Exports for "${query}" — ${countOf(shown.length, hits.length)}`,
          ...shown.map(exportMarkdown),
        ].join('\n\n')
      : `No export matches "${query}". Call without \`query\` to list the names.`;
    return {
      content: [{ type: 'text', text: capText(md) }],
      structuredContent: { count: hits.length, exports: shown },
    };
  },
);

server.registerTool(
  'grundtone_whats_new',
  {
    title: "What's new in Grundtone",
    description:
      'Return the pending changesets — new components, features, and breaking changes not yet released. Use to learn what changed recently (e.g. newly added components) before assuming the design system is unchanged.',
    inputSchema: {},
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  async () => {
    const output = {
      count: catalog.changelog.length,
      entries: catalog.changelog,
    };
    const md = catalog.changelog.length
      ? [
          '# Pending changes',
          '',
          ...catalog.changelog.map(
            e => `- **${e.packages.join(', ')}** (${e.bump}): ${e.summary}`,
          ),
        ].join('\n')
      : 'No pending changesets.';
    return {
      content: [{ type: 'text', text: capText(md) }],
      structuredContent: output,
    };
  },
);

async function main(): Promise<void> {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error(
    `grundtone-mcp-server running (vue ${catalog.vueVersion}, ${catalog.components.length} components)`,
  );
}

main().catch(error => {
  console.error('Server error:', error);
  process.exit(1);
});
