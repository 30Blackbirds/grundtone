import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { kebab } from './names.js';

export interface CssVarDoc {
  /** Custom property, e.g. `--gt-media-grid-min`. */
  name: string;
  /** Value used when nothing sets the property, when the source states one. */
  default?: string;
}

/** `#{tokens.font-size('sm')}` is `var(--font-size-sm)`; `z-index` is `--z-*`. */
function resolveTokens(value: string): string {
  return value.replace(
    /#\{tokens\.([\w-]+)\('([^']+)'\)\}/g,
    (_, fn: string, key: string) => {
      if (fn === 'ease') return `var(--${key})`;
      return `var(--${fn === 'z-index' ? 'z' : fn}-${key})`;
    },
  );
}

/** Text from `start` up to the `)` or `;` that ends the value. */
function valueAt(text: string, start: number): string {
  let depth = 0;
  let end = start;
  for (; end < text.length; end++) {
    const ch = text[end];
    if (ch === '(' || ch === '{') depth++;
    else if (ch === ';' && depth === 0) break;
    else if ((ch === ')' || ch === '}') && depth-- === 0) break;
  }
  return resolveTokens(text.slice(start, end).replace(/\s+/g, ' ').trim());
}

/**
 * `--gt-*` properties in a source text. The default is the fallback in
 * `var(--gt-x, <default>)` or the first value the stylesheet declares.
 */
export function extractCssVars(text: string): Map<string, string | undefined> {
  const vars = new Map<string, string | undefined>();
  for (const m of text.matchAll(/(--gt-[\w-]*\w)(\s*[:,])?/g)) {
    const [match, name, separator] = m;
    const value = separator
      ? valueAt(text, m.index + match.length) || undefined
      : undefined;
    vars.set(name, vars.get(name) ?? value);
  }
  return vars;
}

/**
 * The `--gt-*` properties of each component in a folder. A property belongs to
 * the component it is named after (`--gt-media-tile-*` to GTMediaTile), or to
 * the first component when it is named after the folder. Any other name, such
 * as an abbreviation, is the component's own bookkeeping and is left out.
 */
export function readCssVars(
  dir: string,
  components: string[],
): Map<string, CssVarDoc[]> {
  const text = readdirSync(dir)
    .filter(f => /\.(vue|ts|scss)$/.test(f) && !/\.test\.|^demo\./.test(f))
    .map(f => readFileSync(join(dir, f), 'utf8'))
    .join('\n');
  const owners = [
    ...components.map(name => ({ name, stem: kebab(name.replace(/^GT/, '')) })),
    { name: components[0], stem: kebab(basename(dir)) },
  ].sort((a, b) => b.stem.length - a.stem.length);
  const byComponent = new Map<string, CssVarDoc[]>();
  for (const [name, value] of extractCssVars(text)) {
    const owner = owners.find(o => name.startsWith(`--gt-${o.stem}-`));
    if (!owner) continue;
    const doc = { name, ...(value !== undefined && { default: value }) };
    byComponent.set(owner.name, [...(byComponent.get(owner.name) ?? []), doc]);
  }
  return byComponent;
}
