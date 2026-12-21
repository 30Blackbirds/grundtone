# Cluster

Horizontal layout that wraps: children in a row with an even gap, flowing onto new lines when there
is no room. For toolbars, tag lists and groups of buttons.

---

## Demo

<ClusterDemo />

---

## Usage

```vue
<GTCluster gap="sm" justify="between">
  <GTTag>Rock</GTTag>
  <GTTag>Jazz</GTTag>
  <GTButton>Add</GTButton>
</GTCluster>
```

## As a list

With `as="ul"` or `as="ol"` the markers, the indent and the base margin between items are removed, so
only `gap` spaces the items. Safari drops the list semantics of a list without markers, so
`role="list"` is added. With the plain `.cluster` class, add the role yourself.

```vue
<GTCluster as="ul" gap="sm">
  <li>Rock</li>
  <li>Jazz</li>
</GTCluster>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `gap` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl' \| '3xl'` | `'md'` | Space between children (`--space-*`) |
| `align` | `'start' \| 'center' \| 'end' \| 'baseline' \| 'stretch'` | `'center'` | `align-items` |
| `justify` | `'start' \| 'center' \| 'end' \| 'between'` | `'start'` | `justify-content` |
| `as` | `string` | `'div'` | Element to render |

## Slots

| Slot | Description |
| --- | --- |
| `default` | The items to lay out in a row |

## CSS Classes

| Class | Description |
| --- | --- |
| `.gt-cluster` | Wrapping flex row |
| `.gt-cluster--gap-{size}` | Gap |
| `.gt-cluster--align-{value}` | Cross-axis alignment |
| `.gt-cluster--justify-{value}` | Main-axis distribution |

Plain CSS: `.cluster` with the same modifiers.
