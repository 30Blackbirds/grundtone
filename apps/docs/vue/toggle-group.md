# Toggle Group

Joined buttons where the chosen ones are filled. Also called a segmented control. One is chosen at a
time, or any number with `multiple`.

## Demo

<ToggleGroupDemo />

## When to use

- Two to five short options that take effect at once: list or grid, day or week
- With `multiple`: a few things to turn on and off together, such as weekdays

## When not to use

- The options show a panel each: use [Tabs](/vue/tabs) with `variant="segment"`
- A question in a form, or options that need a sentence: use [Radio Group](/vue/radio-group) or
  [Checkbox Group](/vue/checkbox-group)
- More than five: use [Select](/vue/select)
- One thing on or off: use [Toggle](/vue/toggle)

## Installation

```ts
import { GTToggleGroup } from '@grundtone/vue';
```

In Nuxt, `GTToggleGroup` is auto-imported.

## Usage

```vue
<script setup>
const view = ref('list');
</script>

<template>
  <GTToggleGroup
    v-model="view"
    aria-label="View"
    :options="[
      { value: 'list', label: 'List', icon: 'list' },
      { value: 'files', label: 'Files', icon: 'files' },
    ]"
  />
</template>
```

### Any number

`v-model` is then an array, in the order of the options:

```vue
<GTToggleGroup v-model="days" :options="weekdays" aria-label="Days" multiple />
```

### Icons alone

`icon-only` hides the labels. They become the tooltips, and are still read by screen readers.

### In a form

Give it a `name`, and the chosen values are sent like those of radio buttons or checkboxes.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | `string \| string[]` | — | The chosen value, or with `multiple` the values (`v-model`) |
| `options` | `ToggleGroupOption[]` | — | **Required.** Available options |
| `ariaLabel` | `string` | — | Accessible name of the group. Always give it one, or `aria-labelledby` |
| `multiple` | `boolean` | `false` | Any number can be on. Without it exactly one is |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | As high as a [Button](/vue/button) of the same size |
| `iconOnly` | `boolean` | `false` | Shows the icons alone |
| `block` | `boolean` | `false` | As wide as its container |
| `disabled` | `boolean` | `false` | Disables all options |
| `name` | `string` | — | HTML name, for a form |

### ToggleGroupOption

| Field | Type | Description |
| --- | --- | --- |
| `value` | `string` | Option value |
| `label` | `string` | Text of the option |
| `icon` | `string` | Icon name |
| `disabled` | `boolean` | This option cannot be chosen |

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `string \| string[]` | The choice changed |
| `focus` / `blur` | `FocusEvent` | Focus entered or left the group |

## Accessibility

- Real radio buttons, or checkboxes with `multiple`. The arrow keys move between radio buttons, and
  <kbd>Space</kbd> turns a checkbox on and off
- The chosen option is filled, which also shows without colour
