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
      label: 'North Studio',
      value: 'north',
      description: 'Studio 1 · Tenant',
      avatar: { name: 'North Studio', shape: 'square' },
      current: true,
    },
    {
      label: 'Harbour Hall',
      value: 'harbour',
      description: 'Owner',
      avatar: { name: 'Harbour Hall', src: '/logos/harbour.png' },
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
- `dot` shows a dot with screen-reader text from the `dotLabel` prop (default `'ny aktivitet'`).

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `OverflowMenuItem[]` | — | Menu items (required) |
| `label` | `string` | — | Trigger label (icon-only if omitted) |
| `align` | `'left' \| 'right'` | `'right'` | Panel alignment |
| `ariaLabel` | `string` | `'Flere muligheder'` | Screen reader label for trigger |
| `dotLabel` | `string` | `'ny aktivitet'` | Screen reader text for an item's dot |

### OverflowMenuItem

| Property | Type | Description |
|----------|------|-------------|
| `label` | `string` | Display text |
| `value` | `string` | Emitted on select |
| `href` | `string` | Renders as link |
| `danger` | `boolean` | Destructive styling |
| `disabled` | `boolean` | Disabled state |
| `active` | `boolean` | Checkmark (sort menus) |
| `description` | `string` | Second line under the label |
| `avatar` | `{ name?, initials?, src?, shape? }` | Avatar before the label (GTAvatar, decorative) |
| `current` | `boolean` | Current choice: check mark and `aria-current="true"` |
| `dot` | `boolean` | Unread / new-activity dot with screen-reader text |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `select` | `OverflowMenuItem` | Emitted when an item is selected |

## Keyboard

- **Enter/Space**: Open menu, select item
- **Arrow Down/Up**: Navigate items
- **Home/End**: First/last item
- **Escape**: Close menu, return focus to trigger

## Accessibility

- `aria-haspopup="menu"` and `aria-expanded` on trigger
- `role="menu"` on panel, `role="menuitem"` on items
- Focus trapped in menu, restored on close

See [Overflow Menu (Design System)](/web/c-overflow-menu) for full CSS reference.
