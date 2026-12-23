# Tag

Interactive metadata element for categories, filters, and keywords. For static status indicators, use [Badge](/vue/badge) instead.

> **Pill** is a visual style — use GTBadge (already rounded).
> **Chip** is an interactive metadata element — use GTTag.

## Demo

<TagDemo />

## Installation

```vue
<script setup>
import { GTTag } from '@grundtone/vue';
</script>
```

In Nuxt, `GTTag` is auto-imported.

## When to use

Use for secondary metadata: categories, filters, keywords. Do not use for primary actions or navigation.

## Usage

### Display (metadata)

```vue
<GTTag label="Design" />
<GTTag label="Tilgængelighed" />
<GTTag label="Frontend" />
```

### Dismissible

```vue
<GTTag label="Vue 3" value="vue" dismissible @dismiss="removeFilter" />
```

### Selectable (filter)

```vue
<GTTag
  v-for="filter in filters"
  :key="filter.key"
  :label="filter.label"
  :selected="filter.active"
  @update:selected="filter.active = $event"
/>
```

Pass `selected` (`true` or `false`) only to tags that toggle; a tag without it is not a button.

### With icon

```vue
<GTTag label="Verified" icon="check" />
```

### Square

Square corners and the mono font, for codes and short labels in dense lists.
Set `--gt-tag-square-font` to use another font.

```vue
<GTTag label="R-12" shape="square" size="sm" />
```

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTTag label="Rav Havn" dismissible :remove-label="name => `Fjern ${name}`" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | — | Display text (required) |
| `value` | `string` | — | Value emitted on events |
| `icon` | `string` | — | Icon name |
| `dismissible` | `boolean` | `false` | Show × button |
| `selected` | `boolean` | — | Makes the tag a toggle button; on/off state (v-model:selected) |
| `size` | `'sm' \| 'md'` | `'md'` | Size preset |
| `shape` | `'pill' \| 'square'` | `'pill'` | Round pill, or square corners with the mono font |
| `disabled` | `boolean` | `false` | Disabled state |
| `removeLabel` | `(label: string) => string` | `` `Remove ${label}` `` | Accessible label for the × button; receives the tag label |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `click` | `string \| undefined` | Tag clicked |
| `dismiss` | `string \| undefined` | × button clicked |
| `update:selected` | `boolean` | Selected state toggled |

## Accessibility

- Focusable, keyboard-activatable (Enter/Space)
- A tag given `selected` is a `<button type="button">` with `aria-pressed`. When it is also
  `dismissible`, the toggle and the remove button are two buttons side by side
- Put filter tags in a `role="group"` with a label
- Dismiss button has descriptive `aria-label`

See [Tag (Design System)](/web/c-tag) for full CSS reference.
