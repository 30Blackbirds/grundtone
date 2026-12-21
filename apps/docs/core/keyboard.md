# Keyboard helpers

`@grundtone/utils` has pure helpers for keyboard shortcuts. They have no framework dependency, never
touch the DOM on import, and are safe on the server. `@grundtone/vue` re-exports the same functions
(`GTKbd` and `useCommandPaletteShortcut` use them).

```ts
import {
  parseKeys,
  matchesKeys,
  describeKey,
  keyLabel,
  isApplePlatform,
  isTypingTarget,
} from '@grundtone/utils';
```

## Key combinations

A combination is `'mod+k'` or `['mod', 'k']`. `mod` is Command on Apple platforms and Ctrl elsewhere.
Aliases such as `cmd`, `option`, `escape` and `ArrowUp` are normalised, so `'Cmd+Escape'` and
`'mod+esc'` mean the same thing.

| Function                              | Returns                                                                 |
| ------------------------------------- | ----------------------------------------------------------------------- |
| `parseKeys(keys)`                     | The keys of a combination: `'mod++'` gives `['mod', '+']`               |
| `normaliseKey(key)`                   | The canonical lower-case name (`Escape` gives `esc`)                    |
| `isApplePlatform()`                   | `true` on macOS, iOS and iPadOS; `false` on the server                  |
| `describeKey(key, apple, names?)`     | `{ symbol, name }`: visible symbol and accessible name                  |
| `keyLabel(key, apple, names?)`        | Only the visible symbol: `⌘` or `Ctrl` for `mod`                        |
| `matchesKeys(event, keys, apple)`     | `true` when the `KeyboardEvent` matches; modifiers not named must be up |

`isApplePlatform()` reads `navigator`. Call it after mount to avoid a hydration mismatch.

```ts
const apple = isApplePlatform();

document.addEventListener('keydown', e => {
  if (matchesKeys(e, 'mod+k', apple)) {
    e.preventDefault();
    openPalette();
  }
});
```

## Typing targets

`isTypingTarget(target)` is `true` when the event target is somewhere the user types:

- an `input` with a text-like type (`text`, `email`, `search`, `password`, `number`, ...)
- a `textarea` or a `select`
- an element with `contenteditable`, or anything inside one (`contenteditable="false"` does not count)
- an element with `role="textbox"` or `role="combobox"`

Checkbox, radio, button, submit, reset, range, file, color and image inputs are not typing targets.
It is `false` for `null` and for targets that are not elements, such as `window`.

Use it to keep single-key shortcuts from firing while someone types:

```ts
document.addEventListener('keydown', e => {
  if (isTypingTarget(e.target)) return;
  if (matchesKeys(e, '/', apple)) focusSearch();
});
```

Chords with `mod` usually stay active in fields; that is how `useCommandPaletteShortcut` behaves.

## Types

`KbdKeys` (`string | string[]`), `KbdKeyNames` (accessible names per key) and `KbdPlatform`
(`'auto' | 'apple' | 'other'`).

See also [GTKbd](/vue/kbd) and [GTCommandPalette](/vue/command-palette).
