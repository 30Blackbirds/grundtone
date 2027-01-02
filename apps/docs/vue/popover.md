# Popover

A button that opens a small panel next to it. The panel holds anything: a short form, filters, an
explanation with a link.

## Demo

<PopoverDemo />

## When to use

- A few controls that belong to one thing on the page, and that need not be seen all the time
- More about something, when the text has links or is too long for a [Tooltip](/vue/tooltip)

## When not to use

- A list of actions: use [Overflow Menu](/vue/overflow-menu)
- Something one must answer before going on, or a long form: use [Modal](/vue/modal)
- A few words about a button: use [Tooltip](/vue/tooltip)

## Installation

```ts
import { GTPopover } from '@grundtone/vue';
```

In Nuxt, `GTPopover` is auto-imported.

## Usage

```vue
<GTPopover label="Rename">
  <template #default="{ close }">
    <form @submit.prevent="save(); close()">
      <GTInput v-model="name" label="Name" />
      <GTButton type="submit">Save</GTButton>
    </form>
  </template>
</GTPopover>
```

### The trigger

It looks like a [Button](/vue/button), with the same `variant` and `size`. Attributes go to it. Give it
a name when it shows an icon alone:

```vue
<GTPopover aria-label="Filter">
  <template #trigger><GTIcon name="settings" size="sm" /></template>
  …
</GTPopover>
```

`trigger-class` replaces the look of a button with your own.

### Opening it yourself

Without `open` the popover keeps its own state. With `v-model:open` you have it too:

```vue
<GTPopover v-model:open="isOpen" label="Filter">…</GTPopover>
```

### Where it goes

Below the trigger, and lined up with its left side. `position="top"` and `align` change that. It goes to
the other side when there is no room, and stays in the window. It lies over everything else, also when
the trigger is in a table or panel that scrolls.

It also lies over a [Modal](/vue/modal). Close it before you open one from it.

### Width

As wide as what it holds, and 20rem at most. Two custom properties change the panel:

| Property | Default |
| --- | --- |
| `--gt-popover-width` | `20rem` |
| `--gt-popover-padding` | `var(--space-md)` |

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Whether the panel is open (`v-model:open`). Optional |
| `label` | `string` | — | Text of the trigger |
| `panelLabel` | `string` | The name of the trigger | Accessible name of the panel |
| `disabled` | `boolean` | `false` | The trigger cannot be used. An open panel closes |
| `variant` | `'primary' \| 'secondary' \| 'outlined' \| 'negative'` | `'outlined'` | Style of the trigger |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size of the trigger |
| `triggerClass` | `string` | — | Classes on the trigger in place of the look of a button |
| `position` | `'top' \| 'bottom'` | `'bottom'` | Side the panel opens to |
| `align` | `'left' \| 'center' \| 'right'` | `'left'` | Where the panel lines up with the trigger |
| `initialFocus` | `string` | — | Selector of what takes focus on opening |

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `boolean` | The panel opened or closed |

## Slots

| Slot | Props | Description |
| --- | --- | --- |
| `default` | `{ close }` | What the panel holds. `close()` closes it |
| `trigger` | `{ open }` | What the trigger shows, in place of `label` |

## Accessibility

- The panel is a `role="dialog"` that leaves the rest of the page usable. The trigger has
  `aria-haspopup="dialog"` and `aria-expanded`
- Focus moves to the first control in the panel, or to the panel when it has none
- <kbd>Escape</kbd> and a click outside close it. <kbd>Escape</kbd> closes the popover alone, not a
  modal around it
- <kbd>Tab</kbd> past the last control leaves the panel, which then closes
- Focus goes back to the trigger when the panel closes, unless you moved it yourself
