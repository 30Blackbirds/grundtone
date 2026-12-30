// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  chip,
  contrast,
  tokens,
  type Mode,
  type Rgb,
} from './atoms/Badge/badge-contrast';
import { builtCss, rulesBySelector } from './built-css-rules';

// Text that carries information is at least 4.5:1 on every background its
// component puts behind it, in light and dark mode. Both sides are read from
// the BUILT CSS (dist/index.css): the text colour from the text's own rule, the
// background from the rules that paint it. Needs `dist/` (turbo runs `build`
// before `test`).
//
// --color-text-tertiary is 2.07:1 on white, so it is for decoration only. The
// last test lists the rules that may use it.

const AA = 4.5;
const modes: Mode[] = ['light', 'dark'];
const css = builtCss();
const rules = rulesBySelector(css);
const palette = tokens(css);

/** Selectors painted on top of each other, from the page up. */
type Layers = string[];

const PAGE: Layers = [];
const both = (name: string) => [`.${name}`, `.gt-${name}`];

const declaration = (selector: string, ...names: string[]) => {
  const found = rules.get(selector);
  const value = names.map(n => found?.get(n)).find(Boolean);
  if (!value) throw new Error(`${selector} has no ${names.join(' or ')}`);
  return value;
};

const token = (name: string, mode: Mode): Rgb => {
  const value = palette.get(name)?.[mode];
  if (!value) throw new Error(`--color-${name} not found`);
  return value;
};

/** `var(--color-x)` or `color-mix(in …, var(--color-x) N%, transparent)`. */
function paint(value: string, below: Rgb, mode: Mode): Rgb {
  const m = value.match(/var\(--color-([a-z-]+)\)(?:\s*([\d.]+)%)?/);
  if (!m) throw new Error(`cannot read the colour in "${value}"`);
  const color = token(m[1]!, mode);
  return m[2] ? chip(color, Number(m[2]), below) : color;
}

function ratio(text: string, layers: Layers, mode: Mode): number {
  const background = layers.reduce(
    (below, layer) =>
      paint(declaration(layer, 'background', 'background-color'), below, mode),
    token('background', mode),
  );
  return contrast(
    paint(declaration(text, 'color'), background, mode),
    background,
  );
}

const ROW_TINTS: Layers[] = [
  ['.table tbody tr:hover'],
  ['.table--zebra tbody tr:nth-child(2n)'],
  ['.table--zebra tbody tr:hover'],
  ['.table tbody tr.table__row--selected'],
  ['.table tbody tr.table__row--selected:hover'],
];

const CASES: Array<[text: string, backgrounds: Layers[]]> = [
  ['.table th', [PAGE]],
  ['.table caption', [PAGE]],
  ['.table__footer', [PAGE]],
  ['.table-wrapper--responsive .table tbody td:before', [PAGE, ...ROW_TINTS]],
  ['.summary-list__key', [PAGE]],
  ['.caption', [PAGE]],
  ['.figure__caption', [PAGE]],
  ['.chart__description', [PAGE]],
  ['.chart__footer', [PAGE]],
  ['.chart__tooltip-label', [['.chart__tooltip']]],
  ['.error-page__description', [PAGE]],
  [
    '.gt-rich-text__content .ProseMirror p.is-editor-empty:first-child:before',
    [['.gt-rich-text']],
  ],
  ...both('breadcrumb').map(s => [s, [PAGE]] as [string, Layers[]]),
  ...both('pagination__ellipsis').map(s => [s, [PAGE]] as [string, Layers[]]),
  ['.gt-week-calendar__month-cell--outside', [PAGE]],
  ['.gt-week-calendar__month-count', [['.gt-week-calendar__month-count']]],
  ...both('accordion').map(s => {
    const header = `${s}__header:hover`;
    return [
      `${s}__summary`,
      [PAGE, [header], [`${s}--card`], [`${s}--card`, header]],
    ] as [string, Layers[]];
  }),
  ...both('anchor-links').flatMap(
    s =>
      [
        [`${s}__heading`, [[s]]],
        [`${s}__link`, [[s]]],
        [`${s}__link:hover`, [[s, `${s}__link:hover`]]],
        [`${s}__link--active`, [[s, `${s}__link--active`]]],
      ] as Array<[string, Layers[]]>,
  ),
  ...both('autocomplete').flatMap(s => {
    const dropdown = `${s}__dropdown`;
    return [
      [
        `${s}__option-description`,
        [[dropdown], [dropdown, `${s}__option:hover`]],
      ],
      [`${s}__empty`, [[dropdown]]],
      [`${s}__loading`, [[dropdown]]],
    ] as Array<[string, Layers[]]>;
  }),
  ...both('search-field').map(
    s => [`${s}__no-results`, [[`${s}__suggestions`]]] as [string, Layers[]],
  ),
  ...both('overflow-menu').map(s => {
    const panel = `${s}__panel`;
    return [
      `${s}__link--danger`,
      [
        [panel],
        [panel, `${s}__link--danger:hover`],
        [panel, `${s}__link:focus-visible`],
      ],
    ] as [string, Layers[]];
  }),
];

describe('text contrast in the built CSS', () => {
  it.each(CASES)('%s is >= 4.5:1 in light and dark', (text, backgrounds) => {
    const failing = backgrounds.flatMap(layers =>
      modes
        .map(mode => ({ mode, value: ratio(text, layers, mode) }))
        .filter(({ value }) => value < AA)
        .map(
          ({ mode, value }) =>
            `${value.toFixed(2)}:1 on ${layers.join(' > ') || 'the page'} (${mode})`,
        ),
    );
    expect(failing).toEqual([]);
  });

  it('placeholders are not faded and are >= 4.5:1 on the page', () => {
    const placeholders = [...rules.keys()].filter(s =>
      /::placeholder$|select--placeholder$/.test(s),
    );
    expect(placeholders).toContain('.gt-input::placeholder');
    expect(placeholders).toContain('.gt-select--placeholder');
    const failing = placeholders.filter(
      s =>
        Number(rules.get(s)?.get('opacity') ?? 1) < 1 ||
        modes.some(mode => ratio(s, PAGE, mode) < AA),
    );
    expect(failing).toEqual([]);
  });

  it('the alert footer does not fade its content', () => {
    for (const footer of both('alert__footer'))
      expect(rules.get(footer)?.has('opacity')).toBe(false);
  });

  it('positive control: the tertiary colour fails on the page in light mode', () => {
    const page = token('background', 'light');
    expect(contrast(token('text-tertiary', 'light'), page)).toBeCloseTo(
      2.07,
      2,
    );
  });
});

describe('--color-text-tertiary is for decoration', () => {
  const DECORATION = [
    /^\.(gt-)?breadcrumb__separator$/,
    /^\.(gt-)?empty-state__icon$/,
    /^\.error-page__illustration$/,
    /^\.(gt-)?badge--neutral \.(gt-)?badge__dot$/,
    /^\.(gt-)?status-lamp$/,
    // Disabled icon buttons: WCAG 1.4.3 exempts inactive controls.
    /^\.(gt-)?sortable-list__(handle|up|down):disabled$/,
    // The utility class and its responsive and hover variants.
    /^\.([\w\\ ]+:)*text-tertiary(:hover)?$/,
  ];

  it('is not the colour of any other rule', () => {
    const users = [...rules]
      .filter(([, d]) => [...d.values()].includes('var(--color-text-tertiary)'))
      .map(([selector]) => selector);
    expect(users.length).toBeGreaterThan(0);
    expect(users.filter(s => !DECORATION.some(d => d.test(s)))).toEqual([]);
  });
});

// A theme picks primary-dark as a background for white text, so in dark mode it
// can be too dark to read as text.
describe('--color-primary-dark is for backgrounds', () => {
  it('is not the text colour of any component', () => {
    const users = [...rules]
      .filter(([, d]) => d.get('color') === 'var(--color-primary-dark)')
      .map(([selector]) => selector);
    expect(users).toEqual([]);
  });
});
