# Colors

Grundtone uses **42 semantic color tokens** defined in `@grundtone/core`. Every token maps to a CSS
custom property (`--color-{kebab-case}`). Core is the single source of truth — design-system and
Vue/Nuxt derive their values from it.

## Naming Convention

Tokens use **shade-based** naming (`primaryLight`, `primaryDark`) instead of state-based
(`primaryHover`, `primaryActive`). Components decide which shade to use for hover, active, tint,
etc. This is more flexible and consistent across the system.

---

## Brand

<ColorTokens category="brand" mode="light" showCssVar />

---

## Status

<ColorTokens category="status" mode="light" showCssVar />

---

## Surface

<ColorTokens category="surface" mode="light" showCssVar />

### Background Utilities

Shorthand classes for applying surface/background tokens:

| Class              | CSS Variable                    |
| ------------------ | ------------------------------- |
| `.bg-normal`       | `var(--color-background)`       |
| `.bg-alt`          | `var(--color-background-alt)`   |
| `.bg-surface`      | `var(--color-surface)`          |
| `.bg-surface-alt`  | `var(--color-surface-alt)`      |
| `.bg-surface-raised` | `var(--color-surface-raised)` |
| `.bg-overlay`      | `var(--color-surface-overlay)`  |
| `.bg-modal`        | `var(--color-modal-backdrop)`   |

```html
<!-- Modal backdrop -->
<div class="fixed inset-0 z-modal-backdrop bg-modal">
  <div class="z-modal">...</div>
</div>
```

`--color-modal-backdrop` (theme key `modalBackdrop`) is the scrim colour for every overlay: GTModal
and GTDrawer draw their backdrop with it, and `.bg-backdrop` / `.bg-modal` apply it to your own
overlays. Set it per mode like any other colour.

### Desk and window title bar

Three tokens serve windowed, desktop-like app shells:

| Token (theme key)           | CSS custom property        | Light     | Dark      |
| --------------------------- | -------------------------- | --------- | --------- |
| `desk`                      | `--color-desk`             | `#e9ecef` | `#161616` |
| `deskDot`                   | `--color-desk-dot`         | `#ced4da` | `#2c2c2c` |
| `titlebarStripe`            | `--color-titlebar-stripe`  | `#dee2e6` | `#3a3a3a` |

`.desk` paints the dot pattern (`--color-desk` with `--color-desk-dot` dots). In SCSS,
`@include desk;` (or `desk('lg')` for wider default spacing) does the same.

`.window-striped` switches the title bar of every window inside it, such as a window
[card](/vue/card) or [modal](/vue/modal#window-variant), to horizontal stripes in
`--color-titlebar-stripe`. Without it the title bar looks as before. In SCSS,
`@include window-titlebar($striped: true);` stripes one title bar.

```html
<main class="desk min-h-screen">
  <div class="window-striped">
    <GTCard variant="window" title="Settings">...</GTCard>
  </div>
</main>
```

#### Pattern and size tokens

These tokens are not emitted on `:root`; each one has a default where it is used. Set them on the
element itself or on any ancestor.

| Token                      | Default                    | Controls                                        |
| -------------------------- | -------------------------- | ----------------------------------------------- |
| `--desk-dot-gap`           | `var(--space-md)`          | Distance between the dots of `.desk`            |
| `--desk-dot-size`          | `var(--border-width-thin)` | Radius of each dot                              |
| `--titlebar-stripe-width`  | `var(--border-width-thin)` | Height of one stripe line                       |
| `--titlebar-gap-width`     | `var(--border-width-thin)` | Height of the plain surface between two stripes |
| `--titlebar-stripe-offset` | `0px`                      | Plain surface above the first stripe            |
| `--titlebar-height`        | `2.5rem`                   | Minimum height of a window title bar            |
| `--titlebar-close-size`    | `0.75rem`                  | Side of the box when the close button is a box  |

Two lines of surface, then one line of stripe:

```css
:root {
  --titlebar-gap-width: 2px;
  --titlebar-stripe-offset: 2px;
}
```

Set the stripe tokens on the `.window-striped` element or above it: the pattern is computed there
and inherited by the title bars. Give `--titlebar-stripe-offset` a unit, also for zero.

The title sits on a plain `--color-surface-alt` background so it stays readable on the stripes.
Change it with `--window-title-background` and `--window-title-padding` on the window. For a
completely different pattern, set `--window-titlebar-pattern` to any CSS image.

---

## Text

<ColorTokens category="text" mode="light" showCssVar />

### Which text colour to use

WCAG AA asks for 4.5:1 for normal text. With the default theme:

| Token                    | Use it for                                                                              | Light, lowest to highest | Dark, lowest to highest |
| ------------------------ | --------------------------------------------------------------------------------------- | ------------------------ | ----------------------- |
| `--color-text`           | Body text, and any text on `surface`, `surface-alt` or a tinted background               | 13.64–15.43:1            | 14.35–18.73:1           |
| `--color-text-secondary` | Supporting text on any of the surfaces below; not on tinted backgrounds                 | 5.08–5.75:1              | 6.62–8.64:1             |
| `--color-text-tertiary`  | Decoration only: separators and icons that repeat what the text says                     | 1.83–2.07:1              | 3.63–4.74:1             |

The ranges cover `background`, `background-alt`, `surface`, `surface-alt` and `surface-raised`.
`--color-text-placeholder` (4.71:1 or more) and `--color-error` (4.79:1 or more) also pass on all of
them.

Placeholders use `--color-text-placeholder` at full strength. Do not use `--color-text-tertiary` for
text that a reader needs, such as labels, captions, table headers and placeholders.

On a tinted background, use `--color-text`, or `--color-error-dark` for red text.

---

## Border

<ColorTokens category="border" mode="light" showCssVar />

WCAG asks for 3:1 for the edge of a control, such as an input or a checkbox. `--color-border-medium`
is the control border: 3.09:1 or more in light mode and 3.21:1 or more in dark mode on every
surface. `--color-border-light` is for dividers that only decorate.

---

## Focus & Neutral

<ColorTokens category="focus" mode="light" showCssVar />

`--color-focus-ring` is the ring around a focused element. It is 3.36:1 or more in light mode and
3.59:1 or more in dark mode on every surface. If your theme sets `focusRing`, `borderMedium` or
`textSecondary`, check your own values: they replace these.

---

## Light vs Dark Comparison

Side-by-side comparison of all tokens across modes.

### Brand

<ColorTokens category="brand" mode="compare" />

### Status

<ColorTokens category="status" mode="compare" />

### Surface

<ColorTokens category="surface" mode="compare" />

### Text

<ColorTokens category="text" mode="compare" />

### Border

<ColorTokens category="border" mode="compare" />

---

## Usage

### CSS

```css
.card {
  background: var(--color-surface);
  border: 1px solid var(--color-border-light);
  color: var(--color-text);
}

.card:hover {
  background: var(--color-surface-alt);
  border-color: var(--color-border-strong);
}
```

### SCSS — Override Colors

Override any semantic token at build time via `@use ... with ()`:

```scss
@use '@grundtone/design-system/scss' with (
  $color-overrides-light: (
    'primary': #e91e63,
    'primary-light': #f06292,
    'primary-dark': #c2185b,
  ),
  $color-overrides-dark: (
    'primary': #f48fb1,
  )
);
```

Or import colors standalone:

```scss
@use '@grundtone/design-system/scss/colors' with (
  $overrides-light: (
    'primary': #e91e63,
  ),
  $overrides-dark: (
    'primary': #f48fb1,
  )
);
```

### SCSS — Raw Palette

For compile-time access to raw palette colors (not CSS custom properties), import the palette
module. This is useful for generating static styles, calculating contrast, or building component
variants.

```scss
@use '@grundtone/design-system/scss/color-palette' as palette;
```

#### `palette.color($family, $shade)`

Get a specific shade from a color family.

```scss
border-color: palette.color('blue', 300);   // #93c5fd
background: palette.color('gray', 50);      // #fafafa
color: palette.color('red', 700);           // #b91c1c
```

Available families: `gray`, `blue`, `green`, `red`, `yellow`, `indigo`.
Available shades: `50`, `100`, `200`, `300`, `400`, `500`, `600`, `700`, `800`, `900`.

#### `palette.lighter($family, $shade, $steps)`

Move up (lighter) in the shade scale by N steps. Clamps at `50`.

```scss
$base: palette.color('blue', 500);      // #3b82f6
$light: palette.lighter('blue', 500);   // #60a5fa (one step = 400)
$lighter: palette.lighter('blue', 500, 3); // #bfdbfe (three steps = 200)
```

#### `palette.darker($family, $shade, $steps)`

Move down (darker) in the shade scale by N steps. Clamps at `900`.

```scss
$base: palette.color('blue', 500);      // #3b82f6
$dark: palette.darker('blue', 500);     // #2563eb (one step = 600)
$darker: palette.darker('blue', 500, 3); // #1e40af (three steps = 800)
```

#### `palette.alpha($family, $shade, $alpha)`

Create a semi-transparent variant of a palette color.

```scss
background: palette.alpha('blue', 500, 0.1);  // rgba(59, 130, 246, 0.1)
box-shadow: 0 4px 12px palette.alpha('gray', 900, 0.15);
border-color: palette.alpha('red', 500, 0.3);
```

::: tip When to use palette vs CSS custom properties
Use **CSS custom properties** (`var(--color-primary)`) for all runtime styles — they respect
theming and dark mode. Use **palette functions** only when you need a static color value at compile
time, such as SCSS calculations, contrast checks, or generating component variants that don't
change with theme.
:::

### React Native

```tsx
import { useGrundtoneTheme } from '@grundtone/react-native';

function Card() {
  const { theme } = useGrundtoneTheme();
  return (
    <View
      style={{
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.borderLight,
      }}
    >
      <Text style={{ color: theme.colors.text }}>Content</Text>
    </View>
  );
}
```

---

## Migration from Old Names

If you are upgrading from a previous version, rename these tokens:

| Old Name          | New Name         |
| ----------------- | ---------------- |
| `primaryHover`    | `primaryLight`   |
| `primaryActive`   | `primaryDark`    |
| `secondaryHover`  | `secondaryLight` |
| `secondaryActive` | `secondaryDark`  |
| `successBg`       | `successLight`   |
| `warningBg`       | `warningLight`   |
| `errorBg`         | `errorLight`     |
| `infoBg`          | `infoLight`      |
| `surfaceHover`    | `surfaceAlt`     |
| `border`          | `borderLight`    |
| `borderHover`     | `borderStrong`   |

CSS variable equivalents:

| Old CSS Variable           | New CSS Variable          |
| -------------------------- | ------------------------- |
| `--color-primary-hover`    | `--color-primary-light`   |
| `--color-primary-active`   | `--color-primary-dark`    |
| `--color-secondary-hover`  | `--color-secondary-light` |
| `--color-secondary-active` | `--color-secondary-dark`  |
| `--color-success-bg`       | `--color-success-light`   |
| `--color-warning-bg`       | `--color-warning-light`   |
| `--color-error-bg`         | `--color-error-light`     |
| `--color-info-bg`          | `--color-info-light`      |
| `--color-surface-hover`    | `--color-surface-alt`     |
| `--color-border`           | `--color-border-light`    |
| `--color-border-hover`     | `--color-border-strong`   |

---

## Theming

See [Theme Configuration](/guide/theme-configuration) for the concept overview and `createTheme()`
API. This section covers web-specific setup for each package.

### CSS Variables (Web)

On web, the theme is applied as CSS custom properties on `:root`:

```css
--color-primary
--color-primary-light
--color-primary-dark
--color-background
--color-text
/* etc. — 38 tokens total */
```

Use them in your styles:

```css
.button {
  background-color: var(--color-primary);
  color: var(--color-on-primary);
}
```

---

### Vue 3

**Where:** `ThemeProvider` in `App.vue`

**How:** Pass `createTheme()` to the `theme` prop. Override only what you need: colors, and also
radius, typography, spacing and the [other token groups](/guide/theme-configuration#override-object-form).
The rest uses defaults.

```vue
<template>
  <GrundtoneThemeProvider :theme="myTheme" mode="auto">
    <RouterView />
  </GrundtoneThemeProvider>
</template>

<script setup lang="ts">
  import { GrundtoneThemeProvider } from '@grundtone/vue';
  import { createTheme } from '@grundtone/core';

  const myTheme = createTheme({
    light: {
      primary: '#0059b3',
      primaryLight: '#3381cc',
      primaryDark: '#003a7a',
      onPrimary: '#ffffff',
    },
    dark: {
      primary: '#4dabf7',
      primaryLight: '#74c0fc',
      primaryDark: '#339af0',
      onPrimary: '#121212',
    },
  });
</script>
```

**Alternative: a single set of overrides.** It applies to both modes, except `colors`, which apply to
light mode only. Use `light` and `dark` to change the colors of both:

```vue
<template>
  <GrundtoneThemeProvider :theme="myTheme" mode="auto">
    <App />
  </GrundtoneThemeProvider>
</template>

<script setup lang="ts">
  import { GrundtoneThemeProvider } from '@grundtone/vue';

  const myTheme = {
    colors: {
      primary: '#e91e63',
      primaryLight: '#f06292',
      primaryDark: '#c2185b',
    },
    radius: { md: '0', lg: '0' },
  };
</script>
```

Use `ThemeToggle` from `@grundtone/vue` or `useTheme().toggleMode()` to let users switch themes.

---

### Nuxt 3

**Where:** `nuxt.config.ts`

**How:** Add `theme` to the `grundtone` module config. Use `createTheme()` for separate light and
dark themes.

```ts
// nuxt.config.ts
import { createTheme } from '@grundtone/core';

export default defineNuxtConfig({
  modules: ['@grundtone/nuxt'],
  grundtone: {
    theme: createTheme({
      light: {
        primary: '#0059b3',
        primaryLight: '#3381cc',
        primaryDark: '#003a7a',
        onPrimary: '#ffffff',
      },
      dark: {
        primary: '#4dabf7',
        primaryLight: '#74c0fc',
        primaryDark: '#339af0',
        onPrimary: '#121212',
      },
    }),
  },
});
```

The Nuxt plugin applies the correct theme based on system preference (`prefers-color-scheme`) and
reacts to changes. To let people choose, use [`useThemeMode()`](/vue/nuxt#theme-mode).

---

### Plain Web (no framework)

**Where:** Your own CSS or build step

**How:** `@grundtone/design-system` ships static `:root` variables. Override them in your stylesheet
after importing the design-system CSS.

```html
<link rel="stylesheet" href="node_modules/@grundtone/design-system/dist/index.css" />
<style>
  :root {
    --color-primary: #e91e63;
    --color-primary-light: #f06292;
    --color-primary-dark: #c2185b;
    --color-on-primary: #ffffff;
    /* Override more as needed */
  }
</style>
```

With a bundler (Vite, webpack), import and override in your main CSS/SCSS:

```css
@import '@grundtone/design-system/dist/index.css';

:root {
  --color-primary: #e91e63;
  --color-primary-light: #ec407a;
}
```

The colour tokens use `light-dark()`, so they follow the system setting by default. To choose the
mode yourself, set `data-theme` on `<html>`; every colour token follows, with no overrides:

```html
<html data-theme="dark">
```

See [Choosing light or dark with data-theme](/guide/theme-configuration#data-theme). Give your own
overrides both values with `light-dark()` too:

```css
:root {
  --color-primary: light-dark(#e91e63, #f48fb1);
}
```

---

## Custom Colors (SCSS)

Colors use the same `@use ... with ()` override pattern as breakpoints. Default values live in
`_color-defaults.scss` (derived from `@grundtone/core`). Override only what you need — the rest
keeps its defaults via `map.merge`.

Override via the main entry point:

```scss
@use '@grundtone/design-system/scss' with (
  $color-overrides-light: (
    'primary': #e91e63,
    'primary-light': #f06292,
    'primary-dark': #c2185b,
  ),
  $color-overrides-dark: (
    'primary': #f48fb1,
    'primary-light': #f8bbd0,
    'primary-dark': #ec407a,
  )
);
```

Or import colors standalone (e.g. if you only need color tokens, not the full design system):

```scss
@use '@grundtone/design-system/scss/colors' with (
  $overrides-light: (
    'primary': #e91e63,
    'primary-light': #f06292,
    'primary-dark': #c2185b,
  ),
  $overrides-dark: (
    'primary': #f48fb1,
  )
);
```

Token keys use **kebab-case** matching the CSS variable names (e.g. `'primary-light'` for
`--color-primary-light`). See the [token tables above](#brand) for all available tokens.

> Colors and breakpoints can be overridden together in a single `@use` statement.

---

## Custom Breakpoints

Breakpoints are compiled into `@media` queries at build time via SCSS. The default values live in a
**single source of truth** (`_breakpoints-defaults.scss`). Every file — grid utilities, container
max-widths, CSS custom properties, and `@property` declarations — derives its values from this one
map.

Override `$grid-breakpoints` **before** importing design-system:

```scss
@use '@grundtone/design-system/scss' with (
  $grid-breakpoints: (
    xs: 0,
    sm: 576px,
    md: 768px,
    lg: 992px,
    xl: 1200px,
    2xl: 1400px,
  )
);
```

Or when importing just breakpoints:

```scss
@use '@grundtone/design-system/scss/breakpoints' as bp with (
  $grid-breakpoints: (
    xs: 0,
    sm: 576px,
    md: 768px,
    lg: 992px,
    xl: 1200px,
    2xl: 1400px,
  )
);
```

**Defaults:** sm 640px, md 768px, lg 1024px, xl 1280px, 2xl 1536px.

> The CSS custom properties `--breakpoint-sm` etc. are exported to `:root` for informational use
> (e.g. in JavaScript) but do not affect the compiled media queries. When you override
> `$grid-breakpoints`, the `:root` CSS vars update automatically.

See [Breakpoints](/web/breakpoints) for media query mixins and utility class prefixes.
