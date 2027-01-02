import type { EmailTheme } from './theme';
import type { InfoTone } from './blocks/infobox';
import { shadowOf, stripes, type WindowOptions } from './window';

interface Rule {
  selectors: string[];
  /** Text colour. */
  color?: string;
  /** Background colour. */
  background?: string;
  /** Anything else, such as a border colour. */
  other?: Record<string, string>;
}

/**
 * The colours of the dark theme, by class. Later rules win over earlier ones:
 * all have one class and at most one element, so the order decides.
 */
function rules(dark: EmailTheme, window?: WindowOptions): Rule[] {
  const c = dark.colors;
  const card = dark.layout.contentBackground;
  const below = dark.layout.bodyText;
  const tones: Record<
    InfoTone,
    [background: string, edge: string, text: string]
  > = {
    info: [c.infoLight, c.info, c.infoDark],
    success: [c.successLight, c.success, c.successDark],
    warning: [c.warningLight, c.warning, c.warningDark],
    error: [c.errorLight, c.error, c.errorDark],
  };
  const list: Rule[] = [
    // MJML puts the class on `<body>` and the colour on the div inside it too.
    {
      selectors: ['body', '.gt-body', '.gt-body > div'],
      background: dark.layout.bodyBackground,
    },
    { selectors: ['.gt-card', '.gt-card table'], background: card },
    { selectors: ['.gt-card div', '.gt-card td'], color: c.text },
    { selectors: ['.gt-card a', '.gt-link'], color: c.primary },
    { selectors: ['.gt-heading div', '.gt-text div'], color: c.text },
    {
      selectors: ['.gt-muted div', '.gt-text-secondary', '.gt-text-tertiary'],
      color: c.textSecondary,
    },
    {
      selectors: ['.gt-fallback-link div', '.gt-fallback-link a'],
      color: c.textSecondary,
    },
    {
      selectors: ['.gt-footer div', '.gt-footer a'],
      color: below ?? c.textSecondary,
    },
    {
      selectors: ['.gt-fallback-link-footer div', '.gt-fallback-link-footer a'],
      color: below ?? c.text,
    },
    {
      selectors: ['.gt-divider p', '.gt-divider-cell'],
      other: { 'border-top-color': c.border },
    },
    {
      selectors: ['.gt-card .gt-cell'],
      color: c.text,
      other: { 'border-color': c.border },
    },
    {
      selectors: ['.gt-card .gt-cell-muted'],
      color: c.textSecondary,
      other: { 'border-color': c.border },
    },
    {
      selectors: ['.gt-button td'],
      background: c.primary,
      ...(dark.buttonBorder && { other: { border: dark.buttonBorder } }),
    },
    { selectors: ['.gt-button a'], color: c.onPrimary, background: c.primary },
    {
      selectors: ['.gt-button-secondary td'],
      background: c.surface,
      other: { 'border-color': c.border },
    },
    {
      selectors: ['.gt-button-secondary a'],
      color: c.primary,
      background: c.surface,
    },
    ...Object.entries(tones).flatMap(([tone, [background, edge, text]]) => [
      {
        selectors: [`.gt-infobox-${tone} td`, `.gt-infobox-${tone} td table`],
        background,
        other: { 'border-color': edge },
      },
      { selectors: [`.gt-infobox-${tone} div`], color: text },
    ]),
    {
      selectors: ['.gt-infobox-outline td'],
      other: { 'border-color': c.borderStrong },
    },
  ];
  if (!window) return list;

  const line = { 'border-color': c.borderStrong };
  return [
    ...list,
    {
      selectors: ['.gt-window-bar', '.gt-window-bar table', '.gt-window-plain'],
      background: card,
    },
    // The frame is on the first cell inside, and only it has a border.
    {
      selectors: ['.gt-window-bar td', '.gt-window > table > tbody > tr > td'],
      other: line,
    },
    {
      selectors: ['.gt-window-stripes'],
      background: card,
      other: { 'background-image': stripes(dark) },
    },
    { selectors: ['.gt-window-box'], background: card, other: line },
    { selectors: ['.gt-window-title'], color: c.text, background: card },
    ...(window.shadow
      ? [
          {
            selectors: ['.gt-window-bar', '.gt-window'],
            other: { 'box-shadow': shadowOf(dark, window) },
          },
        ]
      : []),
  ];
}

const block = (selectors: string[], css: Record<string, string>) =>
  `${selectors.join(', ')} { ${Object.entries(css)
    .map(([name, value]) => `${name}: ${value} !important;`)
    .join(' ')} }`;

/**
 * The dark colours twice: for clients that follow the device
 * (`prefers-color-scheme`), and for Outlook on the web and on phones, which put
 * `data-ogsc` (text) and `data-ogsb` (backgrounds) on the page instead.
 */
export function darkStyles(dark: EmailTheme, window?: WindowOptions): string {
  const list = rules(dark, window);
  const media = list.map(r =>
    block(r.selectors, {
      ...(r.color && { color: r.color }),
      ...(r.background && { 'background-color': r.background }),
      ...r.other,
    }),
  );
  const outlook = list.flatMap(r => {
    const within = (attribute: string) =>
      r.selectors
        .filter(s => s !== 'body')
        .map(s => `[data-${attribute}] ${s}`);
    const text = {
      ...(r.color && { color: r.color }),
      ...r.other,
    };
    return [
      ...(Object.keys(text).length ? [block(within('ogsc'), text)] : []),
      ...(r.background
        ? [block(within('ogsb'), { 'background-color': r.background })]
        : []),
    ];
  });

  return `
  <mj-raw>
    <meta name="color-scheme" content="light dark" />
    <meta name="supported-color-schemes" content="light dark" />
  </mj-raw>
  <mj-style>
    :root { color-scheme: light dark; supported-color-schemes: light dark; }
    @media (prefers-color-scheme: dark) {
      ${media.join('\n      ')}
    }
    ${outlook.join('\n    ')}
  </mj-style>`;
}
