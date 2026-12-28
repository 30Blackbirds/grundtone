# Theme and config

`@grundtone/core` holds the definitions every other package builds on: the theme and its defaults,
the component prefix, branding and a few shared sizes. It has no runtime dependencies and ships types
for all of it.

```ts
import { createTheme, defineGrundtoneConfig, createBranding } from '@grundtone/core';
```

This page lists everything the package exports and links to the guide that covers each topic in
depth. Mode helpers (`resolveThemeMode` and friends) live in `@grundtone/utils`; see
[Theme mode](/core/theme-mode).

## Create a theme

### `createTheme(overrides)`

Builds a light and a dark theme from your overrides. Each mode takes either a bare colour preset or an
override object with any of `colors`, `typography`, `radius`, `spacing`, `transitions`, `borderWidth`,
`shadowDefinitions`, `shadowHard` and `zIndex`. Everything you leave out uses the defaults. It returns
`{ light, dark }`, two complete `Theme` objects.

```ts
const { light, dark } = createTheme({
  light: { primary: '#0a7d5a' },
  dark: {
    colors: { primary: '#4dabf7' },
    radius: { lg: '0' },
    shadowHard: { color: '#000000' },
  },
});

light.mode; // 'light'
light.colors.primary; // '#0a7d5a'
light.colors.onPrimary; // '#ffffff'  (the default)
light.radius.lg; // '0.5rem'
dark.radius.lg; // '0'
dark.shadowHard; // { x: '4px', y: '4px', color: '#000000' }
light.shadows.hard; // 'var(--shadow-hard-x) var(--shadow-hard-y) 0 0 var(--shadow-hard-color)'
```

An object with any of the override keys is read as the override form, and colour keys at its top
level are then ignored: `{ light: { primary, radius } }` drops `primary`. Write
`{ light: { colors: { primary }, radius } }`. The full rules and the merge table are in
[Theme Configuration](/guide/theme-configuration#createtheme).

Both modes are built from the defaults, not from each other. The theme is a plain object; apply it
with `GrundtoneThemeProvider`, the Nuxt `theme` option or `applyThemeToDOM()` from `@grundtone/vue`
([Applying only some tokens](/guide/theme-configuration#applying-only-some-tokens)). To choose light
or dark with an attribute, see [data-theme](/guide/theme-configuration#data-theme).

### `defaultTheme`

The light theme with every default, as `createTheme({}).light` would give. Use it as a reference for
the shape, not as your product's theme: review the colours first.

```ts
defaultTheme.mode; // 'light'
Object.keys(defaultTheme);
// ['mode', 'colors', 'spacing', 'typography', 'shadows', 'shadowDefinitions',
//  'shadowHard', 'radius', 'borderWidth', 'transitions', 'zIndex']
```

## Presets

The defaults `createTheme` merges into. Each is exported, so you can read a default or build on it.

| Export                      | Holds                                                                  |
| --------------------------- | ---------------------------------------------------------------------- |
| `defaultColorPreset`        | Semantic colours, light mode (`primary` is `'#0059b3'`)                |
| `defaultColorPresetDark`    | Semantic colours, dark mode (`primary` is `'#4dabf7'`)                 |
| `defaultSpacing`            | `xs` `0.25rem` up to `4xl` `6rem`                                      |
| `defaultTypography`         | `fontFamily`, `fontSize`, `fontWeight` and `lineHeight` scales         |
| `defaultRadius`             | `none` to `full`, e.g. `lg` is `0.5rem`                                |
| `defaultBorderWidth`        | `thin` `1px`, `medium` `2px`, `thick` `4px`                            |
| `defaultTransitions`        | `duration` (`fast` 150ms, `base` 300ms, `slow` 500ms) and `timing`     |
| `defaultZIndex`             | `dropdown` 1000 up to `toast` 1080                                     |
| `defaultShadowDefinitions`  | Structured shadow layers: `xs` to `2xl`, `inner`, `hard`               |
| `defaultShadows`            | The same shadows as CSS strings, plus `none`                           |
| `defaultShadowHard`         | Parts of the hard shadow: `{ x: '4px', y: '4px', color: 'var(--color-border-strong)' }` |

### `SEMANTIC_COLOR_KEYS`

The names of all 42 semantic colours, in the order they are defined. Each key maps to the CSS
variable `--color-{kebab-case-key}`. [Colors](/web/colors) shows every one with its value.

```ts
SEMANTIC_COLOR_KEYS.length; // 42
SEMANTIC_COLOR_KEYS.slice(0, 4); // ['primary', 'primaryLight', 'primaryDark', 'onPrimary']
```

## Shadow helpers

Shadows are described as structured layers (`ShadowLayer`) so web and React Native can both use them.
These helpers turn layers into CSS.

| Function                     | Does                                                                   |
| ---------------------------- | ---------------------------------------------------------------------- |
| `shadowLayersToCSS(layers)`  | Converts layers to a CSS `box-shadow` value                            |
| `hexToRgb(hex)`              | Parses `#RGB` or `#RRGGBB` to `{ r, g, b }`                            |
| `isDefaultHardShadow(layers)`| `true` when `layers` is the unchanged default `hard` shadow            |
| `HARD_SHADOW_CSS`            | The CSS of the hard shadow built from its three variables              |

```ts
shadowLayersToCSS([{ x: 0, y: 4, blur: 8, spread: 0, color: '#000000', opacity: 0.15 }]);
// '0 4px 8px 0 rgba(0, 0, 0, 0.15)'

// A layer with colorToken follows the theme instead of a fixed colour:
shadowLayersToCSS([
  { x: 4, y: 4, blur: 0, spread: 0, color: '#000', opacity: 1, colorToken: 'borderStrong' },
]);
// '4px 4px 0 0 var(--color-border-strong)'

shadowLayersToCSS([
  { x: 0, y: 1, blur: 2, spread: 0, color: '#000', opacity: 0.5, inset: true, colorToken: 'text' },
]);
// 'inset 0 1px 2px 0 color-mix(in srgb, var(--color-text) 50%, transparent)'

hexToRgb('#0059b3'); // { r: 0, g: 89, b: 179 }
hexToRgb('#fa0'); // { r: 255, g: 170, b: 0 }

isDefaultHardShadow(defaultShadowDefinitions.hard); // true
isDefaultHardShadow(undefined); // false

HARD_SHADOW_CSS; // 'var(--shadow-hard-x) var(--shadow-hard-y) 0 0 var(--shadow-hard-color)'
```

More on shadows and the hard shadow: [Theme Configuration](/guide/theme-configuration#shadows-structured-definitions)
and [Shadow](/web/shadow).

## Config and class prefix

Three functions read and set the project-wide config. Call `defineGrundtoneConfig` once at start-up,
before any component renders.

| Function                          | Returns                                                             |
| --------------------------------- | ------------------------------------------------------------------- |
| `defineGrundtoneConfig(config)`   | Sets the config and returns it                                      |
| `getGrundtoneConfig()`            | The current `GrundtoneConfig`                                       |
| `getClassPrefix()`                | The prefix in lower case, as components write it in class names      |
| `getIconColor()`                  | The default icon colour                                             |

`GrundtoneConfig` has two fields:

| Field       | Type     | Default          | Meaning                                                              |
| ----------- | -------- | ---------------- | -------------------------------------------------------------------- |
| `prefix`    | `string` | `'GT'`           | Start of the class names components write. Leave it: the CSS has `gt-` |
| `iconColor` | `string` | `'currentColor'` | Default icon colour, any CSS colour value                            |

```ts
getGrundtoneConfig(); // { prefix: 'GT', iconColor: 'currentColor' }
getClassPrefix(); // 'gt'
getIconColor(); // 'currentColor'

defineGrundtoneConfig({ prefix: 'Acme' }); // { prefix: 'Acme', iconColor: 'currentColor' }
getClassPrefix(); // 'acme'
```

Each call starts from the defaults and then applies what you pass; it does not add to the earlier
call. After a second call `defineGrundtoneConfig({ iconColor: 'var(--color-primary)' })` the prefix is
back to `'GT'`. Put both fields in one call.

The built CSS only has `gt-` classes, so another prefix leaves components without styles. To rename the
components instead, see [Component Prefix](/guide/prefix).

## Branding

Branding is the name, tagline and logo files of a product, kept in one place for web and React Native.

| Export                  | Is                                                                                |
| ----------------------- | --------------------------------------------------------------------------------- |
| `defaultBranding`       | The Grundtone identity: name, tagline and 14 logo paths                           |
| `createBranding(overrides?)` | Returns a branding; only the fields you pass are replaced, logos merge per variant |
| `LOGO_VARIANT_SIZES`    | `{ width, height }` for each logo variant (SVG sizes are the viewBox)            |

```ts
const branding = createBranding({
  name: 'Neon Sølv',
  logos: { primary: '/neon.png' },
});

branding.name; // 'Neon Sølv'
branding.tagline; // 'A cross-platform design system — a part of 30blackbirds'  (the default)
branding.logos.primary; // '/neon.png'
branding.logos.favicon32; // '@grundtone/core/assets/logo-32x32.png'  (the default)

LOGO_VARIANT_SIZES.wordmarkSvg; // { width: 1256.45, height: 268.2 }
```

Set the tagline too if the default would be wrong for your product. The variants and how to
regenerate them are in [Branding Configuration](/guide/branding-configuration); the rendered logos are
on [Branding](/web/branding).

## Toggle sizes

`TOGGLE_SIZES` is the single source for the track and thumb size, in pixels, of a toggle switch on
every platform. `ToggleSize` is `'sm' | 'md' | 'lg'`.

```ts
TOGGLE_SIZES.md; // { width: 44, height: 24, thumb: 20 }
```

## Theme provider contract

For anyone writing their own theme provider, `@grundtone/core` defines what components expect to
`inject`:

| Export                 | Is                                                                                  |
| ---------------------- | ----------------------------------------------------------------------------------- |
| `THEME_INJECTION_KEY`  | The Vue injection key, `Symbol('grundtone-theme')`, for a `ThemeProviderContext`    |

A `ThemeProviderContext` holds the refs `theme`, `mode`, `isDark` and `isLight`, and the functions
`setMode`, `toggleMode` and `applyTheme`. In an app, read it with [`useTheme`](/vue/use-theme)
instead of injecting the key yourself.

## Types

| Type                                                      | Describes                                                       |
| --------------------------------------------------------- | --------------------------------------------------------------- |
| `Theme`                                                   | A complete theme: mode and every token group                    |
| `ThemeConfig`                                             | Theme input to a provider: one partial theme, or `{ light?, dark? }` |
| `ThemeProviderProps`                                      | Props of the theme provider: `mode`, `theme`, `enableTransitions`, `persistMode`, `storageKey` |
| `ThemeProviderContext`                                    | What `useTheme` returns, see above                              |
| `ThemeMode`                                               | `'light' \| 'dark' \| 'auto'`                                   |
| `ThemeColors`                                             | The 42 semantic colours                                         |
| `ThemeSpacing`, `ThemeTypography`, `ThemeRadius`, `ThemeBorderWidth`, `ThemeTransitions`, `ThemeZIndex` | One token group each |
| `ThemeShadows`, `ThemeShadowHard`, `ShadowLayer`          | CSS shadow strings, hard shadow parts, and structured layers    |
| `ColorPreset`                                             | A full set of colours (`Theme['colors']`)                       |
| `CreateThemeOverrides`                                    | The override object `createTheme` takes per mode                |
| `GrundtoneConfig`                                         | `{ prefix, iconColor }`                                         |
| `BrandingConfig`, `LogoVariants`                          | Name, tagline and logos; the 14 logo variants                   |
| `ComponentProps`                                          | `{ class?, style? }`, the props every component accepts         |
| `Size`, `Variant`, `ToggleSize`                           | `'sm' \| 'md' \| 'lg'`, `'primary' \| 'secondary' \| 'tertiary'`, and toggle sizes |
| `IconDefinition`, `IconRegistry`                          | SVG icon data and a name-to-icon map, see [Icons](/icons/)      |

Package layout and dependencies are described in [Package Architecture](/core/package-architecture).
