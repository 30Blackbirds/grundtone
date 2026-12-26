import { createTheme, type Theme } from '@grundtone/core';
import { applyThemeToDOM } from '@grundtone/vue';

export type CssVariables = Record<string, string>;

export interface SiteTheme {
  label: string;
  theme: Theme;
  /** Design system variables that a Theme object has no key for. */
  variables?: CssVariables;
  /** Draw the cards as windows: a component option, not a token. */
  windows?: boolean;
}

// Only REAL palettes get a pill. The blog palette is a published token set
// (live on the CDN, consumed by a running blog). Neutral-by-design brands
// deliberately have NO pill: they inherit grundtone verbatim, so a switch
// would show nothing. Future pills must be "real AND demonstrably different":
// diversity over count.
const stock = createTheme({});

const blog = createTheme({
  light: {
    primary: '#e94560',
    primaryLight: '#f27a8c',
    primaryDark: '#cf2f49',
    onPrimary: '#ffffff',
    secondary: '#c4a35a',
    warning: '#e0a800',
    info: '#4dabf7',
    background: '#fbfaf8',
    surface: '#f4f2ee',
    surfaceRaised: '#ffffff',
    text: '#1a1a2e',
    textSecondary: '#6b6b78',
    textTertiary: '#70707d',
  },
});

// Resotone's editor, light. The values are those of its own mapping of
// grundtone's tokens (resotone, studio/app/assets/grundtone.css and theme.css),
// with its color-mix() expressions worked out.
const resotone = createTheme({
  light: {
    colors: {
      primary: '#1b1a2e',
      primaryDark: '#363547',
      primaryLight: '#f3ead6',
      onPrimary: '#ffffff',
      secondary: '#f1f3f5',
      secondaryDark: '#e3e6ea',
      error: '#c63b52',
      errorDark: '#c63b52',
      errorLight: '#fce5e9',
      success: '#2f9e44',
      background: '#ffffff',
      backgroundAlt: '#f6f7f9',
      surface: '#ffffff',
      surfaceAlt: '#f1f3f5',
      surfaceRaised: '#ffffff',
      modalBackdrop: 'rgba(28, 32, 36, 0.28)',
      desk: '#eceef1',
      deskDot: '#d3d7dc',
      titlebarStripe: '#d9dde2',
      text: '#1c2024',
      textSecondary: '#5c636a',
      textTertiary: '#5c636a',
      borderLight: '#e3e6ea',
      borderMedium: '#c9ced4',
      // The ink line round the windows.
      borderStrong: '#1b1a2e',
      focus: '#e94560',
      focusRing: 'rgba(233, 69, 96, 0.3)',
    },
    typography: {
      fontFamily: {
        base: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        heading: "'Space Grotesk', ui-sans-serif, system-ui, sans-serif",
        mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
      },
    },
    radius: { sm: '5px', md: '8px', lg: '8px' },
    borderWidth: { medium: '1px' },
    shadowHard: { color: 'rgba(28, 32, 36, 0.14)' },
  },
});

export const themes = {
  light: { label: 'grundtone light', theme: stock.light },
  dark: { label: 'grundtone dark', theme: stock.dark },
  blog: { label: '30 blackbirds Blog', theme: blog.light },
  resotone: {
    label: 'Resotone',
    theme: resotone.light,
    variables: {
      '--desk-dot-gap': '8px',
      '--titlebar-height': '28px',
      '--titlebar-stripe-offset': '2px',
      '--titlebar-stripe-width': '1px',
      '--titlebar-gap-width': '2px',
    },
    windows: true,
  },
} satisfies Record<string, SiteTheme>;

export type ThemeKey = keyof typeof themes;

/** WCAG relative luminance of a `#rrggbb` colour. */
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map(at => {
    const c = Number.parseInt(hex.slice(at, at + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio between two `#rrggbb` colours, from 1 to 21. */
export function contrast(a: string, b: string): number {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}

export interface CustomThemeChoice {
  /** `#rrggbb` */
  primary: string;
  /** Pixels */
  radius: number;
}

function customOverrides({ primary, radius }: CustomThemeChoice) {
  const white = contrast(primary, '#ffffff');
  return {
    light: {
      colors: {
        primary,
        primaryDark: `color-mix(in srgb, ${primary}, black 25%)`,
        onPrimary:
          white >= contrast(primary, '#000000') ? '#ffffff' : '#000000',
      },
      radius: { sm: `${radius / 2}px`, md: `${radius}px`, lg: `${radius}px` },
    },
  };
}

/** The theme a visitor builds on /themes. */
export function customTheme(choice: CustomThemeChoice): SiteTheme {
  const { light } = createTheme(customOverrides(choice));
  return { label: 'your theme', theme: light };
}

/** The code that makes the same theme in an app. */
export function customThemeCode(choice: CustomThemeChoice): string {
  const overrides = JSON.stringify(customOverrides(choice), null, 2)
    .replace(/"(\w+)":/g, '$1:')
    .replaceAll('"', "'");
  return `import { createTheme } from '@grundtone/core';
import { applyThemeToDOM } from '@grundtone/vue';

const { light } = createTheme(${overrides});

applyThemeToDOM(light);`;
}

/**
 * Every variable `applyThemeToDOM()` writes for a theme, caught from the
 * function itself, so the list on the page cannot differ from what it does.
 * Empty without a document, as the function is.
 */
export function cssVariables({ theme, variables }: SiteTheme): CssVariables {
  const written: CssVariables = {};
  const style = {
    setProperty: (name: string, value: string) => (written[name] = value),
  };
  applyThemeToDOM(theme, { style } as unknown as HTMLElement);
  return { ...written, ...variables };
}

/** Put a theme on the page, and take away what the previous one added. */
export function showTheme(next: SiteTheme, previous?: SiteTheme): void {
  const { style } = document.documentElement;
  for (const name of Object.keys(previous?.variables ?? {})) {
    style.removeProperty(name);
  }
  applyThemeToDOM(next.theme);
  for (const [name, value] of Object.entries(next.variables ?? {})) {
    style.setProperty(name, value);
  }
}

export interface TokenChange {
  name: string;
  /** Undefined when grundtone leaves the variable unset */
  from: string | undefined;
  to: string;
}

export interface TokenChangeGroup {
  label: string;
  /** The values are colours, to be shown with a swatch */
  colors: boolean;
  changes: TokenChange[];
}

/** The tokens a theme gives another value than grundtone light, by kind. */
export function tokenChanges(entry: SiteTheme): TokenChangeGroup[] {
  const base = cssVariables(themes.light);
  const changes = Object.entries(cssVariables(entry))
    .map(([name, to]) => ({ name, from: base[name], to }))
    .filter(({ name, from, to }) => name.startsWith('--') && from !== to);

  const isColor = ({ name }: TokenChange) => /(^--|-)color(-|$)/.test(name);
  const isFont = ({ name }: TokenChange) => /^--(font|line)-/.test(name);
  return [
    { label: 'Colours', colors: true, changes: changes.filter(isColor) },
    { label: 'Fonts', colors: false, changes: changes.filter(isFont) },
    {
      label: 'Shape and pattern',
      colors: false,
      changes: changes.filter(c => !isColor(c) && !isFont(c)),
    },
  ].filter(group => group.changes.length > 0);
}
