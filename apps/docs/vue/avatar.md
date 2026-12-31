# Avatar

A person, organisation or place shown as a photo or as initials. Use it in member lists,
invitations, user menus and switchers.

---

## Demo

<AvatarDemo />

---

## Usage

```vue
<template>
  <GTAvatar name="Jesper Øland" />
  <GTAvatar name="Jesper Øland" src="/people/jesper.jpg" size="lg" />
  <GTAvatar name="Lydhuset Sølv" shape="square" />
</template>
```

### Next to a visible name

When the name is already shown next to the avatar, mark it `decorative` so screen readers do not
hear the name twice.

```vue
<template>
  <span class="flex items-center gap-2">
    <GTAvatar name="Jesper Øland" size="sm" decorative />
    Jesper Øland
  </span>
</template>
```

### Somebody who is not known {#unknown}

`unknown` shows a question mark in a dashed frame, for a person who is only invited, or whose account is
gone. A photo and initials are not shown. `name` is still what screen readers hear.

```vue
<GTAvatar name="Invited" unknown />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Full name: gives the initials and the accessible name |
| `initials` | `string` | — | Explicit initials (max 3 characters shown) |
| `src` | `string` | — | Photo URL; initials are shown if it is missing or fails to load |
| `alt` | `string` | `name` | Alternative text for the photo |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 24, 32, 40, 48 or 64 px |
| `shape` | `'circle' \| 'square'` | `'circle'` | `square` for organisation or place logos |
| `unknown` | `boolean` | `false` | [A question mark in a dashed frame](#unknown) |
| `decorative` | `boolean` | `false` | Hide from assistive technology |

## Accessibility

- With a photo, the `<img>` carries the name as `alt`.
- With initials, the avatar is one `role="img"` element named after the person; the letters
  themselves are hidden, so "A H" is never read out.
- `decorative` sets `aria-hidden="true"` (and an empty `alt` on a photo).
- A photo that fails to load, also before hydration, falls back to the initials.

## CSS Classes

| Class | Description |
| --- | --- |
| `.gt-avatar` | Base |
| `.gt-avatar--{size}` | Size |
| `.gt-avatar--circle` / `--square` | Shape |
| `.gt-avatar--unknown` | Not known, or only invited |
| `.gt-avatar__image` | Photo |
| `.gt-avatar__initials` | Initials |
