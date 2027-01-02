# Overflow Menu

Dropdown menu for secondary actions and sorting. Triggered by a button with keyboard navigation support.

## Demo

<OverflowMenuDemo />

## Installation

```vue
<script setup>
import { GTOverflowMenu } from '@grundtone/vue';
</script>
```

In Nuxt, `GTOverflowMenu` is auto-imported.

## When to use

Use for extra functionality where space is limited. 3-10 items. Place to the right of text-based menu items.

Do not use for primary navigation or essential functions users must not miss.

For a panel with controls or text, use [Popover](/vue/popover). For the same actions on a right click, add a
[Context Menu](/vue/context-menu).

## Usage

### Actions menu

```vue
<GTOverflowMenu
  :items="[
    { label: 'Redigér', value: 'edit' },
    { label: 'Dupliker', value: 'duplicate' },
    { label: 'Slet', value: 'delete', danger: true },
  ]"
  @select="handleAction"
/>
```

### With label

```vue
<GTOverflowMenu
  label="Handlinger"
  :items="[...]"
  @select="handleAction"
/>
```

### Sorting

```vue
<GTOverflowMenu
  label="Sortér"
  align="left"
  :items="[
    { label: 'Nyeste først', value: 'newest', active: sort === 'newest' },
    { label: 'Ældste først', value: 'oldest', active: sort === 'oldest' },
  ]"
  @select="sort = $event.value"
/>
```

### Links

```vue
<GTOverflowMenu
  :items="[
    { label: 'Profil', href: '/profile' },
    { label: 'Indstillinger', href: '/settings' },
    { label: 'Log ud', href: '/logout', danger: true },
  ]"
/>
```

### Switcher (avatar, sub-line, current, unread dot)

Items can carry an avatar, a second line, a current mark and an unread dot. This makes the menu
work as a switcher between workspaces, organisations or places. Items without these fields render
exactly as before.

```vue
<GTOverflowMenu
  :label="current.label"
  align="left"
  :items="[
    {
      label: 'Lydhuset Sølv',
      value: 'studio',
      description: 'Studio 1 · Tenant',
      avatar: { name: 'Lydhuset Sølv', shape: 'square' },
      current: true,
    },
    {
      label: 'Lyskaster Scene',
      value: 'venue',
      description: 'Owner',
      avatar: { name: 'Lyskaster Scene', src: '/logos/venue.png' },
      dot: true,
    },
  ]"
  @select="switchTo($event.value)"
/>
```

- `current` sets `aria-current="true"` on the menu item and shows a check mark. The menu opens
  with focus on the current item.
- `description` is the item's accessible description (`aria-describedby`), so it is read once,
  after the label.
- `avatar` renders a decorative `GTAvatar` (size `sm`); the label already names the item.
- `dot` shows a dot with screen-reader text from the `dotLabel` prop (default `'new activity'`).
- `trigger-dot` on the menu also shows the dot on the closed trigger while any item has one, with
  `dotLabel` added to the trigger's accessible name. It is off by default.

### Custom trigger

The `#trigger` slot replaces the "⋯" content. The trigger stays the real `<button>` with
`aria-haspopup="menu"` and `aria-expanded`. Like `label`, the slot content names the button, so
`ariaLabel` is not applied; for an icon-only trigger give the icon a label.

```vue
<GTOverflowMenu :items="items">
  <template #trigger="{ open }">
    <GTAvatar name="Jesper Øland" size="xs" decorative />
    <span>Jesper Øland</span>
  </template>
</GTOverflowMenu>

<GTOverflowMenu :items="items">
  <template #trigger>
    <GTIcon name="settings" label="Indstillinger" />
  </template>
</GTOverflowMenu>
```

For a button with a menu joined to it, use [Split Button](/vue/split-button).

### Groups, icons and hints

`groups` takes `{ label?, items }[]`. Each group is a `role="group"` named by its visible label
(`aria-labelledby`); groups are separated by `role="separator"`. Arrow keys, Home and End move over
the items only. When `groups` has entries, `items` is ignored; `items` alone works as before.

Items take a leading `icon` (a GTIcon name, decorative) and a trailing `hint` (a count or a
shortcut). The hint is hidden from the item's name and read as its description; `hintLabel` gives
screen readers better words than the visible hint.

```vue
<GTOverflowMenu
  :groups="[
    {
      label: 'Konto',
      items: [
        { label: 'Profil', value: 'profile', icon: 'users' },
        { label: 'Indbakke', value: 'inbox', hint: '3', hintLabel: '3 ulæste' },
      ],
    },
    { items: [{ label: 'Log ud', value: 'logout', danger: true }] },
  ]"
/>
```

### Footer

The `#footer` slot renders under the items, outside `role="menu"` (the panel holds the menu and the
footer side by side), so it is not in the arrow-key order and its text can be selected and copied.
Clicking it does not close the menu.

```vue
<GTOverflowMenu :groups="groups">
  <template #footer>jesper.oeland@example.com · version 1.4.2</template>
</GTOverflowMenu>
```

### Checkable items

Set `checked` on items that are switched on and off. They become `role="menuitemcheckbox"` with
`aria-checked`, and the menu gets a check column so all labels line up. The menu does not change the
value; do that in `select`.

```vue
<GTOverflowMenu
  :items="[
    { label: 'Vis lineal', value: 'ruler', checked: showRuler },
    { label: 'Nulstil visning', value: 'reset' },
  ]"
  @select="$event.value === 'ruler' && (showRuler = !showRuler)"
/>
```

### Controlled open state

Without `open` the menu keeps its own state. Bind `v-model:open` to open or close it from outside,
or to know when it is open. `update:open` is emitted in both cases.

```vue
<GTOverflowMenu v-model:open="menuOpen" :items="items" />
```

With `:open` alone the menu only asks: it stays as it is until the parent changes the value. When
the parent closes the menu while focus is on an item, focus goes back to the trigger.

### Placement

The menu opens under the trigger. It opens above it when the trigger is low in the window, or when
the window or a panel that scrolls ends before the menu does and there is room above.

A box that scrolls, such as a [table](/vue/table), does not cut the menu off. When the menu has no room
in it, it is shown over the page, follows its trigger, and closes if the trigger is scrolled out of the
box. This uses the browser's `popover`; without it the menu stays in the box.

### Links that navigate

Items with `href` are real links: they navigate (including `target`, `rel` and `mailto:`) and still
emit `select`. Only items without `href` have the click default prevented. With
`target="_blank"` and no `rel`, `rel="noopener noreferrer"` is set. Space activates a link item, as
Enter does.

```vue
<GTOverflowMenu
  :items="[
    { label: 'Hjælp', href: 'https://example.com/help', target: '_blank' },
    { label: 'Skriv til support', href: 'mailto:support@example.com' },
  ]"
/>
```

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTOverflowMenu aria-label="Flere muligheder" dot-label="ny aktivitet" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` | `boolean` | — | Open state (`v-model:open`). Omit it for a menu that keeps its own state |
| `items` | `OverflowMenuItem[]` | `[]` | Menu items (ignored when `groups` has entries) |
| `groups` | `OverflowMenuGroup[]` | — | Grouped items `{ label?, items }[]` |
| `label` | `string` | — | Trigger label (icon-only if omitted) |
| `disabled` | `boolean` | `false` | The trigger cannot be used. An open menu closes |
| `triggerClass` | `string` | — | Classes on the trigger in place of its own look, e.g. those of a button |
| `align` | `'left' \| 'right'` | `'right'` | Side of the trigger the panel lines up with. When there is no room for it there, it uses the other side |
| `ariaLabel` | `string` | `'More options'` | Screen reader label for trigger |
| `dotLabel` | `string` | `'new activity'` | Screen reader text for the dot on an item and on the trigger |
| `triggerDot` | `boolean` | `false` | Also show the dot on the closed trigger while any item has one |
| `triggerRole` | `'menuitem'` | — | For a menu inside a `role="menubar"`; [`GTMenuBar`](/vue/menu-bar) sets it |
| `triggerTabindex` | `number` | — | Tab index of the trigger, for a widget with one tab stop |

### OverflowMenuItem

| Property | Type | Description |
|----------|------|-------------|
| `label` | `string` | Display text |
| `value` | `string` | Emitted on select |
| `href` | `string` | Renders as link |
| `danger` | `boolean` | Destructive styling |
| `disabled` | `boolean` | Disabled state |
| `active` | `boolean` | Checkmark (sort menus) |
| `checked` | `boolean` | On/off item: `menuitemcheckbox`, `aria-checked`, check mark (not with `href`) |
| `description` | `string` | Second line under the label |
| `avatar` | `{ name?, initials?, src?, shape? }` | Avatar before the label (GTAvatar, decorative) |
| `current` | `boolean` | Current choice: check mark and `aria-current="true"` |
| `dot` | `boolean` | Unread / new-activity dot with screen-reader text |
| `icon` | `string` | Leading GTIcon name (decorative) |
| `hint` | `string` | Trailing text (count, shortcut), read as the description |
| `hintLabel` | `string` | Screen-reader text for the hint |
| `target` | `string` | Link target (href items) |
| `rel` | `string` | Link rel; `noopener noreferrer` by default with `_blank` |

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `trigger` | `{ open }` | Trigger content (the trigger stays the button) |
| `footer` | — | Non-interactive content under the items, outside the menu |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `select` | `OverflowMenuItem` | Emitted when an item is selected |
| `update:open` | `boolean` | The menu opens or closes (`v-model:open`) |

## Keyboard

- **Enter/Space**: Open menu, select item
- **Arrow Down/Up**: On the closed trigger, open on the first/last item. In the menu, navigate items
- **Home/End**: First/last item
- **A letter**: Next item that starts with it
- **Escape**: Close menu, return focus to trigger. An open menu keeps Escape to itself, so a modal
  around it stays open

## Accessibility

- `aria-haspopup="menu"` and `aria-expanded` on trigger
- `role="menu"` on panel (on the inner menu when there is a footer), labelled by the trigger;
  `role="menuitem"` on items, list markup has `role="none"`
- Groups: `role="group"` + `aria-labelledby` to the visible label; `role="separator"` between
- Focus trapped in menu, restored on close

See [Overflow Menu (Design System)](/web/c-overflow-menu) for full CSS reference.
