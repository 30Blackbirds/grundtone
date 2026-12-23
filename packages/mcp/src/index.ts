#!/usr/bin/env node
/**
 * grundtone-mcp-server
 *
 * Serves a machine-readable catalog of the @grundtone/vue design system —
 * component APIs (props, slots, events, CSS custom properties, docs links),
 * design tokens, icons, and recent changes — so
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
import { buildCatalog, type Catalog } from './catalog.js';
import { componentMarkdown, iconsMarkdown } from './markdown.js';
import { rankByTerms, searchTerms } from './search.js';

const CHARACTER_LIMIT = 25000;
const here = dirname(fileURLToPath(import.meta.url));

// Prefer the pre-generated catalog (ships with the package, version-locked to
// the installed @grundtone/vue). Fall back to building live from a repo root
// (GRUNDTONE_ROOT) for local dev inside the monorepo.
function loadCatalog(): Catalog {
  const bundled = join(here, '..', 'catalog.json');
  if (existsSync(bundled)) {
    return JSON.parse(readFileSync(bundled, 'utf8')) as Catalog;
  }
  const root = process.env.GRUNDTONE_ROOT ?? join(here, '..', '..', '..');
  return buildCatalog(root);
}

const catalog = loadCatalog();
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
      'Return the full API of one @grundtone/vue component: every prop with its TypeScript type, optionality, default and description, its slots with their scope, its events with their payload, the --gt-* CSS custom properties it reads or sets, the import path and the docs page. Use before writing markup so you pass correct names and types. Case-insensitive; accepts "GTButton" or "button".',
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
      'Return the design-system token values (light theme) by category: colors, space, radius, shadow, z-index, duration, easing, font-family, font-size, font-weight, line-height and border-width. Use these instead of hardcoding hex/spacing values; reference them as CSS vars (`var(--color-primary)`) or component props. Optionally filter to one category.',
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
      ? groups
          .map(g =>
            [
              `## ${g.category}`,
              ...Object.entries(g.tokens).map(
                ([k, v]) =>
                  `- \`${k}\`: ${v} (→ \`var(--${g.cssVarPrefix ? `${g.cssVarPrefix}-` : ''}${k})\`)`,
              ),
            ].join('\n'),
          )
          .join('\n\n')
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
