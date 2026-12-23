# Menu Bar

Application menu bar as on the desktop: a row of top-level items (File, Edit, View), each opening a
menu. Follows the WAI-ARIA menubar pattern. The menus are [`GTOverflowMenu`](/vue/overflow-menu).

## Demo

<MenuBarDemo />

## Installation

```vue
<script setup>
import { GTMenuBar } from '@grundtone/vue';
</script>
```

In Nuxt, `GTMenuBar` is auto-imported.

## When to use

Use it in tools with many commands, where people know menus from desktop programs. Do not use it for
site navigation: screen readers switch to application keys inside a menubar. Use links in a `nav`
for that, e.g. [`GTNavList`](/vue/nav-link).

## Usage

```vue
<script setup lang="ts">
import { computed, ref } from 'vue';
import { GTMenuBar, type MenuBarMenu } from '@grundtone/vue';

const showRuler = ref(true);

const menus = computed<MenuBarMenu[]>(() => [
  {
    label: 'Fil',
    items: [
      { label: 'Ny', shortcut: '⌘N', shortcutLabel: 'Command N', onSelect: create },
      { label: 'Gem', value: 'save', shortcut: '⌘S', disabled: !dirty.value },
      { separator: true },
      { label: 'Slet', value: 'delete', danger: true },
    ],
  },
  {
    label: 'Vis',
    items: [
      {
        label: 'Lineal',
        checked: showRuler.value,
        onSelect: () => (showRuler.value = !showRuler.value),
      },
    ],
  },
]);
</script>

<template>
  <GTMenuBar :menus="menus" aria-label="Program" @select="(item, menu) => run(item.value)" />
</template>
```

- Handle a choice with `onSelect` on the item, with the `select` event, or both. `onSelect` runs
  first.
- `shortcut` is text only. Bind the keys yourself, e.g. with
  [`matchesKeys`](/core/keyboard).
- `checked` makes an on/off item (`menuitemcheckbox`). The bar does not change the value.
- Menus have one level; an item cannot open another menu.

### Slots around the menus

`#start` and `#end` sit outside `role="menubar"`, so they can hold a logo, a
[status lamp](/vue/status-lamp) or a button.

```vue
<GTMenuBar :menus="menus">
  <template #start><GTIcon name="layout-grid" size="sm" /></template>
  <template #end><GTStatusLamp state="ok" label="Forbundet" /></template>
</GTMenuBar>
```

### Placement

The bar is a normal block. Put it where you want it with your own class and the z-index tokens; the
menus open on `--z-dropdown` inside it.

```css
.app-menu {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
}
```

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTMenuBar aria-label="Menulinje" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `menus` | `MenuBarMenu[]` | — | The menus, from left to right (required) |
| `ariaLabel` | `string` | `'Menu bar'` | Accessible name of the bar |

### MenuBarMenu

| Property | Type | Description |
|----------|------|-------------|
| `label` | `string` | Text in the bar |
| `value` | `string` | Your own id, e.g. to recognise the menu in `select` |
| `items` | `(MenuBarItem \| { separator: true })[]` | Items and separators |

### MenuBarItem

| Property | Type | Description |
|----------|------|-------------|
| `label` | `string` | Display text |
| `value` | `string` | Your own id for the item |
| `shortcut` | `string` | Shortcut text, right-aligned, read as the description |
| `shortcutLabel` | `string` | Screen-reader text for the shortcut, e.g. "Command S" |
| `disabled` | `boolean` | Cannot be chosen; skipped by the arrow keys |
| `checked` | `boolean` | On/off item with a check mark |
| `danger` | `boolean` | Destructive styling |
| `icon` | `string` | Leading GTIcon name (decorative) |
| `href`, `target`, `rel` | `string` | The item is a real link |
| `onSelect` | `() => void` | Called when the item is chosen |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `select` | `(item: MenuBarItem, menu: MenuBarMenu)` | An item is chosen |

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `start` | — | Before the menus |
| `label` | `{ menu, open }` | Content of a top-level item, instead of its text |
| `end` | — | After the menus, at the right edge |

## Keyboard

The bar is one tab stop.

| Key | On a top-level item | In an open menu |
|-----|---------------------|-----------------|
| Left / Right | Previous / next item | Close and open the previous / next menu |
| Down, Enter, Space | Open on the first item | Down: next item. Enter, Space: choose |
| Up | Open on the last item | Previous item |
| Home / End | First / last top-level item | First / last item in the menu |
| Escape | — | Close, focus back on the top-level item |
| Tab | Leave the bar | Close the menu and leave the bar |
| A letter | Next item that starts with it | Next item that starts with it |

With the mouse, a click opens a menu; while one is open, pointing at another top-level item switches
to it. Only one menu is open at a time.

## CSS Classes

| Class | Description |
|-------|-------------|
| `gt-menu-bar` | The bar |
| `gt-menu-bar__start` / `gt-menu-bar__end` | Slots around the menus |
| `gt-menu-bar__menus` | The `role="menubar"` row |
| `gt-menu-bar__menu` | One menu (also `gt-overflow-menu`) |

Plain CSS (without the `gt-` prefix): `.menu-bar`, `.menu-bar__start`, `.menu-bar__menus`,
`.menu-bar__end`, around `.overflow-menu`.
