# Stack

Vertical layout: children in a column with an even gap from the spacing tokens. Use it instead of
margins between siblings.

---

## Demo

<StackDemo />

---

## Usage

```vue
<GTStack gap="lg">
  <GTInput label="Name" />
  <GTInput label="Email" />
  <GTButton>Save</GTButton>
</GTStack>
```

## As a list

With `as="ul"` or `as="ol"` the markers, the indent and the base margin between items are removed, so
only `gap` spaces the items. Safari drops the list semantics of a list without markers, so
`role="list"` is added. With the plain `.stack` class, add the role yourself.

```vue
<GTStack as="ul" gap="sm">
  <li>Rock</li>
  <li>Jazz</li>
</GTStack>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `gap` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl' \| '3xl'` | `'md'` | Space between children (`--space-*`) |
| `as` | `string` | `'div'` | Element to render |

## Slots

| Slot | Description |
| --- | --- |
| `default` | The items to stack |

## Layout in Grundtone

Layout is plain CSS classes first. These components are thin wrappers over the same classes
(`.stack`, `.cluster`, `.page-header`), so a page can use either. For one-off cases the existing
utilities (`flex`, `flex-col`, `gap-*`, `items-*`, `justify-*`) still work.

## CSS Classes

| Class | Description |
| --- | --- |
| `.gt-stack` | Column with `display: flex` |
| `.gt-stack--gap-{size}` | Gap from `--space-{size}` (`none` = 0) |

Plain CSS: `.stack`, `.stack--gap-{size}`.
