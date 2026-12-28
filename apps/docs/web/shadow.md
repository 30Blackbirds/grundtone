# Shadow

Utility classes for `box-shadow`. All values reference CSS custom properties (`--shadow-*`)
set by the theme, so shadows adapt to your design tokens.

---

## Available Classes

| Class | CSS |
| --- | --- |
| `shadow-xs` | `box-shadow: var(--shadow-xs)` |
| `shadow-sm` | `box-shadow: var(--shadow-sm)` |
| `shadow-md` | `box-shadow: var(--shadow-md)` |
| `shadow-lg` | `box-shadow: var(--shadow-lg)` |
| `shadow-xl` | `box-shadow: var(--shadow-xl)` |
| `shadow-2xl` | `box-shadow: var(--shadow-2xl)` |
| `shadow-inner` | `box-shadow: var(--shadow-inner)` |
| `shadow-hard` | `box-shadow: var(--shadow-hard)` |
| `shadow-none` | `box-shadow: none` |

### Hard shadow

`--shadow-hard` is an offset shadow with no blur (`4px 4px 0 0`), drawn in the `--color-border-strong`
token so it follows light and dark mode. Change its offset or colour per mode with
`createTheme({ light: { shadowDefinitions: { hard: [...] } } })` — see
[Theme Configuration](/guide/theme-configuration#shadows-structured-definitions), which also shows
light and dark drawing it in different colours and opacities.

`--shadow-hard` is built from three tokens, so a theme can change only the colour or the offset:

| Custom property        | Default                      |
| ---------------------- | ---------------------------- |
| `--shadow-hard-x`      | `4px`                        |
| `--shadow-hard-y`      | `4px`                        |
| `--shadow-hard-color`  | `var(--color-border-strong)` |
| `--shadow-hard`        | `var(--shadow-hard-x) var(--shadow-hard-y) 0 0 var(--shadow-hard-color)` |

The defaults give exactly the previous shadow in light and dark. To change only the colour, with a
different value per mode:

```css
:root {
  --shadow-hard-color: light-dark(rgba(28, 32, 36, 0.14), rgba(0, 0, 0, 0.5));
}
```

or in a theme: `createTheme({ light: { shadowHard: { color: 'rgba(28,32,36,0.14)' } }, dark: { shadowHard: { color: 'rgba(0,0,0,0.5)' } } })`
(keys `x`, `y`, `color`, all optional).

The `:root` rule above works when no theme is applied at run time. `applyThemeToDOM()` and
`GrundtoneThemeProvider` write `--shadow-hard-x`, `-y` and `-color` as inline styles on the element they
theme, and inline styles win over a stylesheet rule for the same element. With a theme, set
`shadowHard` in the theme instead.

```html
<div class="shadow-hard border rounded-lg p-md">Hard offset shadow</div>
```

### Shadow Scale

<CodePreview name="sh-scale" />

### Inner & None

<CodePreview name="sh-special" />

### Combined with Rounded & Transitions

<CodePreview name="sh-combined" />

---

## Responsive Variants

All shadow classes support breakpoint prefixes: `sm:`, `md:`, `lg:`, `xl:`, `2xl:`.

```html
<!-- No shadow on mobile, medium shadow from md up -->
<div class="md:shadow-md md:rounded-lg">Responsive card</div>

<!-- Subtle shadow on mobile, larger on desktop -->
<div class="shadow-sm lg:shadow-xl">Elevating card</div>
```

---

## SCSS

```scss
@use '@grundtone/design-system/scss/lib' as gt;

.card {
  box-shadow: gt.shadow('md');
  border-radius: gt.radius('lg');
}
```
