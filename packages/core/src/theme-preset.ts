/**
 * Grundtone Theme Preset
 *
 * Standard reference colors. When installing Grundtone, you MUST configure your
 * theme colors - either customize this preset or provide your own.
 * The design system will not apply colors until you explicitly pass a theme.
 *
 * @example
 * // Nuxt: Configure in nuxt.config.ts
 * grundtone: {
 *   theme: {
 *     light: { colors: { primary: '#your-brand', ... } },
 *     dark: { colors: { primary: '#your-brand-dark', ... } }
 *   }
 * }
 *
 * @example
 * // Vue: Pass to ThemeProvider
 * import { defaultTheme, createTheme } from '@grundtone/core';
 * <ThemeProvider :theme="defaultTheme" />
 */

import type {
  ShadowLayer,
  Theme,
  ThemeBorderWidth,
  ThemeShadowHard,
  ThemeShadows,
} from './theme';

export type ColorPreset = Theme['colors'];

/**
 * Semantic color keys – all colors your app should configure.
 */
export const SEMANTIC_COLOR_KEYS = [
  // Brand
  'primary',
  'primaryLight',
  'primaryDark',
  'onPrimary',
  'secondary',
  'secondaryLight',
  'secondaryDark',
  // Status
  'success',
  'successLight',
  'successDark',
  'warning',
  'warningLight',
  'warningDark',
  'error',
  'errorLight',
  'errorDark',
  'info',
  'infoLight',
  'infoDark',
  // Surface
  'background',
  'backgroundAlt',
  'surface',
  'surfaceAlt',
  'surfaceRaised',
  'surfaceOverlay',
  'modalBackdrop',
  'desk',
  'deskDot',
  'titlebarStripe',
  // Text
  'text',
  'textSecondary',
  'textTertiary',
  'textInverse',
  'textPlaceholder',
  'textDisabled',
  // Border
  'borderLight',
  'borderMedium',
  'borderStrong',
  'borderInverse',
  // Focus
  'focus',
  'focusRing',
  // Neutral
  'neutral',
] as const;

/**
 * Standard reference colors (Bootstrap-inspired).
 * Copy and customize – do not use passively without reviewing.
 */
export const defaultColorPreset: ColorPreset = {
  // Brand
  primary: '#0059b3',
  primaryLight: '#3381cc',
  primaryDark: '#003a7a',
  onPrimary: '#ffffff',
  secondary: '#e9ecef',
  secondaryLight: '#f8f9fa',
  secondaryDark: '#dee2e6',
  // Status
  success: '#198754',
  successLight: '#d1e7dd',
  successDark: '#146c43',
  warning: '#ffc107',
  warningLight: '#fff3cd',
  warningDark: '#cc9a06',
  error: '#c92a3a',
  errorLight: '#f8d7da',
  errorDark: '#b02a37',
  info: '#0dcaf0',
  infoLight: '#cff4fc',
  infoDark: '#0aa2c0',
  // Surface
  background: '#ffffff',
  backgroundAlt: '#fafafa',
  surface: '#f8f9fa',
  surfaceAlt: '#f0f1f2',
  surfaceRaised: '#ffffff',
  surfaceOverlay: 'rgba(255,255,255,0.95)',
  modalBackdrop: 'rgba(0,0,0,0.5)',
  desk: '#e9ecef',
  deskDot: '#ced4da',
  titlebarStripe: '#dee2e6',
  // Text
  text: '#212529',
  textSecondary: '#5f676e',
  textTertiary: '#adb5bd',
  textInverse: '#ffffff',
  textPlaceholder: '#6b6b6b',
  textDisabled: '#d4d4d4',
  // Border
  borderLight: '#dee2e6',
  borderMedium: '#838a91',
  borderStrong: '#6c757d',
  borderInverse: 'rgba(255,255,255,0.2)',
  // Focus
  focus: '#0059b3',
  focusRing: 'rgba(0,89,179,0.7)',
  // Neutral
  neutral: '#6c757d',
};

/**
 * Dark mode preset (standard reference).
 */
export const defaultColorPresetDark: ColorPreset = {
  // Brand
  primary: '#4dabf7',
  primaryLight: '#74c0fc',
  primaryDark: '#339af0',
  onPrimary: '#121212',
  secondary: '#343a40',
  secondaryLight: '#495057',
  secondaryDark: '#2b3035',
  // Status
  success: '#51cf66',
  successLight: '#1a3d20',
  successDark: '#40c057',
  warning: '#ffd43b',
  warningLight: '#3d3a1a',
  warningDark: '#fab005',
  error: '#ff6b6b',
  errorLight: '#3d1a1c',
  errorDark: '#fa5252',
  info: '#4dabf7',
  infoLight: '#1a2e3d',
  infoDark: '#339af0',
  // Surface
  background: '#121212',
  backgroundAlt: '#1a1a1a',
  surface: '#1e1e1e',
  surfaceAlt: '#252525',
  surfaceRaised: '#2a2a2a',
  surfaceOverlay: 'rgba(30,30,30,0.95)',
  modalBackdrop: 'rgba(0,0,0,0.7)',
  desk: '#161616',
  deskDot: '#2c2c2c',
  titlebarStripe: '#3a3a3a',
  // Text
  text: '#ffffff',
  textSecondary: '#b0b0b0',
  textTertiary: '#808080',
  textInverse: '#121212',
  textPlaceholder: '#949494',
  textDisabled: '#4a4a4a',
  // Border
  borderLight: '#404040',
  borderMedium: '#777777',
  borderStrong: '#8c8c8c',
  borderInverse: 'rgba(0,0,0,0.3)',
  // Focus
  focus: '#4dabf7',
  focusRing: 'rgba(77,171,247,0.7)',
  // Neutral
  neutral: '#9e9e9e',
};

/**
 * 8px base unit spacing system.
 * All values are multiples of the 8px grid (4px = 0.5×, 8px = 1×, 16px = 2×, etc.).
 * Web: used as rem via CSS custom properties (--space-*).
 * React Native: convert to numbers (4, 8, 16, 24, 32, 48, 64, 80).
 */
export const defaultSpacing = {
  xs: '0.25rem', // 4px  — 0.5× base
  sm: '0.5rem', //  8px  — 1× base
  md: '1rem', //    16px — 2× base
  lg: '1.5rem', //  24px — 3× base
  xl: '2rem', //    32px — 4× base
  '2xl': '3rem', // 48px — 6× base
  '3xl': '4rem', // 64px — 8× base
  '4xl': '6rem', // 96px — 12× base
} as const;

/** Font families, sizes, weights and line heights of the default theme. */
export const defaultTypography = {
  fontFamily: {
    base: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
    heading:
      "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
    mono: "'IBM Plex Mono', 'Courier New', monospace",
  },
  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
  },
  fontWeight: {
    thin: 100,
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
  lineHeight: {
    none: 1,
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },
} as const;

/**
 * Structured shadow definitions — single source of truth.
 * Web: converted to CSS box-shadow strings via shadowLayersToCSS().
 * React Native: converted to iOS/Android shadow styles via shadowToRN().
 */
export const defaultShadowDefinitions: Record<string, ShadowLayer[]> = {
  xs: [{ x: 0, y: 1, blur: 2, spread: 0, color: '#000000', opacity: 0.05 }],
  sm: [
    { x: 0, y: 1, blur: 3, spread: 0, color: '#000000', opacity: 0.1 },
    { x: 0, y: 1, blur: 2, spread: 0, color: '#000000', opacity: 0.06 },
  ],
  md: [
    { x: 0, y: 4, blur: 6, spread: -1, color: '#000000', opacity: 0.1 },
    { x: 0, y: 2, blur: 4, spread: -1, color: '#000000', opacity: 0.06 },
  ],
  lg: [
    { x: 0, y: 10, blur: 15, spread: -3, color: '#000000', opacity: 0.1 },
    { x: 0, y: 4, blur: 6, spread: -2, color: '#000000', opacity: 0.05 },
  ],
  xl: [
    { x: 0, y: 20, blur: 25, spread: -5, color: '#000000', opacity: 0.1 },
    { x: 0, y: 10, blur: 10, spread: -5, color: '#000000', opacity: 0.04 },
  ],
  '2xl': [
    { x: 0, y: 25, blur: 50, spread: -12, color: '#000000', opacity: 0.25 },
  ],
  inner: [
    {
      x: 0,
      y: 2,
      blur: 4,
      spread: 0,
      color: '#000000',
      opacity: 0.06,
      inset: true,
    },
  ],
  // Hard offset shadow: no blur, no spread, drawn in a colour token so it
  // follows light/dark and colour overrides. Used by the card window variant.
  hard: [
    {
      x: 4,
      y: 4,
      blur: 0,
      spread: 0,
      color: '#000000',
      opacity: 1,
      colorToken: 'borderStrong',
    },
  ],
};

/**
 * Hard shadow parts, the defaults of `--shadow-hard-x`, `--shadow-hard-y` and
 * `--shadow-hard-color`. The colour is a token reference, so by default the
 * shadow follows light and dark exactly as before (`borderStrong`).
 */
export const defaultShadowHard: ThemeShadowHard = {
  x: '4px',
  y: '4px',
  color: 'var(--color-border-strong)',
};

/** `--shadow-hard`, built from the three parts above. */
export const HARD_SHADOW_CSS =
  'var(--shadow-hard-x) var(--shadow-hard-y) 0 0 var(--shadow-hard-color)';

/** True when `layers` is the default hard shadow (not overridden). */
export function isDefaultHardShadow(
  layers: ShadowLayer[] | undefined,
): boolean {
  return (
    JSON.stringify(layers) === JSON.stringify(defaultShadowDefinitions.hard)
  );
}

/** Parse a hex color string (#RGB or #RRGGBB) to { r, g, b }. */
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h[0] + h[0] + h[1] + h[1] + h[2] + h[2] : h;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

/** CSS colour for one shadow layer: a colour token var, or rgba() from hex. */
function shadowLayerColor(l: ShadowLayer): string {
  if (l.colorToken) {
    const token = `var(--color-${l.colorToken.replace(/[A-Z]/g, m => `-${m.toLowerCase()}`)})`;
    if (l.opacity >= 1) return token;
    return `color-mix(in srgb, ${token} ${Math.round(l.opacity * 100)}%, transparent)`;
  }
  const { r, g, b } = hexToRgb(l.color);
  return `rgba(${r}, ${g}, ${b}, ${l.opacity})`;
}

/** Convert structured shadow layers to a CSS box-shadow string. */
export function shadowLayersToCSS(layers: ShadowLayer[]): string {
  return layers
    .map(l => {
      const inset = l.inset ? 'inset ' : '';
      const px = (n: number) => (n === 0 ? '0' : `${n}px`);
      return `${inset}${px(l.x)} ${px(l.y)} ${px(l.blur)} ${px(l.spread)} ${shadowLayerColor(l)}`;
    })
    .join(', ');
}

/** CSS shadow strings for a set of structured definitions. */
function shadowsFromDefinitions(
  definitions: Record<string, ShadowLayer[]>,
): ThemeShadows {
  return {
    ...(Object.fromEntries(
      Object.entries(definitions).map(([k, layers]) => [
        k,
        k === 'hard' && isDefaultHardShadow(layers)
          ? HARD_SHADOW_CSS
          : shadowLayersToCSS(layers),
      ]),
    ) as Omit<ThemeShadows, 'none'>),
    none: 'none',
  };
}

/** CSS shadow strings derived from structured definitions. */
export const defaultShadows: ThemeShadows = shadowsFromDefinitions(
  defaultShadowDefinitions,
);

/** Corner radii of the default theme. */
export const defaultRadius = {
  none: '0',
  xs: '0.125rem',
  sm: '0.25rem',
  md: '0.375rem',
  lg: '0.5rem',
  xl: '0.75rem',
  '2xl': '1rem',
  '3xl': '1.5rem',
  full: '9999px',
} as const;

/**
 * Border width scale. Web: `--border-width-{thin|medium|thick}`.
 * React Native: `parseFloat()` the value to get the point width.
 */
export const defaultBorderWidth: ThemeBorderWidth = {
  thin: '1px',
  medium: '2px',
  thick: '4px',
};

/** Durations and easings of the default theme. */
export const defaultTransitions = {
  duration: { fast: '150ms', base: '300ms', slow: '500ms' },
  timing: {
    ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    linear: 'linear',
  },
} as const;

/** Stacking order of the default theme. */
export const defaultZIndex = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
  toast: 1080,
} as const;

/** Each nested group partial, one level deep. */
type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? Partial<T[P]> : T[P];
};

/**
 * Overrides accepted by `createTheme()` per mode, as an alternative to a bare
 * colour preset. Every field is optional — unset fields use the defaults, and
 * partial `typography` / `transitions` groups merge with them.
 */
export interface CreateThemeOverrides {
  /** Semantic colour overrides */
  colors?: Partial<ColorPreset>;
  /** Font families, sizes, weights and line heights */
  typography?: DeepPartial<Theme['typography']>;
  /** Border radius scale */
  radius?: Partial<Theme['radius']>;
  /** Transition durations and timing functions */
  transitions?: DeepPartial<Theme['transitions']>;
  /** Spacing scale */
  spacing?: Partial<Theme['spacing']>;
  /** Border width scale */
  borderWidth?: Partial<ThemeBorderWidth>;
  /**
   * Structured shadows, merged per key with the defaults: a key you set
   * replaces that shadow's layers, every other shadow stays. `theme.shadows`
   * (the CSS strings) is derived from the result.
   */
  shadowDefinitions?: Record<string, ShadowLayer[]>;
  /**
   * Offsets and colour of the hard shadow, merged with `defaultShadowHard`.
   * Set only `color` to change the colour in this mode. Not used when
   * `shadowDefinitions.hard` is overridden.
   */
  shadowHard?: Partial<ThemeShadowHard>;
  /** Z-index layers */
  zIndex?: Partial<Theme['zIndex']>;
}

const OVERRIDE_KEYS = [
  'colors',
  'typography',
  'radius',
  'transitions',
  'spacing',
  'borderWidth',
  'shadowDefinitions',
  'shadowHard',
  'zIndex',
] as const;

/**
 * Accepts both per-mode forms (riff qw9kcvy4x7whhmzcur84km4s): an override
 * object with any of OVERRIDE_KEYS, or a bare colour preset. 2.22.0 accepted
 * both; 3.0.0 lost the override form without declaring it, so every value in
 * such an object silently resolved to the defaults and the groups were spread
 * into the colour map. A colour preset has none of these keys, so a preset is
 * never read as overrides. The reverse is not guarded: any of these keys, even
 * with an undefined value, makes the whole object the override form, and colour
 * keys at its top level are ignored (2.22.0 parity, declared on createTheme).
 */
function normalise(
  input: Partial<ColorPreset> | CreateThemeOverrides | undefined,
): CreateThemeOverrides {
  if (!input) return {};
  if (OVERRIDE_KEYS.some(key => key in input))
    return input as CreateThemeOverrides;
  return { colors: input as Partial<ColorPreset> };
}

function mergeTypography(
  base: Theme['typography'],
  overrides?: DeepPartial<Theme['typography']>,
): Theme['typography'] {
  if (!overrides) return { ...base };
  return {
    fontFamily: { ...base.fontFamily, ...overrides.fontFamily },
    fontSize: { ...base.fontSize, ...overrides.fontSize },
    fontWeight: { ...base.fontWeight, ...overrides.fontWeight },
    lineHeight: { ...base.lineHeight, ...overrides.lineHeight },
  };
}

function mergeTransitions(
  base: Theme['transitions'],
  overrides?: DeepPartial<Theme['transitions']>,
): Theme['transitions'] {
  if (!overrides) return { ...base };
  return {
    duration: { ...base.duration, ...overrides.duration },
    timing: { ...base.timing, ...overrides.timing },
  };
}

function buildTheme(
  mode: Theme['mode'],
  colorDefaults: ColorPreset,
  overrides: CreateThemeOverrides,
): Theme {
  const shadowDefinitions = {
    ...defaultShadowDefinitions,
    ...overrides.shadowDefinitions,
  };
  return {
    mode,
    colors: { ...colorDefaults, ...overrides.colors } as Theme['colors'],
    spacing: { ...defaultSpacing, ...overrides.spacing },
    typography: mergeTypography(defaultTypography, overrides.typography),
    shadows: shadowsFromDefinitions(shadowDefinitions),
    shadowDefinitions,
    shadowHard: { ...defaultShadowHard, ...overrides.shadowHard },
    radius: { ...defaultRadius, ...overrides.radius },
    borderWidth: { ...defaultBorderWidth, ...overrides.borderWidth },
    transitions: mergeTransitions(defaultTransitions, overrides.transitions),
    zIndex: { ...defaultZIndex, ...overrides.zIndex },
  };
}

/**
 * Create a theme with your brand. Each mode takes either a bare colour preset
 * (`{ light: { primary } }`) or an override object
 * (`{ light: { colors, typography, radius, spacing, transitions, borderWidth,
 * shadowDefinitions, shadowHard, zIndex } }`).
 * Override only what you need – the rest uses standard defaults.
 *
 * An object with any of `colors`, `typography`, `radius`, `spacing`,
 * `transitions`, `borderWidth`, `shadowDefinitions`, `shadowHard` or `zIndex` as a
 * key (even undefined) is read entirely as the override form, and colour keys at its
 * top level are ignored without an error, as in
 * 2.22.0: `{ light: { primary, radius } }` drops `primary`. Write
 * `{ light: { colors: { primary }, radius } }` instead.
 */
export function createTheme(overrides: {
  light?: Partial<ColorPreset> | CreateThemeOverrides;
  dark?: Partial<ColorPreset> | CreateThemeOverrides;
}): { light: Theme; dark: Theme } {
  return {
    light: buildTheme('light', defaultColorPreset, normalise(overrides.light)),
    dark: buildTheme('dark', defaultColorPresetDark, normalise(overrides.dark)),
  };
}

/**
 * Default theme (standard colors).
 * Use createTheme() to customize – do not ship without reviewing colors.
 */
export const defaultTheme = buildTheme('light', defaultColorPreset, {});
