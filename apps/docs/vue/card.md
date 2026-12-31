# Card

Vue component for content grouping and navigation cards. For guidelines, best practices, and design rationale, see the [Design System — Card](/web/c-card) reference.

---

## Demo

<CardDemo />

---

## Installation

```bash
pnpm add @grundtone/vue
```

## Usage

### Basic

```vue
<template>
  <GTCard title="Design Tokens">
    <p>Learn how design tokens power the system.</p>
  </GTCard>
</template>
```

### With image

```vue
<template>
  <GTCard
    title="Getting Started"
    subheading="Guide"
    image="/hero.jpg"
    image-alt="Hero image"
  >
    <p>Set up Grundtone in under 5 minutes.</p>
  </GTCard>
</template>
```

### Navigation card

```vue
<template>
  <GTCard nav href="/docs" title="Documentation" subheading="Docs">
    <p>Browse the full documentation.</p>
  </GTCard>
</template>
```

### With an icon {#icon}

The `icon` slot goes before the title, for example in a grid of links. It is decoration: screen readers
do not hear it. A window has no icon.

```vue
<template>
  <GTCard nav href="/setlists" title="Setlists" variant="bordered">
    <template #icon><GTIcon name="list" size="sm" /></template>
    Every song of every night.
  </GTCard>
</template>
```

### Horizontal

```vue
<template>
  <GTCard horizontal title="Feature" image="/side.jpg" image-alt="Side image">
    <p>Image on the left, content on the right.</p>
  </GTCard>
</template>
```

### Window {#window}

`variant="window"` renders a title bar above the body: the `title` is the title bar's heading, and
the `titlebar` slot holds extra controls such as a close button. The panel has a solid border, a
hard offset shadow (no blur) and the theme radius.

```vue
<template>
  <GTCard variant="window" title="System settings">
    <p>Preferences for this workspace.</p>
    <template #titlebar>
      <GTButton size="sm" variant="outlined" aria-label="Close settings" @click="close">
        Close
      </GTButton>
    </template>
  </GTCard>
</template>
```

#### Quiet text after the title {#title-note}

`title-note` puts a short text after the title in the title bar, such as a count. It is not part of the
heading.

```vue
<GTCard variant="window" title="Setlist" title-note="12 songs">…</GTCard>
```

#### Close button, centred title and filled body {#window-options}

These apply to `variant="window"` only. The title bar options are the same as those of the
[window modal](/vue/modal#title-bar-options).

```vue
<script setup>
import { ref } from 'vue';
const open = ref(true);
</script>

<template>
  <div style="height: 20rem">
    <GTCard
      v-if="open"
      variant="window"
      title="Notes"
      closable
      close-label="Close notes"
      close-position="start"
      close-icon="box"
      title-align="center"
      fill
      @close="open = false"
    >
      <NotesEditor />
    </GTCard>
  </div>
</template>
```

- `closable` adds a close button that emits `close`. The card does not hide itself, so remove it in
  the handler and move focus to a sensible place.
- `close-position="start"` puts the button before the title, also in the tab order.
- `close-icon="box"` draws an empty square box instead of a cross. `--titlebar-close-size` (default
  `0.75rem`) sets its side; the button itself is at least 24 by 24 px.
- `title-align="center"` centres the title in the whole bar. The `titlebar` slot then sits on the
  side opposite the close button.
- `fill` makes the card as high as its container, which needs a height. The body fills what is left
  below the title bar, without padding, and scrolls inside the window.

The window uses only theme tokens, so it is restyled entirely through `createTheme()` — no CSS
overrides:

| Part | Token | Theme key |
| --- | --- | --- |
| Border width | `--border-width-medium` | `borderWidth.medium` |
| Border colour | `--color-border-strong` | `colors.borderStrong` |
| Shadow | `--shadow-hard` | `shadowDefinitions.hard` |
| Corners | `--radius-lg` | `radius.lg` |
| Body background | `--color-surface-raised` | `colors.surfaceRaised` |
| Title bar background | `--color-surface-alt` | `colors.surfaceAlt` |
| Title bar text | `--color-text` | `colors.text` |

#### Theming the window

```ts
import { createTheme } from '@grundtone/core';

// A thick black border, a 6px offset shadow in the text colour and square corners.
const window = {
  borderWidth: { medium: '3px' },
  radius: { lg: '0' },
  shadowDefinitions: {
    hard: [
      { x: 6, y: 6, blur: 0, spread: 0, color: '#000000', opacity: 1, colorToken: 'text' as const },
    ],
  },
};

export const { light, dark } = createTheme({
  light: { ...window, colors: { borderStrong: '#111111', surfaceAlt: '#ffe8a3' } },
  dark: { ...window, colors: { borderStrong: '#f5f5f5', surfaceAlt: '#3d3a1a' } },
});
```

Pass `light` and `dark` to the theme provider (or `applyThemeToDOM()`); the CSS custom properties
above change, and so does every window card. These keys are global: `radius.lg` and
`colors.borderStrong` also style other components that use them.

### Bordered

```vue
<template>
  <GTCard variant="bordered" title="Bordered">
    <p>Subtle border instead of elevation.</p>
  </GTCard>
</template>
```

### With footer

```vue
<template>
  <GTCard title="Card with Footer">
    <p>Footer content is pushed to the bottom.</p>
    <template #footer>
      <a href="#">Read more</a>
    </template>
  </GTCard>
</template>
```

### Level of the heading {#heading-level}

The title is an `<h3>`. Choose the level that fits the headings around the card; it looks the same:

```vue
<h1>Tour</h1>
<GTCard title="Next concert" :heading-level="2" />
```

### Sizing

A card has no intrinsic width — it fills its container. Control width through the layout: a grid, a flex parent, or a max-width wrapper.

```vue
<!-- Grid controls the width -->
<template>
  <div class="grid grid-cols-3 gap-md">
    <GTCard title="One">...</GTCard>
    <GTCard title="Two">...</GTCard>
    <GTCard title="Three">...</GTCard>
  </div>
</template>

<!-- Standalone — constrain with a wrapper -->
<template>
  <div class="max-w-sm">
    <GTCard title="Constrained">...</GTCard>
  </div>
</template>
```

---

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | **required** | Card title |
| `variant` | `'raised' \| 'bordered' \| 'flat' \| 'window'` | `'raised'` | Visual style variant |
| `nav` | `boolean` | `false` | Render as navigation card (`<a>`) |
| `href` | `string` | — | URL for navigation cards |
| `external` | `boolean` | `false` | Opens in new tab (nav cards) |
| `horizontal` | `boolean` | `false` | Horizontal layout |
| `subheading` | `string` | — | Subheading text above the title |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | `3` | Level of the title |
| `titleNote` | `string` | — | Window: quiet text after the title |
| `image` | `string` | — | Image URL |
| `imageAlt` | `string` | — | Image alt text |
| `imageAspect` | `string` | — | Image aspect ratio CSS value |
| `ariaLabel` | `string` | — | Accessible label |
| `closable` | `boolean` | `false` | Window: close button in the title bar (not in nav cards) |
| `closeLabel` | `string` | `'Close'` | Window: accessible label for the close button |
| `closePosition` | `'start' \| 'end'` | `'end'` | Window: side of the title bar the close button sits on |
| `closeIcon` | `'cross' \| 'box'` | `'cross'` | Window: a cross or an empty square box |
| `titleAlign` | `'start' \| 'center'` | `'start'` | Window: title at the start of the bar or centred |
| `fill` | `boolean` | `false` | Window: as high as the container, with a body without padding |

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `close` | — | The close button was activated |

## Slots

| Slot | Description |
| --- | --- |
| `default` | Body content (text, rich content) |
| `icon` | [Icon before the title](#icon). Not in a window |
| `media` | Custom media content (overrides `image` prop) |
| `footer` | Footer with links/buttons, pushed to bottom via flex |
| `titlebar` | Controls in the window title bar (`variant="window"` only; not rendered in nav cards) |

---

## Accessibility

- Standard cards render as `<article>` elements
- Navigation cards render as `<a>` with `href`
- External links include `target="_blank"` and `rel="noopener noreferrer"`
- Focus-visible ring on nav cards (3px solid, 2px offset)
- `prefers-reduced-motion` disables hover transform
- Icons in nav cards are decorative (`aria-hidden="true"`)
- Window cards: the title stays the card's single heading, inside the title bar. The root element, its name and keyboard behaviour are the same as the other variants. Title bar controls are ordinary focusable elements after the heading; give icon-only controls an accessible name

---

## CSS Classes

| Class | Element |
| --- | --- |
| `.gt-card` | Root container |
| `.gt-card--raised` | Raised variant (default) |
| `.gt-card--bordered` | Bordered variant |
| `.gt-card--flat` | Flat variant |
| `.gt-card--window` | Window variant |
| `.gt-card__titlebar` | Window title bar |
| `.gt-card__title-group` | Box around the title and its note |
| `.gt-card__title-note` | Quiet text after the title |
| `.gt-card__titlebar-actions` | Controls in the window title bar |
| `.gt-card__close` | Close button in the window title bar |
| `.gt-card__close--box` | Close button drawn as an empty square box |
| `.gt-card--title-center` | Window with a centred title |
| `.gt-card--fill` | Window as high as its container, body without padding |
| `.gt-card--nav` | Navigation card |
| `.gt-card--horizontal` | Horizontal layout |
| `.gt-card__media` | Image/media wrapper |
| `.gt-card__content` | Content container |
| `.gt-card__subheading` | Subheading text |
| `.gt-card__heading` | Row with the icon and the title |
| `.gt-card__icon` | Box around the icon |
| `.gt-card__title` | Title |
| `.gt-card__body` | Body content |
| `.gt-card__footer` | Footer |
| `.gt-card__arrow` | Navigation arrow icon |

---

## Design system

For guidelines, best practices, and references, see the [Design System — Card](/web/c-card) documentation.
