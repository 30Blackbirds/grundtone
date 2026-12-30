# Nav Link

Side-navigation item: a link with an optional icon, a current-page marker, an unread dot and
nested sub-items that expand and collapse. `GTNavList` is the list that holds them.

---

## Demo

<NavLinkDemo />

---

## Usage

```vue
<template>
  <nav aria-label="Main">
    <GTNavList>
      <GTNavLink label="Overview" href="/" icon="home" current />
      <GTNavLink label="Calendar" href="/calendar" icon="calendar" dot />
      <GTNavLink
        label="Settings"
        href="/settings"
        icon="settings"
        :children="[
          { label: 'General', href: '/settings' },
          { label: 'People', href: '/settings/people' },
        ]"
      />
    </GTNavList>
  </nav>
</template>
```

### With a router

Pass the router's link component through `as`, and `to` instead of `href`:

```vue
<script setup>
  import { RouterLink } from 'vue-router';
</script>

<template>
  <GTNavLink :as="RouterLink" to="/calendar" label="Calendar" />
</template>
```

In Nuxt use `:as="NuxtLink"` (from `#components`). Children inherit `as` unless they set their own.

### Sub-items through a slot

```vue
<GTNavLink v-model:expanded="open" label="Reports" href="/reports">
  <template #children>
    <GTNavLink label="Monthly" href="/reports/monthly" />
  </template>
</GTNavLink>
```

### A group that is always open

With `:collapsible="false"` the sub-items are always shown, without a button to fold them away. Leave
out `href` and `to`, and the item is a heading: plain text that names the list under it.

```vue
<GTNavLink
  label="Studios"
  icon="key"
  :collapsible="false"
  :as="RouterLink"
  :children="[
    { label: 'Studio 1', to: '/studios/1' },
    { label: 'Studio 2', to: '/studios/2' },
  ]"
/>
```

With `href` or `to` it is a link as usual, and the sub-items still stay open.

## GTNavLink props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Visible label (the default slot wins over it) |
| `href` | `string` | — | Link href |
| `to` | `string \| object` | — | Router location (with `as`) |
| `as` | `string \| Component` | `'a'` | Element or component to render the link as |
| `icon` | `string` | — | Icon name from the registry |
| `current` | `boolean` | `false` | Current page: `aria-current="page"` and marker |
| `dot` | `boolean` | `false` | Unread / new-activity dot |
| `dotLabel` | `string` | `'new activity'` | Screen-reader text for the dot |
| `children` | `NavLinkItem[]` | — | Nested items |
| `collapsible` | `boolean` | `true` | `false`: the sub-items are always shown, without a button. Without `href` and `to` the item is a heading |
| `expanded` | `boolean` | open if a sub-item is current | Sub-items open (`v-model:expanded`) |
| `toggleLabel` | `string` | `'Submenu'` | Screen-reader text of the expand button, read before the label |
| `currentType` | `'page' \| 'location' \| 'true'` | `'page'` | `aria-current` value when `current`; `'true'` for items that filter in place |

Rendered with `as="button"`, the link gets `type="button"`, so it never submits a surrounding form.

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTNavLink dot-label="ny aktivitet" toggle-label="Undermenu" />
```

## Slots

| Slot | Description |
| --- | --- |
| `default` | Label content |
| `children` | Nested `GTNavLink` elements |
| `actions` | Controls beside the link in the same row (e.g. a `GTOverflowMenu`); outside the link, so each is its own Tab stop |

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:expanded` | `boolean` | The sub-items were opened or closed with the expand button |

## Accessibility

- `GTNavLink` renders an `<li>`; `GTNavList` renders `<ul role="list">` so list semantics survive
  `list-style: none`. Wrap the list in your own `<nav aria-label="…">`.
- The current page gets `aria-current="page"`; the visual marker is tint, weight and an inset bar,
  not colour alone.
- The dot is hidden and replaced by screen-reader text (", ny aktivitet").
- Sub-items are toggled by a separate `<button>` with `aria-expanded` and `aria-controls`; its name
  is the `toggleLabel` followed by the link label ("Undermenu Settings"). The link itself keeps
  navigating.
- Ids come from `useId()`, so server and client render the same ones.
