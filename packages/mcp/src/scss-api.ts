import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as sass from 'sass';

export interface ScssDoc {
  name: string;
  /** mixin | function. */
  kind: string;
  /** Parameters with their defaults, e.g. "($line: 'border-strong')". */
  signature: string;
  description: string;
}

/** What `@use '@grundtone/design-system/scss/lib'` gives, asked of Sass. */
export function publishedScss(root: string): {
  mixin: string[];
  function: string[];
} {
  const { css } = sass.compileString(
    `@use 'sass:meta'; @use 'sass:map'; @use 'lib';
    a { mixin: map.keys(meta.module-mixins('lib'));
      function: map.keys(meta.module-functions('lib')); }`,
    {
      loadPaths: [join(root, 'packages/design-system/src')],
      silenceDeprecations: ['if-function'],
    },
  );
  const names = (kind: string) =>
    (css.match(new RegExp(String.raw`\b${kind}: ([^;]*);`))?.[1] ?? '')
      .split(',')
      .map(n => n.replace(/["\s]/g, ''))
      .filter(Boolean);
  return { mixin: names('mixin'), function: names('function') };
}

/** Text from the `(` at `start` to the one that closes it. */
function parentheses(text: string, start: number): string {
  let depth = 0;
  for (let i = start; i < text.length; i++) {
    if (text[i] === '(') depth++;
    else if (text[i] === ')' && --depth === 0)
      return text
        .slice(start, i + 1)
        .replace(/\s+/g, ' ')
        .replace(/\( | \)/g, m => m.trim())
        .replace(/,\)$/, ')');
  }
  return '';
}

/** The `//` or `///` lines right above an offset, without rulers. */
function docAbove(text: string, offset: number): string {
  const lines = text.slice(0, offset).split('\n').slice(0, -1);
  const doc: string[] = [];
  for (let i = lines.length - 1; i >= 0; i--) {
    const m = lines[i].match(/^\/\/\/?\s?(.*)$/);
    if (!m || /^[-─=]{3}/.test(m[1])) break;
    doc.unshift(m[1].trim());
  }
  return doc.join(' ').replace(/\s+/g, ' ').trim();
}

/** Mixins and functions of the SCSS library, with their doc comments. */
export function readScssApi(root: string): ScssDoc[] {
  const src = join(root, 'packages/design-system/src');
  // `color` exists three times: functions/ and core/_colors.scss take the same
  // token name, and the palette's own is hidden in lib.scss.
  const files = ['functions', 'mixins', 'core'].flatMap(dir =>
    readdirSync(join(src, dir))
      .filter(f => f.endsWith('.scss'))
      .map(f => readFileSync(join(src, dir, f), 'utf8')),
  );
  const published = publishedScss(root);
  return (['mixin', 'function'] as const).flatMap(kind =>
    published[kind].sort().map(name => {
      const definition = new RegExp(
        String.raw`^@${kind} ${name}(?![\w-])\s*`,
        'm',
      );
      for (const text of files) {
        const m = definition.exec(text);
        if (!m) continue;
        const after = m.index + m[0].length;
        return {
          name,
          kind,
          signature: text[after] === '(' ? parentheses(text, after) : '()',
          description: docAbove(text, m.index),
        };
      }
      throw new Error(`No source found for the SCSS ${kind} ${name}`);
    }),
  );
}
