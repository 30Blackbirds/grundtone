# Check List

A list of things that are or are not allowed or included, each with a check or a cross. Use it
to show what a role can do, or what a plan includes.

---

## Demo

<CheckListDemo />

---

## Usage

```vue
<template>
  <GTCheckList
    :items="[
      { text: 'See bookings', ok: true },
      { text: 'Change prices', ok: false },
    ]"
    ok-label="Can"
    not-ok-label="Cannot"
  />
</template>
```

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTCheckList ok-label="Kan" not-ok-label="Kan ikke" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `{ text: string; ok: boolean }[]` | — | Items (required) |
| `okLabel` | `string` | `'Can'` | Screen-reader prefix for `ok: true` |
| `notOkLabel` | `string` | `'Cannot'` | Screen-reader prefix for `ok: false` |
| `size` | `'sm' \| 'md'` | `'md'` | Text size |

## Accessibility

- The icons are hidden; each item starts with a screen-reader prefix, so the state is never told
  by colour or shape alone ("Kan ikke: Change prices").
- The list has `role="list"`, because `list-style: none` removes list semantics in Safari.

## CSS Classes

| Class | Description |
| --- | --- |
| `.gt-check-list` | List |
| `.gt-check-list__item--ok` / `--not-ok` | Item state |
| `.gt-check-list__icon` | Check or cross |
