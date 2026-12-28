import { describe, expect, it } from 'vitest';
import { builtCss, rulesBySelector } from './built-css-rules';
import known from './css-parity.known.json';

// Most components are styled twice: `.gt-modal` by the Vue component and
// `.modal` by the design system. The built CSS holds both. A fix in only one of
// them makes the two drift, so every difference is on a list, and a new one
// fails here. Needs `dist/` (turbo runs `build` before `test`).

type Differences = Record<string, string[]>;

/** `.gt-` selector -> the properties whose value is not the same without it. */
function differences(css: string): Differences {
  const rules = rulesBySelector(css);
  const out: Differences = {};
  for (const [selector, own] of rules) {
    const other = rules.get(selector.replaceAll('.gt-', '.'));
    if (!other || !selector.includes('.gt-')) continue;
    // The names of keyframes have the prefix too: gt-toast-enter, toast-enter.
    const value = (from: Map<string, string>, property: string) =>
      from.get(property)?.replace(/(?<![\w-])gt-/g, '');
    const properties = [...new Set([...own.keys(), ...other.keys()])]
      .filter(property => value(own, property) !== value(other, property))
      .sort();
    if (properties.length > 0) out[selector] = properties;
  }
  return out;
}

const list = (all: Differences) =>
  Object.entries(all).flatMap(([selector, properties]) =>
    properties.map(property => `${selector} { ${property} }`),
  );

describe('the two styles of a component', () => {
  it('differ only where css-parity.known.json says so', () => {
    const found = list(differences(builtCss()));
    const expected = list(known);
    expect(
      found.filter(line => !expected.includes(line)),
      'New differences. Make the same change in packages/design-system/src/components ' +
        'and in the Vue component, or add the line to css-parity.known.json if it is meant.',
    ).toEqual([]);
    expect(
      expected.filter(line => !found.includes(line)),
      'These no longer differ. Remove them from css-parity.known.json.',
    ).toEqual([]);
  });

  it('are compared by value, whatever the prefix', () => {
    const css = (own: string, other: string) =>
      differences(`.gt-tag{${own}}.tag{${other}}`);
    expect(css('color:red', 'color:red')).toEqual({});
    expect(css('color:red', 'color:blue')).toEqual({ '.gt-tag': ['color'] });
    expect(css('color:red', 'margin:0')).toEqual({
      '.gt-tag': ['color', 'margin'],
    });
    expect(css('animation:1s gt-in', 'animation:1s in')).toEqual({});
    expect(css('top:var(--gt-x)', 'top:var(--x)')).toEqual({
      '.gt-tag': ['top'],
    });
    expect(differences('.gt-only{color:red}')).toEqual({});
  });
});
