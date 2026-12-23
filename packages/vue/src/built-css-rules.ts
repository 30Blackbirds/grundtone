// Reads the BUILT stylesheet (dist/index.css) for tests. Not part of any
// component and not exported from the package.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const builtCss = () =>
  readFileSync(join(__dirname, '../dist/index.css'), 'utf8');

/** Selector -> its declarations, merged over every rule in source order. */
export function rulesBySelector(css: string): Map<string, Map<string, string>> {
  const out = new Map<string, Map<string, string>>();
  for (const [, selectors, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    for (const selector of selectors!.split(',').map(s => s.trim())) {
      const declarations = out.get(selector) ?? new Map<string, string>();
      for (const declaration of body!.split(';')) {
        const colon = declaration.indexOf(':');
        if (colon > 0)
          declarations.set(
            declaration.slice(0, colon).trim(),
            declaration.slice(colon + 1).trim(),
          );
      }
      out.set(selector, declarations);
    }
  }
  return out;
}
