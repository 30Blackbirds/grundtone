# Tooltip

Dark, minimal tooltip for brief explanatory text. Auto-positions based on viewport space.

## Demo

<TooltipDemo />

## Installation

```vue
<script setup>
import { GTTooltip } from '@grundtone/vue';
</script>
```

In Nuxt, `GTTooltip` is auto-imported.

## Usage

### Click tooltip (help icon)

```vue
<GTTooltip content="CPR bruges til at verificere din identitet.">
  <GTInput label="CPR-nummer" />
</GTTooltip>
```

### Hover tooltip (icon descriptions)

For a button with only an icon, use [Icon Button](/vue/icon-button): it has the tooltip and the
accessible name.

```vue
<GTTooltip content="Slet" trigger="hover">
  <GTButton variant="outlined">
    <GTIcon name="close" />
  </GTButton>
</GTTooltip>
```

### Position

```vue
<GTTooltip content="Info" position="bottom">...</GTTooltip>
<GTTooltip content="Info" position="right">...</GTTooltip>
```

Use `left` or `right` for controls in a column, such as a narrow sidebar, so that the tooltip does not
cover the next one. Without room on the chosen side it opens on the opposite one; without room to the
left or right it opens above or below.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `content` | `string` | — | Tooltip text (required) |
| `position` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | Preferred side (auto-flips) |
| `trigger` | `'click' \| 'hover'` | `'click'` | Trigger mode |
| `decorative` | `boolean` | `false` | It only repeats the name of what it is on, so screen readers skip it |
| `delay` | `number` | `300` | Hover delay in ms |

## Slots

| Slot | Description |
| --- | --- |
| `default` | The element the tooltip describes. With `trigger="click"` a help button is added after it |

## Behavior

- **Click**: (?) icon toggles tooltip. Outside click or Escape closes.
- **Hover**: 300ms delay, shows on hover + focus, hides on leave + blur.
- **Auto-position**: Flips top↔bottom and left↔right when there is no room, and moves along its side to stay
  inside the window.

## Accessibility

- `role="tooltip"` on bubble
- `aria-expanded` on click trigger
- Hover tooltips also activate on focus
- Escape closes

See [Tooltip (Design System)](/web/c-tooltip) for full CSS reference.
