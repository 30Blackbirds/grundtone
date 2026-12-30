# Button

Interactive button component with five visual variants, three sizes, and loading/disabled states. All styling is driven by `@grundtone/design-system` tokens.

## Demo

<ButtonDemo />

## Installation

```bash
npm install @grundtone/vue @grundtone/design-system
```

## Usage

```vue
<script setup>
import { GTButton } from '@grundtone/vue';
</script>

<template>
  <GTButton variant="primary" size="md">Submit</GTButton>
</template>
```

## Variants

Five visual styles, each built from design-system semantic color tokens.

### Primary

The default call-to-action. Uses `color('primary')` background with `color('on-primary')` text.

```vue
<GTButton variant="primary">Primary</GTButton>
```

### Secondary

For secondary actions. Uses `color('secondary')` background.

```vue
<GTButton variant="secondary">Secondary</GTButton>
```

### Outlined

Transparent background with a `color('border-medium')` border. Fills on hover with `color('primary')`.

```vue
<GTButton variant="outlined">Outlined</GTButton>
```

### Negative

Destructive actions. Uses `color('error')` background.

```vue
<GTButton variant="negative">Delete</GTButton>
```

### Unstyled

Inherits parent styles. Useful as a base for custom buttons.

```vue
<GTButton variant="unstyled">Custom</GTButton>
```

### Link

Looks like a text link but stays a real `<button>`, or an `<a>` through `as`. It has no padding
box, takes the font of the text around it, and keeps the visible focus ring. Use it for an action
inside running text; use `as="a"` with `href` when it navigates. It works with `block` too.

```vue
<p>
  Did not get the code?
  <GTButton variant="link" type="button" @click="resend">Send it again</GTButton>
</p>
<GTButton variant="link" as="a" href="/help">Help</GTButton>
```

`size` has no effect on the link variant; it follows the surrounding text.

## Sizes

Three size presets using `space()` and `font-size()` tokens from the design system.

| Size | Font size | Padding |
| ---- | --------- | ------- |
| `sm` | `font-size('sm')` | `space('xs') space('sm')` |
| `md` | `font-size('base')` | `space('sm') space('md')` |
| `lg` | `font-size('lg')` | `space('sm') space('lg')` |

```vue
<GTButton size="sm">Small</GTButton>
<GTButton size="md">Medium</GTButton>
<GTButton size="lg">Large</GTButton>
```

## States

### Disabled

Reduces opacity to 0.5 and sets `cursor: not-allowed`. Sets `aria-disabled` for accessibility.

```vue
<GTButton disabled>Disabled</GTButton>
```

### Loading

Shows a CSS spinner and hides the label. Sets `aria-busy="true"` for screen readers.

```vue
<GTButton loading>Saving...</GTButton>
```

### Block (full width)

Expands to fill the parent container width.

```vue
<GTButton block>Full width</GTButton>
```

### Raised

Stands up from the surface with a thin outline and a thicker bottom edge. While pressed, the edge
disappears and the button moves down by the same amount.

```vue
<GTButton raised>Save</GTButton>
<GTButton raised variant="negative">Delete</GTButton>
```

To raise every button in an area, also those inside other components, put `.buttons-raised` on an
ancestor. Dialogs render in `<body>`, so use `<html>` or `<body>` to reach them.

```html
<body class="buttons-raised">
```

- Outline and edge use `color('border-strong')`; for `negative` they use `color('error')`.
- `outlined` and `negative` sit on `color('surface')`, and on `color('surface-alt')` when hovered.
  `primary` and `secondary` keep their fill. `link` and `unstyled` are never raised.
- `--button-raise` (default `2px`, with a unit) sets the height of the edge. The edge is a shadow, so
  it takes no room in the layout.
- A disabled or loading button does not move.

## Polymorphic rendering

Render as any HTML element or component using the `as` prop. Useful for links that look like
buttons. A component, such as a router link, needs no cast:

```vue
<script setup lang="ts">
  import { RouterLink } from 'vue-router';
</script>

<template>
  <GTButton as="a" href="/next-step">Continue</GTButton>
  <GTButton :as="RouterLink" to="/settings">Settings</GTButton>
</template>
```

Only a native `<button>` gets the `disabled` attribute. Anything else never renders `disabled`;
when `disabled` is set it renders `aria-disabled="true"`, drops `href` and `to`, takes
`tabindex="-1"`, and blocks click, Enter and Space. A disabled component renders as a plain `<a>`
without a destination, because most link components require `to`.

## Design System Tokens Used

The Button component uses these `@grundtone/design-system` SCSS tokens:

| Category | Tokens |
| --- | --- |
| **Colors** | `color('primary')`, `color('primary-dark')`, `color('on-primary')`, `color('secondary')`, `color('secondary-dark')`, `color('error')`, `color('error-dark')`, `color('border-medium')`, `color('text')` |
| **Spacing** | `space('xs')`, `space('sm')`, `space('md')`, `space('lg')` |
| **Typography** | `font-size('sm', 'base', 'lg')`, `font-family('base')`, `font-weight('medium')`, `line-height('tight')` |
| **Radius** | `radius('md')`, `radius('full')` |
| **Motion** | `duration('fast')`, `ease('ease-out')` |
| **Focus** | `@include focus` mixin — 3px solid outline with 1px offset |

These tokens are injected globally via Vite's `additionalData` in the Vue package build:

```ts
// packages/vue/vite.config.ts
css: {
  preprocessorOptions: {
    scss: {
      additionalData: `@use "path/to/design-system/src/lib.scss" as tokens;`,
    },
  },
},
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'outlined' \| 'negative' \| 'unstyled' \| 'link'` | `'primary'` | Visual style |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size preset |
| `as` | `string \| Component` | `'button'` | Element or component to render |
| `disabled` | `boolean` | `false` | Disabled state |
| `loading` | `boolean` | `false` | Loading state with spinner |
| `block` | `boolean` | `false` | Full-width display |
| `raised` | `boolean` | `false` | Stands up with a thicker bottom edge, goes down while pressed |
| `rounded` | `'none' \| 'sm' \| 'md' \| 'lg' \| 'full'` | — | Border radius, using the design-system radius tokens |

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `click` | `MouseEvent` | Emitted on click (suppressed when disabled or loading) |

## Slots

| Slot | Description |
| --- | --- |
| `default` | Button label content |

## Accessibility

- Native `<button>` element by default — keyboard and screen reader accessible out of the box
- `aria-disabled` set when disabled or loading; the `disabled` attribute only on a native `<button>`
- A loading button keeps its name and has `aria-busy`
- A disabled link (`as="a"` or a component) loses `href`/`to`, leaves the tab order and ignores click, Enter and Space
- `aria-busy` set during loading state
- `focus-visible` outline uses the design system `focus` mixin
- Click events suppressed when disabled or loading (no `pointer-events: none` hack)

## CSS Classes

All classes are prefixed with `gt-btn` to avoid collisions:

| Class | Description |
| --- | --- |
| `.gt-btn` | Base styles |
| `.gt-btn--{variant}` | Variant modifier |
| `.gt-btn--{size}` | Size modifier |
| `.gt-btn--block` | Full-width |
| `.gt-btn--raised` | Raised look |
| `.buttons-raised` | On an ancestor: raises every button inside it |
| `.gt-btn--loading` | Loading state |
| `.gt-btn--disabled` | Disabled state |
| `.gt-btn__content` | Label wrapper |
| `.gt-btn__spinner` | Loading spinner |
