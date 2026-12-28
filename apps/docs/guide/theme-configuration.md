# Theme Configuration

How the theme system works and how to configure it in each package. See
[Installation](/guide/installation) for setup steps.

Build a theme and copy its code on [grundtone.dev/themes](https://grundtone.dev/themes).

---

## Theme Interface

Every theme object contains the following token groups:

```ts
interface Theme {
  mode: 'light' | 'dark' | 'auto';
  colors: ThemeColors;
  spacing: ThemeSpacing;
  typography: ThemeTypography;
  shadows: ThemeShadows;           // CSS box-shadow strings (web)
  shadowDefinitions: Record<string, ShadowLayer[]>; // structured (cross-platform)
  radius: ThemeRadius;
  borderWidth?: ThemeBorderWidth;  // thin | medium | thick (always set by createTheme)
  transitions: ThemeTransitions;
  zIndex: ThemeZIndex;
}
```

| Token group          | Web (CSS custom properties)      | React Native                                         | Docs                                                                                       |
| -------------------- | -------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `colors`             | `--color-*`                      | `theme.colors.*`                                     | [Web](/web/colors) · [RN](/react-native/colors)                                            |
| `spacing`            | `--space-*`                      | `theme.spacing.*` (rem → px)                         | [Web](/web/spacing) · [RN](/react-native/spacing)                                          |
| `typography`         | `--font-family-*`, `--font-size-*`, `--font-weight-*`, `--line-height-*` | `theme.typography.*`           | [RN](/react-native/typography)                                                              |
| `shadows`            | `--shadow-*`                     | Use `shadowDefinitions` instead                      | [Web](/web/shadow)                                                                          |
| `shadowDefinitions`  | —                                | `shadowToRN(theme.shadowDefinitions.md)`             | [RN](/react-native/shadows)                                                                 |
| `radius`             | `--radius-*`                     | `theme.radius.*` (rem → px)                          | [Web](/web/border) · [RN](/react-native/radius)                                            |
| `borderWidth`        | `--border-width-*`               | `borderWidthsToRN(theme.borderWidth)` (px → number)  | [Web](/web/border) · [RN](/react-native/shadows#border-widths)                             |
| `transitions`        | `--duration-*`, `--ease-*`       | `theme.transitions.*` (parse for Animated)           | [Web](/web/transitions) · [RN](/react-native/transitions)                                  |
| `zIndex`             | `--z-*`                          | `theme.zIndex.*`                                     | [Web](/web/z-index) · [RN](/react-native/z-index)                                          |

---

## Colors

Colors are the primary customisation point. Grundtone uses **semantic color tokens** — names like
`primary`, `background`, `text` — instead of raw hex values. Your app uses these names; the actual
colors come from the theme you configure.

### Semantic Color Keys

| Token                                                                                                                                                   | Purpose                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| `primary`, `primaryLight`, `primaryDark`, `onPrimary`                                                                                                   | Primary actions, links, buttons |
| `secondary`, `secondaryLight`, `secondaryDark`                                                                                                          | Secondary actions               |
| `success`, `successLight`, `successDark`, `warning`, `warningLight`, `warningDark`, `error`, `errorLight`, `errorDark`, `info`, `infoLight`, `infoDark` | Status and feedback             |
| `background`, `backgroundAlt`, `surface`, `surfaceAlt`, `surfaceRaised`, `surfaceOverlay`                                                               | Backgrounds                     |
| `modalBackdrop`                                                                                                                                         | Scrim behind modals and overlays |
| `desk`, `deskDot`, `titlebarStripe`                                                                                                                     | Windowed app shells: desk, desk dots, striped window title bar |
| `text`, `textSecondary`, `textTertiary`, `textInverse`, `textPlaceholder`, `textDisabled`                                                               | Text colors. `textTertiary` is for decoration, not for text |
| `borderLight`, `borderMedium`, `borderStrong`, `borderInverse`                                                                                          | Borders                         |
| `focus`, `focusRing`                                                                                                                                    | Focus states                    |
| `neutral`                                                                                                                                               | Neutral UI elements             |

See [Colors](/web/colors) for the full token reference with swatches.

---

## `createTheme()`

All packages use `createTheme()` from `@grundtone/core` to build themes. Override only the colors
you need; everything else (spacing, typography, shadows, radius, transitions, z-index) uses defaults,
unless you [override that too](#override-object-form).

```ts
import { createTheme } from '@grundtone/core';

const { light, dark } = createTheme({
  light: {
    primary: '#0059b3',
    primaryLight: '#3381cc',
    primaryDark: '#003a7a',
    onPrimary: '#ffffff',
    // Override any semantic color
  },
  dark: {
    primary: '#4dabf7',
    primaryLight: '#74c0fc',
    primaryDark: '#339af0',
    onPrimary: '#121212',
  },
});
```

The returned `light` and `dark` objects are complete `Theme` instances with all token groups
populated.

### Override object form

Instead of a bare colour preset, each mode also takes an override object. Every group is optional
and merges with the defaults:

```ts
const { light, dark } = createTheme({
  light: {
    colors: { borderStrong: '#111111', surfaceAlt: '#ffe8a3' },
    radius: { lg: '0' },
    borderWidth: { medium: '3px' },
    // Replaces only the `hard` shadow; every other shadow keeps its default
    shadowDefinitions: {
      hard: [{ x: 6, y: 6, blur: 0, spread: 0, color: '#000000', opacity: 1, colorToken: 'text' }],
    },
  },
  dark: { borderWidth: { medium: '3px' } },
});
```

| Key                 | Merges with              |
| ------------------- | ------------------------ |
| `colors`            | the mode's colour preset |
| `typography`        | `defaultTypography`      |
| `radius`            | `defaultRadius`          |
| `spacing`           | `defaultSpacing`         |
| `transitions`       | `defaultTransitions`     |
| `borderWidth`       | `defaultBorderWidth`     |
| `shadowDefinitions` | `defaultShadowDefinitions` (per shadow key; `theme.shadows` is derived from the result) |
| `shadowHard`        | `defaultShadowHard`      |
| `zIndex`            | `defaultZIndex`          |

Any of these keys makes the whole object the override form: colour keys at its top level are then
ignored. Put colours under `colors`.

In Vue, pass the result to `GrundtoneThemeProvider`, or pass the overrides themselves. It writes every
group as CSS variables on `<html>`:

```vue
<GrundtoneThemeProvider
  :theme="{
    light: { colors: { primary: '#0a7d5a' }, radius: { lg: '0' } },
    dark: { colors: { primary: '#5fd3a8' }, radius: { lg: '0' } },
  }"
>
  <App />
</GrundtoneThemeProvider>
```

A single set without `light` and `dark`, such as `{ radius: { lg: '0' } }`, applies to both modes.
Only its `colors` apply to light mode alone: light colours cannot be read on the dark defaults.

---

## Shadows: Structured Definitions

Shadows use a **structured, cross-platform** representation. Each shadow level (xs–2xl, inner, hard) is
defined as an array of `ShadowLayer` objects:

```ts
interface ShadowLayer {
  x: number;       // offset-x (px)
  y: number;       // offset-y (px)
  blur: number;    // blur-radius (px)
  spread: number;  // spread-radius (px)
  color: string;   // hex, e.g. '#000000'
  opacity: number; // 0–1
  inset?: boolean;
  colorToken?: keyof ThemeColors; // draw in a colour token instead of `color`
}
```

`colorToken` draws the layer in a semantic colour: web emits `var(--color-{token})` (mixed with
`transparent` when `opacity` is below 1), so the shadow follows light/dark and colour overrides.
React Native resolves it with `shadowToRN(layers, theme.colors)`. `color` stays the fallback.

The `hard` shadow is an offset shadow with no blur — `4px 4px 0 0` in the `borderStrong` colour
token. The card [window variant](/vue/card#window) uses it.

Each mode has its own `shadowDefinitions`, so light and dark can draw the hard shadow in different
colours or opacities. For example, 14% of the text colour in light and 50% black in dark:

```ts
const { light, dark } = createTheme({
  light: {
    shadowDefinitions: {
      hard: [{ x: 4, y: 4, blur: 0, spread: 0, color: '#000000', opacity: 0.14, colorToken: 'text' }],
    },
  },
  dark: {
    shadowDefinitions: {
      hard: [{ x: 4, y: 4, blur: 0, spread: 0, color: '#000000', opacity: 0.5 }],
    },
  },
});
```

To change only the colour or the offset, set `shadowHard` (`x`, `y`, `color`, all optional) instead:
`createTheme({ light: { shadowHard: { color: 'rgba(28,32,36,0.14)' } } })`. It sets
`--shadow-hard-x`, `--shadow-hard-y` and `--shadow-hard-color`, from which `--shadow-hard` is built.
`shadowDefinitions.hard` wins when you set it. React Native reads `shadowDefinitions.hard`.

Apply each theme with `applyThemeToDOM()` (or `GrundtoneThemeProvider`) when its mode is active. Without
overrides both modes keep the default `borderStrong` shadow.

The `theme.shadows` object contains pre-built CSS `box-shadow` strings derived from these
definitions — web consumers use it as before. The `theme.shadowDefinitions` object contains the
structured data for cross-platform use:

| Field                | Type                            | Platform |
| -------------------- | ------------------------------- | -------- |
| `theme.shadows.md`   | `string` (CSS box-shadow)       | Web      |
| `theme.shadowDefinitions.md` | `ShadowLayer[]`         | Any      |

React Native converts structured layers to native shadow styles via
[`shadowToRN()`](/react-native/shadows).

---

## Non-Color Tokens

The following token groups use sensible defaults. Override them per app with
[`createTheme()`](#override-object-form). To change the defaults in a self-hosted fork, edit the
corresponding export in `packages/core/src/theme-preset.ts` and rebuild:

| Export                        | Controls                              |
| ----------------------------- | ------------------------------------- |
| `defaultSpacing`              | 8px-grid spacing scale (xs–4xl)       |
| `defaultTypography`           | Font families, sizes, weights, line heights |
| `defaultShadowDefinitions`    | Structured shadow layers (xs–2xl, inner, hard) |
| `defaultRadius`               | Border radius scale (none–full)       |
| `defaultBorderWidth`          | Border width scale (thin, medium, thick) |
| `defaultTransitions`          | Duration and timing functions         |
| `defaultZIndex`               | Z-index layer stack                   |

---

## Applying only some tokens

`applyThemeToDOM(theme)` writes every token of a full theme inline on the root element. If your app
maps some tokens itself (for example in its own stylesheet), use `applyThemeTokens()` from
`@grundtone/vue`. It writes only the variables you pass and never fills in defaults:

```ts
import { applyThemeTokens } from '@grundtone/vue';

// Sets --color-primary and --radius-md; nothing else is touched.
applyThemeTokens({
  colors: { primary: '#0a7d5a' },
  radius: { md: '6px' },
});

// Optional second argument: a target element instead of <html>.
applyThemeTokens({ mode: 'dark' }, el); // also sets color-scheme
```

`color-scheme` is only written when `mode` is given, and `--shadow-none` is only written by
`applyThemeToDOM`. Without a `document` (SSR) the call does nothing.

## Choosing light or dark with data-theme {#data-theme}

The colour tokens are written with `light-dark()` and follow the system setting by default. To set
the mode yourself, put `data-theme` on `<html>`:

```html
<html data-theme="dark"> <!-- or "light"; remove it to follow the system again -->
```

The attribute only sets `color-scheme`, so every colour token switches at once, also the ones you
defined with `light-dark()`. Native controls and scrollbars follow too. There is no need to repeat
tokens per mode:

```css
:root {
  --color-primary: light-dark(#0059b3, #4dabf7);
}
```

Set it on `<html>`, not on part of a page: in the `@grundtone/vue` stylesheet the tokens are resolved
there for older browsers, so a nested `data-theme` does not change them.

In Nuxt, [`useThemeMode()`](/vue/nuxt#theme-mode) stores the person's choice in a cookie and sets the
attribute for you, on the server too.

`GrundtoneThemeProvider`, the Nuxt `theme` option and `applyThemeToDOM()` write one mode's values
inline on `<html>`, and inline values win over `data-theme`. Use one approach or the other. The Nuxt `theme` option is the exception: it
follows `useThemeMode()`.

## Changing the Default Colors (Self-Hosting)

If you fork or self-host Grundtone, you can change the **system-wide defaults** so every app that
imports `@grundtone/core` gets your brand colors out of the box — without needing `createTheme()`
overrides at the app level.

Edit the two preset objects in `packages/core/src/theme-preset.ts`:

```ts
// packages/core/src/theme-preset.ts

export const defaultColorPreset: ColorPreset = {
  primary: '#your-brand', // ← change these
  primaryLight: '#your-brand-light',
  primaryDark: '#your-brand-dark',
  onPrimary: '#ffffff',
  // ... rest of light-mode tokens
};

export const defaultColorPresetDark: ColorPreset = {
  primary: '#your-brand-dark-mode',
  // ... rest of dark-mode tokens
};
```

After editing, rebuild the packages (`pnpm build`). Every downstream package — design-system, Vue,
Nuxt, React Native — derives its defaults from these objects, so the change propagates
automatically.

> **Tip:** If you only need to override colors in a single app (not system-wide), use
> `createTheme()` at the app level instead. See [Web](/web/colors#theming) or
> [React Native](/react-native/colors#overriding-colors) for per-app setup.

---

## Web vs. React Native

| Platform                       | How tokens work                                                                                                    |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| **Web** (Vue, Nuxt, Plain Web) | Theme is applied as CSS custom properties on `:root`. Use `var(--color-*)`, `var(--shadow-*)`, etc. or rely on utility classes. |
| **React Native**               | No CSS. Tokens come from the theme object via `useGrundtoneTheme()`. Use `theme.colors.primary`, `shadowToRN(theme.shadowDefinitions.md)`, etc. in `style` props. |

---

## Summary

| Package          | Where to configure                    | Docs                                                       |
| ---------------- | ------------------------------------- | ---------------------------------------------------------- |
| **Vue**          | `ThemeProvider` in App.vue            | [Web Colors & Theming](/web/colors#theming)                |
| **Nuxt**         | `nuxt.config.ts` → `grundtone.theme`  | [Web Colors & Theming](/web/colors#nuxt-3)                 |
| **React Native** | `GrundtoneThemeProvider` in App       | [React Native Colors](/react-native/colors)                |
| **Plain Web**    | Your own CSS / SCSS                   | [Web Colors & Theming](/web/colors#plain-web-no-framework) |
