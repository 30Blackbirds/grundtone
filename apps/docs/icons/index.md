# Icons

Grundtone ships icons as a separate opt-in package `@grundtone/icons`. The icon components in each framework are **generic** — they accept any icon library that follows the `IconDefinition` contract, not just `@grundtone/icons`.

## Install

::: code-group
```bash [npm]
npm install @grundtone/icons
```
```bash [pnpm]
pnpm add @grundtone/icons
```
:::

## Icon Gallery

Click an icon to copy its name. Switch between the two sets above the grid.

<IconGallery />

## Two sets: line and pixel

The package has every icon in two looks, under the same names:

| Export | Look | Grid |
| --- | --- | --- |
| `iconRegistry` | Thin rounded lines. The default. | 24 by 24 |
| `pixelIconRegistry` | Pixels, like the icons of early desktop computers | 16 by 16 |

Provide the set you want once, and every `<GTIcon name="…">` follows. No other code changes:

::: code-group
```ts [Vue / Nuxt]
import { pixelIconRegistry } from '@grundtone/icons';
import { GT_ICON_REGISTRY_KEY } from '@grundtone/vue';

app.provide(GT_ICON_REGISTRY_KEY, pixelIconRegistry);
```
```tsx [React Native]
import { pixelIconRegistry } from '@grundtone/icons';
import { IconRegistryProvider } from '@grundtone/react-native';

<IconRegistryProvider registry={pixelIconRegistry}>
  <App />
</IconRegistryProvider>
```
:::

- Import only the set you use, and a bundler leaves the other one out.
- Pixel icons are sharpest where the size is a whole number of screen pixels per grid pixel: `sm`
  (16px) and `xl` (32px) on every screen, and also `lg` (24px) and `2xl` (40px) on a 2x screen. At
  `xs` and `md` some lines come out thicker than others.
- Marks a component draws itself, such as the chevron in a select or the grip in a sortable list, do
  not come from the registry and look the same with both sets.

To let people switch while the app runs, see [Switching sets at runtime](/icons/vue#switching-sets-at-runtime).

## IconDefinition Contract

Any icon library compatible with Grundtone must provide objects matching this interface:

```ts
interface IconDefinition {
  /** SVG inner content (paths, circles, etc.) */
  body: string;
  /** SVG viewBox attribute */
  viewBox: string;
  /** Optional category for grouping */
  category?: string;
}
```

The `@grundtone/icons` package exports typed registries of these definitions. You can also build your own registry or pass icon definitions directly.

## Size Presets

All icon components share these size presets:

| Size | Dimension |
| --- | --- |
| `xs` | 12px (0.75rem) |
| `sm` | 16px (1rem) |
| `md` | 20px (1.25rem) |
| `lg` | 24px (1.5rem) — default |
| `xl` | 32px (2rem) |
| `2xl` | 40px (2.5rem) |

## Color Inheritance

Icons use `currentColor`, so they inherit the parent's text color. Each icon component also accepts a `color` prop for explicit overrides.

## Next Steps

- [Custom Icons](/icons/custom-icons) — add your own SVGs
- [Vue Component](/icons/vue) — `<GTIcon>` usage in Vue / Nuxt
- [React Native Component](/icons/react-native) — `<GTIcon>` usage in React Native
- [CSS Utilities](/icons/css) — plain HTML/CSS icon classes
