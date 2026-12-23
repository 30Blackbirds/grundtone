# Focus Point

An image with a focal marker. Click or tap to place it, move it with the arrow keys, clear it with
Delete. The value is relative (`0..1` from the left and from the top), so it holds for any crop or
size; use it for `object-position` or a server-side crop.

---

## Demo

<FocusPointDemo />

---

## Usage

```vue
<script setup>
  import { ref } from 'vue';

  const point = ref(null); // or { x: 0.5, y: 0.3 }
</script>

<template>
  <GTFocusPoint v-model="point" src="/media/harbour.jpg" alt="Sun over a harbour" />
  <img
    src="/media/harbour.jpg"
    alt=""
    :style="{ objectFit: 'cover', objectPosition: point ? `${point.x * 100}% ${point.y * 100}%` : 'center' }"
  />
</template>
```

### Helpers

Two pure functions are exported next to the component, and the component uses them itself:

```ts
import { focusToObjectPosition, pointFromEvent } from '@grundtone/vue';

focusToObjectPosition({ x: 0.5, y: 0.3 }); // '50% 30%' (null gives '50% 50%')
pointFromEvent(event, img.getBoundingClientRect()); // { x, y }, clamped to 0..1
```

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTFocusPoint label="Fokuspunkt" hint="Klik på billedet for at sætte fokuspunktet." />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | `{ x, y } \| null` | `null` | Focal point (`v-model`) |
| `src` | `string` | — | Image URL |
| `alt` | `string` | `''` | Alternative text for the image |
| `label` | `string` | `'Focal point'` | Visible label and accessible name |
| `hint` | `string` | English instructions | Visible hint, also the description; `''` hides it |
| `disabled` | `boolean` | `false` | Read-only: shown and focusable, not changeable |
| `valueText` | `(value) => string` | `'40 % from the left, 60 % from the top'` / `'No focal point'` | Spoken value |
| `id` | `string` | auto | Id of the control |

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `{ x, y } \| null` | The point was placed, moved or cleared |

## Keyboard

| Key | Action |
| --- | --- |
| Arrow keys | Move by 0.01 (starts from the centre when no point is set) |
| Shift + arrow keys | Move by 0.1 |
| Enter / Space | Place a point in the centre when there is none |
| Delete / Backspace | Clear (value becomes `null`) |

Values are clamped to `0..1`.

## Accessibility

- **One slider for both axes.** A pair of sliders would make each arrow key only move one axis and
  split one point into two controls. Instead a single focusable element with `role="slider"`
  covers the image: all four arrows move the point, and `aria-valuetext` speaks both coordinates
  ("40 % from the left, 60 % from the top"). `aria-valuenow` carries the horizontal percent, which the
  value text overrides in screen readers.
- The image sits next to the slider, not inside it, because a slider's content is presentational:
  the image's `alt` stays readable.
- The label and hint are visible text, wired with `aria-labelledby` and `aria-describedby`.
- `disabled` sets `aria-readonly="true"` and keeps the control focusable, so the value can still
  be read.
- The marker is a two-colour ring, visible on light and dark images.

## CSS Classes

| Class | Description |
| --- | --- |
| `.gt-focus-point` | Root |
| `.gt-focus-point__frame` | Image frame |
| `.gt-focus-point__control` | Slider over the image |
| `.gt-focus-point__marker` | Marker |
