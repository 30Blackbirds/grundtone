# Kbd

Keycap for a key or a key combination, rendered as `<kbd>`. Modifier keys follow the platform:
`mod` is ⌘ on Apple platforms and Ctrl elsewhere.

## Demo

<KbdDemo />

## Installation

```vue
<script setup>
import { GTKbd } from '@grundtone/vue';
</script>
```

In Nuxt, `GTKbd` is auto-imported.

## Usage

```vue
<GTKbd keys="mod+k" />            <!-- ⌘ K on Apple, Ctrl K elsewhere -->
<GTKbd :keys="['mod', 'shift', 'p']" />
<GTKbd :keys="['up', 'down']" size="sm" />
<GTKbd keys="esc" size="sm" />
<GTKbd keys="mod+k" platform="apple" />   <!-- force a platform -->
```

| Key | Apple | Elsewhere |
|-----|-------|-----------|
| `mod` (`cmd`, `meta`) | ⌘ (Command) | Ctrl |
| `shift` | ⇧ (Shift) | Shift |
| `alt` (`option`) | ⌥ (Option) | Alt |
| `ctrl` | ⌃ (Control) | Ctrl |
| `enter`, `esc`, `up`, `down`, `left`, `right` | ↵ Esc ↑ ↓ ← → | same |

Other keys are shown as given; single letters are upper-cased. A trailing `+` is the plus key
(`'mod++'`).

## SSR and hydration

The server cannot know the platform. With `platform="auto"` (default) the component renders the
non-Apple form on the server and in the first client render, so the hydrated markup matches, and
switches to Apple symbols after mount. Pass `platform="apple"` or `"other"` to skip detection.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `keys` | `string \| string[]` | — | `'mod+k'` or `['mod', 'k']` (required) |
| `label` | `string` | — | Accessible name for the whole combination |
| `keyNames` | `Record<string, string>` | `{}` | Accessible names per key, e.g. `{ up: 'Arrow up' }` |
| `platform` | `'auto' \| 'apple' \| 'other'` | `'auto'` | Platform for the modifier labels |
| `size` | `'sm' \| 'md'` | `'md'` | Keycap size |

## Accessibility

- The keycaps are `aria-hidden`; a screen-reader-only text reads the combination naturally:
  "Command K" on Apple platforms, "Ctrl K" elsewhere.
- Arrow keys and space have English default names (`Up arrow`, `Down arrow`, `Left arrow`,
  `Right arrow`, `Space`); override them with `keyNames`, or the whole name with `label`. In Danish:
  `:key-names="{ up: 'Pil op', down: 'Pil ned', space: 'Mellemrum' }"`.

## Helpers

`parseKeys`, `matchesKeys(event, keys, apple)`, `describeKey` and `isApplePlatform` are exported for
custom shortcut handling. `isApplePlatform()` reads `navigator`; call it after mount.

The logic lives in `@grundtone/utils` (see [Keyboard helpers](/core/keyboard)); `@grundtone/vue`
re-exports the same functions. `useCommandPaletteShortcut` skips its shortcut while focus is in a
text field, unless the combination includes `mod`.

## CSS Classes

| Class | Description |
|-------|-------------|
| `gt-kbd` | Wrapper `<kbd>` |
| `gt-kbd--sm` / `gt-kbd--md` | Size |
| `gt-kbd__keys` | Visible keycaps (hidden from screen readers) |
| `gt-kbd__key` | One keycap (`<kbd>`) |

Plain CSS (without the `gt-` prefix): `.kbd`, `.kbd__keys`, `.kbd__key`, `.kbd--md`.
