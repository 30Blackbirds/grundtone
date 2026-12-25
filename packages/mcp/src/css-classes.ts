import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import postcss, { type ChildNode, type Rule } from 'postcss';
import * as sass from 'sass';

export interface CssClassDoc {
  /** Class name as written in HTML, without the dot. */
  name: string;
  /** Comment right above the rule in the source. */
  description?: string;
  /** Declarations of the rule for this class alone, when they are short. */
  css?: string;
  /** Prefixes the class also exists with: `md` stands for `md:<name>`. */
  variants?: string[];
}

export interface CssGroupDoc {
  /** Stylesheet the classes come from, e.g. "card" or "shadow". */
  name: string;
  /** component | element | utility. */
  kind: string;
  docsUrl?: string;
  /**
   * Custom properties without a value on `:root` that these classes read, with
   * the fallback they use.
   */
  cssVars: { name: string; default: string }[];
  classes: CssClassDoc[];
}

const KINDS: Record<string, string> = {
  components: 'component',
  elements: 'element',
  utilities: 'utility',
};

/** Longer rules say more in the docs than as one line of text. */
const MAX_CSS = 160;

const dsSource = (root: string) => join(root, 'packages/design-system/src');

/** The stylesheet the package publishes, with every rule mapped to its source. */
function compile(root: string) {
  const { css, sourceMap } = sass.compile(
    join(dsSource(root), 'index.scss'),
    // The design system's own build silences the same deprecation.
    { sourceMap: true, silenceDeprecations: ['if-function'] },
  );
  return postcss.parse(css, {
    from: 'index.css',
    map: { prev: JSON.stringify(sourceMap) },
  });
}

/** `\/` is `/`, and `\32 xl` is `2xl`: a leading digit is written as its code. */
const unescape = (name: string) =>
  name.replace(
    /\\(?:([\da-f]{1,6})\s?|(.))/gi,
    (_, hex: string, char: string) =>
      hex ? String.fromCodePoint(parseInt(hex, 16)) : char,
  );

/** Class names in a selector; `.w-1\/2` is `w-1/2` in HTML. */
export const classesIn = (selector: string): string[] => [
  ...new Set(
    [...selector.matchAll(/\.((?:\\[\da-f]{1,6}\s?|\\.|[\w-])+)/gi)].map(m =>
      unescape(m[1]),
    ),
  ),
];

/** `md:p-4` is the class `p-4` with the prefix `md`. */
function splitVariant(name: string): { base: string; variant?: string } {
  const at = name.lastIndexOf(':');
  return at < 0
    ? { base: name }
    : { base: name.slice(at + 1), variant: name.slice(0, at) };
}

/** The `//` comment that ends right above `line` (1-based), as one text. */
export function commentAbove(lines: string[], line: number): string {
  const comment: string[] = [];
  for (let i = line - 2; i >= 0; i--) {
    const m = lines[i].match(/^\s*\/\/\/?\s?(.*)$/);
    if (!m) break;
    // Rulers such as `// -----` and `// --- Variants ---` head a section
    if (/^[-─=]{3}/.test(m[1])) break;
    comment.unshift(m[1].trim());
  }
  const text = comment.join(' ').trim();
  // One word, such as "Sizes" or "Variants", heads the rules that follow
  return /\s/.test(text) ? text : '';
}

function declarations(rule: Rule): string {
  return rule.nodes
    .filter((n: ChildNode) => n.type === 'decl')
    .map(d => `${d.prop}: ${d.value.replace(/\s+/g, ' ')}`)
    .join('; ');
}

function docsUrl(root: string, site: string, name: string) {
  const page = [`c-${name}`, `el-${name}`, name].find(p =>
    existsSync(join(root, 'apps/docs/web', `${p}.md`)),
  );
  return page && `${site}/web/${page}.html`;
}

/** Properties the stylesheet gives a value on `:root`. */
function rootProperties(css: postcss.Root): Set<string> {
  const names = new Set<string>();
  css.walkDecls(/^--/, d => {
    if (d.parent?.type === 'rule' && /:root/.test((d.parent as Rule).selector))
      names.add(d.prop);
  });
  return names;
}

/** `var(--x, fallback)` pairs in a value; the fallback may hold parentheses. */
export function fallbacks(value: string): [string, string][] {
  return [...value.matchAll(/var\((--[\w-]+),\s*/g)].map(m => {
    const start = m.index + m[0].length;
    let depth = 0;
    let end = start;
    for (; end < value.length; end++) {
      if (value[end] === '(') depth++;
      else if (value[end] === ')' && depth-- === 0) break;
    }
    return [m[1], value.slice(start, end).replace(/\s+/g, ' ').trim()];
  });
}

/**
 * Every class in the published stylesheet, grouped by the source file that
 * writes it. It is read from the compiled CSS, so classes that loops and
 * mixins produce are there too.
 */
export function readCssClasses(root: string, site: string): CssGroupDoc[] {
  const css = compile(root);
  const onRoot = rootProperties(css);
  const groups = new Map<string, CssGroupDoc>();
  const docs = new Map<string, CssClassDoc>();
  const alone = new Set<CssClassDoc>();
  const combined = new Map<CssClassDoc, string>();
  const sources = new Map<string, string[]>();
  const linesOf = (file: string) => {
    const lines = sources.get(file) ?? readFileSync(file, 'utf8').split('\n');
    sources.set(file, lines);
    return lines;
  };

  css.walkRules(rule => {
    const start = rule.source!.start!;
    const origin = rule.source!.input.origin(start.line, start.column);
    if (!origin || !origin.file) return;
    const [, dir, stem] =
      origin.file.match(/\/src\/(\w+)\/_?([\w-]+)\.scss$/) ?? [];
    const kind = KINDS[dir];
    if (!kind) return; // a rule nested in a mixin; its class is in the caller
    const key = `${dir}/${stem}`;
    const group = groups.get(key) ?? {
      name: stem,
      kind,
      docsUrl: docsUrl(root, site, stem),
      cssVars: [],
      classes: [],
    };
    groups.set(key, group);

    rule.walkDecls(d => {
      for (const [name, fallback] of fallbacks(d.value)) {
        if (onRoot.has(name) || group.cssVars.some(v => v.name === name))
          continue;
        group.cssVars.push({ name, default: fallback });
      }
    });

    for (const name of classesIn(rule.selector)) {
      const { base, variant } = splitVariant(name);
      let doc = docs.get(base);
      if (!doc) {
        doc = { name: base };
        docs.set(base, doc);
        group.classes.push(doc);
      }
      if (variant && !doc.variants?.includes(variant))
        doc.variants = [...(doc.variants ?? []), variant];
      // Only a rule for this class alone, or together with other classes on
      // the same element, describes it. The first kind wins.
      const plain = unescape(rule.selector);
      if (
        variant ||
        rule.parent?.type !== 'root' ||
        !plain.endsWith(`.${name}`) ||
        /[\s>+~,:]/.test(rule.selector.replace(/\\./g, ''))
      )
        continue;
      const comment = commentAbove(linesOf(origin.file), origin.line);
      if (plain !== `.${name}`) {
        if (comment && !combined.has(doc)) combined.set(doc, comment);
        continue;
      }
      alone.add(doc);
      doc.description ??= comment || undefined;
      const text = declarations(rule);
      if (text && text.length <= MAX_CSS) doc.css ??= text;
    }
  });
  for (const [doc, comment] of combined)
    if (!alone.has(doc)) doc.description = comment;
  // Rules that only come out of a mixin or a nested selector: the comment is
  // above the line that names the class.
  for (const [key, group] of groups) {
    const lines = linesOf(
      join(dsSource(root), key.replace('/', '/_') + '.scss'),
    );
    for (const doc of group.classes) {
      if (doc.description || doc.css) continue;
      const at = lines.findIndex(
        line => !/^\s*\/\//.test(line) && classesIn(line).includes(doc.name),
      );
      if (at >= 0) doc.description = commentAbove(lines, at + 1) || undefined;
    }
  }
  return [...groups.values()].filter(g => g.classes.length);
}

/** Every class name in the published stylesheet, prefixes included. */
export function publishedClasses(root: string): Set<string> {
  const names = new Set<string>();
  compile(root).walkRules(rule => {
    for (const name of classesIn(rule.selector)) names.add(name);
  });
  return names;
}
