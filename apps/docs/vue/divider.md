# Divider

A horizontal rule, optionally with a centred label such as "or".

---

## Demo

<DividerDemo />

---

## Usage

```vue
<template>
  <GTDivider />
  <GTDivider label="eller" />
  <GTDivider spacing="xl">or continue with</GTDivider>
</template>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Centred label (the default slot wins over it) |
| `spacing` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl' \| '3xl'` | `'md'` | Vertical margin from the spacing tokens |

## Slots

| Slot | Description |
| --- | --- |
| `default` | Label content |

## Accessibility

- Without a label it renders an `<hr>`, which is a separator to assistive technology.
- With a label it is **not** `role="separator"`: a separator's children are presentational, so
  the label would be hidden. The label is plain readable text and the lines are pseudo-elements,
  which are never read.

## CSS Classes

| Class | Description |
| --- | --- |
| `.gt-divider` | Base |
| `.gt-divider--labelled` | With a label |
| `.gt-divider--space-{size}` | Vertical spacing |
| `.gt-divider__label` | Label |
