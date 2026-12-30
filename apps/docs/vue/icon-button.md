# Icon Button

A button with only an icon. `label` is required: it is the accessible name and the text of the tooltip.

## Demo

<IconButtonDemo />

## When to use

- In toolbars, on rows and in panels, where the icon is well known and there is no room for text

## When not to use

- There is room for text, or the icon can be misunderstood: use [Button](/vue/button) with text
- Several actions share one button: use [Overflow Menu](/vue/overflow-menu)

## Installation

```ts
import { GTIconButton } from '@grundtone/vue';
```

In Nuxt, `GTIconButton` is auto-imported.

## Usage

```vue
<GTIconButton icon="trash" label="Delete the song" @click="remove" />
```

`icon` is a name from the [icon registry](/vue/icon). `label` says what the button does, not what the
icon shows: "Delete the song", not "Bin".

### A button that is on or off

Attributes go to the button. Keep the label the same, and let `aria-pressed` say the state:

```vue
<GTIconButton icon="eye" label="Preview" :aria-pressed="on" @click="on = !on" />
```

While `aria-pressed` is `true` the button is filled, and a raised one stays down. The primary and negative
variants are filled already, so they get a line inside the edge. `unstyled` has no pressed look: give it one
of your own.

### As a link

```vue
<GTIconButton as="a" href="/settings" icon="settings" label="Settings" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `string` | **required** | Icon name from the registry |
| `label` | `string` | **required** | Accessible name and tooltip |
| `variant` | as [Button](/vue/button), without `link` | `'outlined'` | Style of the button |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | As high as a Button of the same size |
| `disabled` | `boolean` | `false` | Disables the button |
| `loading` | `boolean` | `false` | Disables the button and shows a spinner |
| `tooltipPosition` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | Preferred side of the tooltip |

Other props of Button (`as`, `rounded`, `raised`) and attributes such as `id`, `class` and
`aria-expanded` go to the button.

The button is inside the frame of the tooltip. A `<style scoped>` of yours reaches the frame, not the
button, so write `.toolbar :deep(.my-button)` there, with an element of your own around it.

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `click` | `MouseEvent` | The button was pressed |

## Exposed

| Method | Description |
| --- | --- |
| `focus()` | Moves focus to the button |

## Accessibility

- `label` becomes `aria-label`, and an `aria-label` of your own does not replace it
- The tooltip shows after half a second of hovering, and at once on focus. Escape closes it
- A touch screen has no hovering, so an icon that needs its tooltip to be understood needs text instead
- The smallest size is more than the 24 by 24 px that WCAG 2.2 asks for

## CSS classes

| Class | Description |
| --- | --- |
| `gt-icon-button` | On the button, beside the classes of [Button](/vue/button) |
