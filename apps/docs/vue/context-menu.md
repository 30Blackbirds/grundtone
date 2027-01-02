# Context Menu

The menu that opens where you right-click. It takes the place of the browser's own menu on what it is
put around.

## Demo

<ContextMenuDemo />

## When to use

- A shortcut to the actions of a file, a row or a card, in a tool that people use all day

## When not to use

- As the only way to an action. Nobody can see that the menu is there, and it is hard to reach on a
  phone. Offer the same actions in an [Overflow Menu](/vue/overflow-menu) or as buttons
- On text that people want to copy, or links they want to open in a new tab: they lose the browser's menu

## Installation

```ts
import { GTContextMenu } from '@grundtone/vue';
```

In Nuxt, `GTContextMenu` is auto-imported.

## Usage

```vue
<GTContextMenu
  aria-label="Actions for the file"
  :items="[
    { label: 'Rename', value: 'rename', icon: 'pencil' },
    { label: 'Delete', value: 'delete', icon: 'trash', danger: true },
  ]"
  @select="run($event.value)"
>
  <FileCard />
</GTContextMenu>
```

`items` and `groups` are those of [Overflow Menu](/vue/overflow-menu#overflowmenuitem): icons, links,
hints, checks and `danger` work here too.

### One menu for a list or a table

Put it around the whole list. `open` tells what was pressed, before the menu shows, so you can set
`items` for that row:

```vue
<GTContextMenu :items="itemsFor(row)" @open="row = rowOf($event)">
  <GTTable :columns="columns" :rows="rows" />
</GTContextMenu>
```

`rowOf` is yours, for example `target.closest('tr')`.

### Where the browser keeps its menu

In text fields, where people paste and correct spelling, and everywhere when `disabled` is set.

## Danish texts

The built-in text is English: `aria-label="Handlinger"`.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `OverflowMenuItem[]` | `[]` | Menu items |
| `groups` | `OverflowMenuGroup[]` | — | Items in groups; wins over `items` |
| `ariaLabel` | `string` | `'Actions'` | Accessible name of the menu |
| `disabled` | `boolean` | `false` | Leaves the browser's own menu in place |
| `dotLabel` | `string` | `'new activity'` | Screen-reader text for the unread dot on an item |

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `open` | `HTMLElement` | About to open, with the element that was pressed |
| `close` | — | The menu closed |
| `select` | `OverflowMenuItem` | An item was chosen |

## Slots

| Slot | Description |
| --- | --- |
| `default` | What the menu is about |

## Keyboard and touch

| Input | Action |
| --- | --- |
| <kbd>Shift</kbd> <kbd>F10</kbd>, or the menu key | Opens the menu at what has focus |
| Hold a finger on it | Opens the menu there |
| <kbd>↑</kbd> <kbd>↓</kbd> <kbd>Home</kbd> <kbd>End</kbd>, or a letter | Moves in the menu |
| <kbd>Escape</kbd>, a click outside, or scrolling | Closes it |

The keyboard only reaches the menu when something in it can have focus, such as a link, a button or an
element with `tabindex="0"`.

## Accessibility

- A `role="menu"` with a name. Focus moves to the first item, and back when the menu closes
