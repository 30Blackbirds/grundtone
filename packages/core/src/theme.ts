import type { InjectionKey, Ref } from 'vue';
import type { CreateThemeOverrides } from './theme-preset';

export type ThemeMode = 'light' | 'dark' | 'auto';

/**
 * Semantic color tokens – configure these to match your brand.
 * All keys map to CSS var: --color-{kebab-case-key}
 *
 * Shade-based naming: `primaryLight`/`primaryDark` instead of state-based
 * (`primaryHover`/`primaryActive`). Components decide which shade to use
 * for hover, active, tint, etc.
 */
export interface ThemeColors {
  // Brand
  primary: string;
  primaryLight: string;
  primaryDark: string;
  onPrimary: string;
  secondary: string;
  secondaryLight: string;
  secondaryDark: string;
  // Status
  success: string;
  successLight: string;
  successDark: string;
  warning: string;
  warningLight: string;
  warningDark: string;
  error: string;
  errorLight: string;
  errorDark: string;
  info: string;
  infoLight: string;
  infoDark: string;
  // Surface
  background: string;
  backgroundAlt: string;
  surface: string;
  surfaceAlt: string;
  surfaceRaised: string;
  surfaceOverlay: string;
  modalBackdrop: string;
  /**
   * Desk: the background behind windows in a windowed app shell. The three
   * desk and title bar keys are optional so that hand-written colour sets from
   * before they existed still type-check; `createTheme()` fills them from the
   * presets and the design system defines the CSS variables.
   */
  desk?: string;
  /** Dot colour of the desk pattern */
  deskDot?: string;
  /** Stripe colour of a striped window title bar */
  titlebarStripe?: string;
  // Text
  text: string;
  textSecondary: string;
  textTertiary: string;
  textInverse: string;
  textPlaceholder: string;
  textDisabled: string;
  // Border
  borderLight: string;
  borderMedium: string;
  borderStrong: string;
  borderInverse: string;
  // Focus
  focus: string;
  focusRing: string;
  // Neutral
  neutral: string;
}

export interface ThemeSpacing {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  '2xl': string;
  '3xl': string;
  '4xl': string;
}

export interface ThemeTypography {
  fontFamily: {
    base: string;
    heading: string;
    mono: string;
  };
  fontSize: {
    xs: string;
    sm: string;
    base: string;
    lg: string;
    xl: string;
    '2xl': string;
    '3xl': string;
    '4xl': string;
    '5xl': string;
  };
  fontWeight: {
    thin: number;
    light: number;
    normal: number;
    medium: number;
    semibold: number;
    bold: number;
    extrabold: number;
  };
  lineHeight: {
    none: number;
    tight: number;
    snug: number;
    normal: number;
    relaxed: number;
    loose: number;
  };
}

export interface ThemeShadows {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  '2xl': string;
  inner: string;
  none: string;
  /**
   * Hard offset shadow (no blur). Optional so that hand-built `Theme`
   * literals from before it existed still type-check; `createTheme()`
   * always sets it.
   */
  hard?: string;
}

/**
 * Structured shadow layer — platform-agnostic description of a single
 * CSS box-shadow layer. Web converts to CSS string; React Native converts
 * to iOS shadowColor/Offset/Opacity/Radius + Android elevation.
 */
export interface ShadowLayer {
  x: number;
  y: number;
  blur: number;
  spread: number;
  color: string;
  opacity: number;
  inset?: boolean;
  /**
   * Semantic colour token to draw the layer in, instead of `color`. Web emits
   * `var(--color-{token})`, so the shadow follows light/dark and any colour
   * override. React Native resolves it from `theme.colors` when the colours
   * are passed to `shadowToRN()`. `color` stays the fallback.
   */
  colorToken?: keyof ThemeColors;
}

/**
 * Parts of the hard shadow as CSS-level tokens. Web: `--shadow-hard-x`,
 * `--shadow-hard-y` and `--shadow-hard-color`, from which `--shadow-hard` is
 * built (`x y 0 0 color`). Set per mode, so light and dark can use different
 * colours.
 */
export interface ThemeShadowHard {
  /** Horizontal offset, e.g. `4px` */
  x: string;
  /** Vertical offset, e.g. `4px` */
  y: string;
  /** Any CSS colour, e.g. `rgba(28,32,36,0.14)` or a `var(--color-*)` */
  color: string;
}

export interface ThemeRadius {
  none: string;
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  '2xl': string;
  '3xl': string;
  full: string;
}

/**
 * Border width scale. Maps to CSS var `--border-width-{key}`.
 */
export interface ThemeBorderWidth {
  thin: string;
  medium: string;
  thick: string;
}

export interface ThemeTransitions {
  duration: {
    fast: string;
    base: string;
    slow: string;
  };
  timing: {
    ease: string;
    easeIn: string;
    easeOut: string;
    easeInOut: string;
    linear: string;
  };
}

export interface ThemeZIndex {
  dropdown: number;
  sticky: number;
  fixed: number;
  modalBackdrop: number;
  modal: number;
  popover: number;
  tooltip: number;
  toast: number;
}

export interface Theme {
  mode: ThemeMode;
  colors: ThemeColors;
  spacing: ThemeSpacing;
  typography: ThemeTypography;
  shadows: ThemeShadows;
  shadowDefinitions: Record<string, ShadowLayer[]>;
  /**
   * Offsets and colour of the hard shadow. Optional so that hand-built `Theme`
   * literals still type-check; `createTheme()` always sets it.
   */
  shadowHard?: ThemeShadowHard;
  radius: ThemeRadius;
  /**
   * Border width scale. Optional so that hand-built `Theme` literals from
   * before it existed still type-check; `createTheme()` always sets it, and
   * consumers fall back to `defaultBorderWidth` when it is missing.
   */
  borderWidth?: ThemeBorderWidth;
  transitions: ThemeTransitions;
  zIndex: ThemeZIndex;
}

export interface ThemeProviderContext {
  theme: Readonly<Ref<Theme>>;
  mode: Readonly<Ref<ThemeMode>>;
  isDark: Readonly<Ref<boolean>>;
  isLight: Readonly<Ref<boolean>>;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  applyTheme: () => void;
}

/** Injection key the theme provider provides its context under. */
export const THEME_INJECTION_KEY: InjectionKey<ThemeProviderContext> =
  Symbol('grundtone-theme');

/**
 * Theme configuration: separate light and dark overrides, for example what
 * `createTheme()` returns, or a single set of overrides. A single set applies to
 * both modes, except its `colors`, which apply to light only. Every group is
 * merged with the defaults. `shadows` is not read: set `shadowDefinitions`.
 */
export type ThemeConfig =
  | Partial<Theme>
  | CreateThemeOverrides
  | {
      light?: Partial<Theme> | CreateThemeOverrides;
      dark?: Partial<Theme> | CreateThemeOverrides;
    };

export interface ThemeProviderProps {
  mode?: ThemeMode;
  theme?: ThemeConfig;
  enableTransitions?: boolean;
  persistMode?: boolean;
  storageKey?: string;
}
