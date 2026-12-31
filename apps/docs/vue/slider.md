# Slider

Range input component with single and dual-thumb modes.

## Demo

<SliderDemo />

---

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `number \| [number, number]` | `0` | Value (v-model) |
| `min` | `number` | `0` | Minimum |
| `max` | `number` | `100` | Maximum |
| `step` | `number` | `1` | Step increment |
| `range` | `boolean` | `false` | Enable dual-thumb range |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Direction |
| `name` | `string` | — | Name in a form; with `range` both values are sent under it, the lowest first |
| `disabled` | `boolean` | `false` | Disabled state |
| `label` | `string` | — | Accessible label |
| `showValue` | `boolean` | `false` | Show current value |
| `minimumThumbLabel` | `(label: string \| undefined) => string` | `` `${label ?? 'Slider'} minimum` `` | Accessible label for the lower thumb in range mode; receives `label` |
| `maximumThumbLabel` | `(label: string \| undefined) => string` | `` `${label ?? 'Slider'} maximum` `` | Accessible label for the upper thumb in range mode; receives `label` |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `number \| [number, number]` | Value changed |
| `focus` | `FocusEvent` | Focus entered the slider |
| `blur` | `FocusEvent` | Focus left the slider; not sent between its thumbs and track |

---

## Usage

### Basic

```vue
<script setup>
import { ref } from 'vue';
import { GTSlider } from '@grundtone/vue';

const volume = ref(60);
</script>

<template>
  <GTSlider v-model="volume" label="Volumen" show-value />
</template>
```

### Range

```vue
<script setup>
import { ref } from 'vue';
import { GTSlider } from '@grundtone/vue';

const price = ref<[number, number]>([200, 800]);
</script>

<template>
  <GTSlider
    v-model="price"
    :min="0"
    :max="1000"
    :step="50"
    range
    label="Pris (kr)"
    show-value
  />
</template>
```

### Other attributes {#attributes}

Attributes that are not props, such as `autofocus`, `aria-describedby` and `aria-valuetext`, go to the
thumb, which is what takes focus. `id`, `class`, `style`, `hidden`, `inert`, `data-*` and event
listeners stay on the element around the slider. `form` goes to the inputs that send the value.

```vue
<GTSlider v-model="volume" aria-label="Volume" :aria-valuetext="`${volume} percent`" />
```

With `range` both thumbs get them, except what has to tell the two apart:

- `aria-label` is used in place of `label`, so the thumbs are called "Price minimum" and "Price maximum".
- `aria-labelledby` names the slider as a group.
- `aria-valuetext` has no effect.

---

## CSS classes

See [Design System Slider reference](/web/c-slider) for all CSS classes.
