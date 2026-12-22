# Command Palette

Search-and-run dialog for commands and pages: a combobox with a grouped listbox inside a
[`GTModal`](/vue/modal).

## Demo

<CommandPaletteDemo />

## Installation

```vue
<script setup>
import { GTCommandPalette, useCommandPaletteShortcut } from '@grundtone/vue';
</script>
```

In Nuxt, `GTCommandPalette` and `useCommandPaletteShortcut` are auto-imported.

## Usage

```vue
<script setup>
import { ref } from 'vue';

const open = ref(false);
useCommandPaletteShortcut(open); // ⌘K on Apple platforms, Ctrl+K elsewhere

const groups = [
  {
    label: 'Sider',
    items: [
      { id: 'home', title: 'Forside', icon: 'home' },
      { id: 'calendar', title: 'Kalender', detail: 'Bookinger og forespørgsler' },
    ],
  },
  { label: 'Handlinger', items: [{ id: 'new', title: 'Ny booking' }] },
];
</script>

<template>
  <GTCommandPalette v-model:open="open" :groups="groups" @select="run">
    <template #item-trailing="{ item }">
      <GTBadge v-if="item.id === 'calendar'" size="sm">2</GTBadge>
    </template>
  </GTCommandPalette>
</template>
```

### Filtering

With `filter` (default) the palette filters on its own: case-insensitive "contains" on `title` and
`detail`; groups without matches are hidden. With `:filter="false"` it shows `groups` as given and
the caller filters, e.g. against a server, using `v-model:query` (or `@update:query`) and
`loading` / `error`:

```vue
<GTCommandPalette
  v-model:open="open"
  :query="query"
  :groups="results"
  :filter="false"
  :loading="loading"
  :error="failed"
  @update:query="search"
/>
```

### Global shortcut

`useCommandPaletteShortcut(open, keys = 'mod+k')` toggles `open` from a document `keydown` listener
that is added on mount and removed on unmount (nothing runs on the server). It ignores auto-repeat
and events that were already handled. While focus is in a text field (`isTypingTarget`) it does
nothing, unless the combination includes `mod`, so `⌘K` still works from a field but a bare key such
as `/` does not steal typed text. For another binding, use `matchesKeys(event, keys, apple)`
from the [Kbd helpers](/vue/kbd#helpers) in your own listener.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` | `boolean` | **required** | Visibility (`v-model:open`) |
| `groups` | `CommandPaletteGroup[]` | — | `{ label, items: { id, title, detail?, icon?, disabled? }[] }[]` |
| `query` | `string` | — | Search text (v-model:query); internal when unbound |
| `filter` | `boolean` | `true` | Built-in filter; `false` = the caller filters |
| `loading` | `boolean` | `false` | Results are loading |
| `error` | `boolean` | `false` | Loading failed |
| `title` | `string` | `'Commands'` | Dialog title, also names the list |
| `inputLabel` | `string` | `'Search for a command'` | Accessible label of the field |
| `placeholder` | `string` | `'Type to search …'` | Field placeholder |
| `emptyText` | `string` | `'No results'` | Shown when nothing matches |
| `loadingText` | `string` | `'Loading …'` | Shown while loading |
| `errorText` | `string` | `'Something went wrong. Try again.'` | Shown when loading failed |
| `moveHint` / `selectHint` / `closeHint` | `string` | `'to move'` / `'to select'` / `'to close'` | Footer hint texts |
| `closeLabel` | `string` | `'Close'` | Close button label |
| `searchIcon` | `boolean` | `false` | Leading search icon in the field (decorative; needs a `search` icon in the registry) |
| `keyNames` | `Record<string, string>` | English arrow names | Accessible names of the footer keys, e.g. `{ up: 'Arrow up', down: 'Arrow down' }` (the [`GTKbd`](/vue/kbd) `keyNames` prop) |
| `closeOnSelect` | `boolean` | `true` | Close after a command is chosen |
| `clearOnClose` | `boolean` | `true` | Clear the search text on close |
| `variant` | `'default' \| 'window'` | `'default'` | As on [Modal](/vue/modal#props) |
| `transition` | `ModalTransition` | `'scale'` | As on [Modal](/vue/modal#transitions) |
| `closePosition` | `'start' \| 'end'` | `'end'` | Side of the close button (window variant) |
| `closeIcon` | `'cross' \| 'box'` | `'cross'` | Icon of the close button (window variant) |
| `titleAlign` | `'start' \| 'center'` | `'start'` | Title alignment (window variant) |
| `size` | `'sm' \| 'md' \| 'lg' \| 'full'` | `'md'` | Dialog width (GTModal) |

`variant`, `transition`, `closePosition`, `closeIcon` and `titleAlign` follow the
[defaults for every dialog](/vue/modal#dialog-defaults) when they are not set.

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `item-trailing` | `{ item, active }` | Trailing content per option, e.g. a status indicator |
| `footer` | — | Replaces the default key hints (typed in the emitted `.d.ts`) |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:open` | `boolean` | v-model:open |
| `update:query` | `string` | v-model:query |
| `select` | `CommandPaletteItem` | A command was chosen (Enter or click) |

## Keyboard

- **Arrow Down / Up**: next / previous option, wrapping around; disabled options are skipped
- **Home / End**: first / last option
- **Enter**: run the active option
- **Escape**: close (handled by GTModal, which stops the event there)
- Hovering an option makes it active

## Accessibility

Follows the WAI-ARIA APG combobox pattern with a listbox popup:

- The field is `role="combobox"` with `aria-autocomplete="list"`, `aria-controls` and
  `aria-expanded`; DOM focus stays in the field and the active option is
  `aria-activedescendant` (`aria-selected="true"` on that option).
- The listbox is named by the title. Each group is `role="group"` labelled by its heading, which is
  `role="presentation"`.
- Disabled options have `aria-disabled="true"`.
- Empty, loading and error texts are in a `role="status"` region that is always in the tree, so
  changes are announced.
- The dialog is a `GTModal`: `role="dialog"`, `aria-modal`, focus trap, focus restored on close.
  The field gets focus on open.
- All visible and screen-reader strings are props with English defaults. Pass `keyNames` for the
  footer keys' screen-reader names. In Danish:
  `placeholder="Søg efter en kommando" empty-text="Ingen resultater" :key-names="{ up: 'Pil op', down: 'Pil ned' }"`.

## CSS Classes

| Class | Description |
|-------|-------------|
| `gt-command-palette` | Content wrapper inside the modal body |
| `gt-command-palette__input` | Search field |
| `gt-command-palette__listbox` | Listbox (scrolls) |
| `gt-command-palette__group` / `__group-label` | Group and heading |
| `gt-command-palette__option` (`--active`, `--disabled`) | Option |
| `gt-command-palette__status` (`--error`) | Status text |
| `gt-command-palette__footer` / `__hint` | Key hints |

Plain CSS (without the `gt-` prefix) is in the design system as `.command-palette`.
