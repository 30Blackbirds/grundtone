import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs';
import { basename, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readCssClasses, type CssGroupDoc } from './css-classes.js';
import { readCssVars, type CssVarDoc } from './css-vars.js';
import { kebab } from './names.js';
import { readScssApi, type ScssDoc } from './scss-api.js';
import { readExports, type ExportDoc } from './ts-exports.js';
import { readVueApi, type VueApi } from './vue-api.js';

// ── Catalog shape ──────────────────────────────────────────────────────────
// The catalog is generated from the @grundtone/vue source (the API each `.vue`
// file declares + exports), the docs pages, the design system's stylesheet, SCSS
// library and token defaults, the exports of the core, utils and vue packages,
// the icon registry, and the pending changesets. It is the machine-readable API surface the MCP server serves so
// agents get accurate, version-locked knowledge without reading the repo.

export interface ComponentDoc extends VueApi {
  /** Exported name, e.g. "GTDrawer". */
  name: string;
  /** atom | molecule | provider. */
  kind: string;
  /** Import path, e.g. "@grundtone/vue". */
  importPath: string;
  /** Source folder under packages/vue/src, e.g. "molecules/Accordion". */
  folder: string;
  /** Page on the docs site; missing when the component has none. */
  docsUrl?: string;
  /** `--gt-*` custom properties a theme or page can set or read. */
  cssVars: CssVarDoc[];
}

export interface IconDoc {
  name: string;
  category: string;
}

export interface TokenGroup {
  category: string;
  /** CSS custom property prefix: token `md` in `space` is `var(--space-md)`. */
  cssVarPrefix: string;
  tokens: Record<string, string>;
  /** Values in dark mode, for the tokens that change. */
  dark?: Record<string, string>;
}

export interface ChangelogEntry {
  packages: string[];
  bump: string;
  summary: string;
}

export interface Catalog {
  generatedFrom: string;
  vueVersion: string;
  components: ComponentDoc[];
  tokens: TokenGroup[];
  icons: IconDoc[];
  /** Classes of the published stylesheet, by source file. */
  css: CssGroupDoc[];
  /** Mixins and functions of the SCSS library. */
  scss: ScssDoc[];
  /** Functions, composables, constants and types of the packages. */
  exports: ExportDoc[];
  changelog: ChangelogEntry[];
}

// ── Components ───────────────────────────────────────────────────────────────

export const DOCS_URL = 'https://docs.grundtone.dev';

interface VueExport {
  name: string;
  /** File name in the folder, e.g. "TabPanel.vue". */
  file: string;
}

/**
 * EVERY component a folder exports, not only the first.
 *
 * 🔴 Measured 2026-08-23: `.match()` without `/g` returns only the first hit,
 * and six folders export two components each (Accordion, Carousel, Chart,
 * SummaryList, Tabs, Toast). The catalog therefore lost GTAccordionItem,
 * GTCarouselSlide, GTChartLegend, GTSummaryItem, GTTabPanel and
 * GTToastContainer.
 *
 * **The absence looked like "the component does not exist" rather than "the
 * tool did not see it".** A lookup tool that leaves things out is worse than
 * one that fails: a failure can be seen.
 *
 * The assumption behind the bug was "one component per folder", and it was
 * never true. For the same reason every component gets the API of its OWN
 * `.vue` file: shared props made GTTabs look as if it needed an `id`.
 */
function extractVueExports(indexPath: string): VueExport[] {
  if (!existsSync(indexPath)) return [];
  const text = readFileSync(indexPath, 'utf8');
  return [
    ...text.matchAll(
      /export\s*\{\s*default\s+as\s+(\w+)\s*,?\s*\}\s*from\s*'\.\/(\w+\.vue)'/g,
    ),
  ].map(m => ({ name: m[1], file: m[2] }));
}

/** Folder with its exports; the root folder holds the theme provider. */
function componentFolders(vueSrc: string): { kind: string; folder: string }[] {
  const folders = (['atoms', 'molecules'] as const).flatMap(group => {
    const dir = join(vueSrc, group);
    if (!existsSync(dir)) return [];
    return readdirSync(dir, { withFileTypes: true })
      .filter(entry => entry.isDirectory())
      .map(entry => ({
        kind: group.slice(0, -1),
        folder: `${group}/${entry.name}`,
      }));
  });
  return [...folders, { kind: 'provider', folder: '.' }];
}

/** `molecules/MenuBar` is documented in apps/docs/vue/menu-bar.md. */
function docsPage(root: string, folder: string, file: string) {
  const name = folder === '.' ? file.replace('.vue', '') : basename(folder);
  const page = `vue/${kebab(name)}`;
  return existsSync(join(root, 'apps/docs', `${page}.md`))
    ? `${DOCS_URL}/${page}.html`
    : undefined;
}

function scanComponents(root: string, importPath: string): ComponentDoc[] {
  const vueSrc = join(root, 'packages/vue/src');
  const out: ComponentDoc[] = [];
  for (const { kind, folder } of componentFolders(vueSrc)) {
    const dir = join(vueSrc, folder);
    const exports = extractVueExports(join(dir, 'index.ts'));
    if (exports.length === 0) continue; // not an exported component
    const cssVars = readCssVars(
      dir,
      exports.map(e => e.name),
    );
    for (const { name, file } of exports) {
      out.push({
        name,
        kind,
        importPath,
        folder,
        docsUrl: docsPage(root, folder, file),
        ...readVueApi(join(dir, file)),
        cssVars: cssVars.get(name) ?? [],
      });
    }
  }
  return out.sort((a, b) => a.name.localeCompare(b.name));
}

// ── Icons ────────────────────────────────────────────────────────────────────

/** Names and categories from the generated @grundtone/icons registry. */
function extractIcons(root: string): IconDoc[] {
  const path = join(root, 'packages/icons/src/icons/registry.generated.ts');
  if (!existsSync(path)) return [];
  const entries = readFileSync(path, 'utf8').matchAll(
    /^ {2}'?([\w-]+)'?: \{\n[\s\S]*?^ {4}category: '([^']+)',\n {2}\},/gm,
  );
  return [...entries].map(m => ({ name: m[1], category: m[2] }));
}

// ── Token extraction (design-system defaults) ───────────────────────────────

function extractScssMap(
  scssPath: string,
  mapName: string,
): Record<string, string> {
  const tokens: Record<string, string> = {};
  if (!existsSync(scssPath)) return tokens;
  const text = readFileSync(scssPath, 'utf8');
  const block = text.match(
    new RegExp(`\\$${mapName}\\s*:\\s*\\(([\\s\\S]*?)\\);`),
  );
  if (!block) return tokens;
  for (const line of block[1].split('\n')) {
    // The value runs to the end of the line: commas inside rgba(), hsla() or
    // cubic-bezier() belong to it, only a trailing comma separates entries.
    const m = line.match(/'([^']+)'\s*:\s*(.+?),?\s*$/);
    if (m) tokens[m[1]] = m[2].trim();
  }
  return tokens;
}

/**
 * Read a generated multi-line SCSS map (`$name: ( 'key': value, ... );`) whose
 * values may span several lines (shadows, font stacks). Values are returned as
 * written, whitespace collapsed and the wrapping parentheses removed.
 */
function extractScssBlockMap(
  scssPath: string,
  mapName: string,
): Record<string, string> {
  const tokens: Record<string, string> = {};
  if (!existsSync(scssPath)) return tokens;
  const text = readFileSync(scssPath, 'utf8');
  const block = text.match(
    new RegExp(String.raw`\$${mapName}\s*:\s*\(\n([\s\S]*?)\n\);`),
  );
  if (!block) return tokens;
  let key: string | undefined;
  let parts: string[] = [];
  const flush = () => {
    if (key === undefined) return;
    let value = parts.join(' ').replace(/\s+/g, ' ').trim().replace(/,$/, '');
    if (value.startsWith('(') && value.endsWith(')')) {
      value = value.slice(1, -1).trim().replace(/,$/, '');
    }
    tokens[key] = value;
  };
  for (const line of block[1].split('\n')) {
    const m = line.match(/^ {2}'([^']+)':\s*(.*)$/);
    if (m) {
      flush();
      key = m[1];
      parts = [m[2]];
    } else {
      parts.push(line);
    }
  }
  flush();
  return tokens;
}

// Every group reads the generated SCSS defaults that index.scss turns into
// the CSS custom properties, so the list cannot drift from the CSS.
const TOKEN_SOURCES: {
  category: string;
  file: string;
  map: string;
  cssVarPrefix: string;
}[] = [
  {
    category: 'space',
    file: '_spacing-defaults.scss',
    map: 'spacing',
    cssVarPrefix: 'space',
  },
  {
    category: 'radius',
    file: '_radius-defaults.scss',
    map: 'radii',
    cssVarPrefix: 'radius',
  },
  {
    category: 'shadow',
    file: '_shadow-defaults.scss',
    map: 'shadows',
    cssVarPrefix: 'shadow',
  },
  {
    category: 'z-index',
    file: '_z-index-defaults.scss',
    map: 'z-indices',
    cssVarPrefix: 'z',
  },
  {
    category: 'duration',
    file: '_transition-defaults.scss',
    map: 'durations',
    cssVarPrefix: 'duration',
  },
  {
    category: 'easing',
    file: '_transition-defaults.scss',
    map: 'timings',
    cssVarPrefix: '',
  },
  {
    category: 'font-family',
    file: '_typography-defaults.scss',
    map: 'font-families',
    cssVarPrefix: 'font-family',
  },
  {
    category: 'font-size',
    file: '_typography-defaults.scss',
    map: 'font-sizes',
    cssVarPrefix: 'font-size',
  },
  {
    category: 'font-weight',
    file: '_typography-defaults.scss',
    map: 'font-weights',
    cssVarPrefix: 'font-weight',
  },
  {
    category: 'line-height',
    file: '_typography-defaults.scss',
    map: 'line-heights',
    cssVarPrefix: 'line-height',
  },
  {
    category: 'border-width',
    file: '_border-width-defaults.scss',
    map: 'border-widths',
    cssVarPrefix: 'border-width',
  },
];

function extractTokens(root: string): TokenGroup[] {
  const dsCore = join(root, 'packages/design-system/src/core');
  const groups: TokenGroup[] = [];
  const colors = extractScssMap(
    join(dsCore, '_color-defaults.scss'),
    'colors-light',
  );
  const dark = Object.entries(
    extractScssMap(join(dsCore, '_color-defaults.scss'), 'colors-dark'),
  ).filter(([key, value]) => value !== colors[key]);
  if (Object.keys(colors).length)
    groups.push({
      category: 'colors',
      cssVarPrefix: 'color',
      tokens: colors,
      dark: Object.fromEntries(dark),
    });
  for (const src of TOKEN_SOURCES) {
    const tokens = extractScssBlockMap(join(dsCore, src.file), src.map);
    if (Object.keys(tokens).length)
      groups.push({
        category: src.category,
        cssVarPrefix: src.cssVarPrefix,
        tokens,
      });
  }
  return groups;
}

// ── Changesets ───────────────────────────────────────────────────────────────

function extractChangelog(root: string): ChangelogEntry[] {
  const dir = join(root, '.changeset');
  if (!existsSync(dir)) return [];
  const out: ChangelogEntry[] = [];
  for (const file of readdirSync(dir)) {
    if (!file.endsWith('.md') || file.toUpperCase() === 'README.MD') continue;
    const text = readFileSync(join(dir, file), 'utf8');
    const fm = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!fm) continue;
    const packages: string[] = [];
    let bump = '';
    for (const line of fm[1].split('\n')) {
      const m = line.match(/['"]([^'"]+)['"]\s*:\s*(\w+)/);
      if (m) {
        packages.push(m[1]);
        bump = m[2];
      }
    }
    out.push({ packages, bump, summary: fm[2].replace(/\s+/g, ' ').trim() });
  }
  return out;
}

// ── Build ────────────────────────────────────────────────────────────────────

export function buildCatalog(root: string): Catalog {
  let vueVersion = 'unknown';
  try {
    vueVersion = JSON.parse(
      readFileSync(join(root, 'packages/vue/package.json'), 'utf8'),
    ).version;
  } catch {
    /* keep default */
  }
  return {
    generatedFrom: '@grundtone/vue source',
    vueVersion,
    components: scanComponents(root, '@grundtone/vue'),
    tokens: extractTokens(root),
    icons: extractIcons(root),
    css: readCssClasses(root, DOCS_URL),
    scss: readScssApi(root),
    exports: readExports(root),
    changelog: extractChangelog(root),
  };
}

// CLI: `node dist/catalog.js [root]` writes catalog.json next to dist/.
const isMain =
  process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const here = dirname(fileURLToPath(import.meta.url));
  const root = process.argv[2] ?? join(here, '..', '..', '..');
  const catalog = buildCatalog(root);
  const outPath = join(here, '..', 'catalog.json');
  writeFileSync(outPath, JSON.stringify(catalog, null, 2));
  console.error(
    `catalog.json: ${catalog.components.length} components, ` +
      `${catalog.tokens.reduce((n, g) => n + Object.keys(g.tokens).length, 0)} tokens, ` +
      `${catalog.icons.length} icons, ` +
      `${catalog.css.reduce((n, g) => n + g.classes.length, 0)} CSS classes, ` +
      `${catalog.scss.length} SCSS mixins and functions, ` +
      `${catalog.exports.length} exports, ` +
      `${catalog.changelog.length} changelog entries (vue ${catalog.vueVersion})`,
  );
}
