# Split Button

One main action, and a joined arrow that opens a menu with others like it. The two halves look like one
button, and have their own name, focus and disabled state.

## Demo

<SplitButtonDemo />

## When to use

- One action is right most of the time, and a few others belong with it: Publish, and Publish later

## When not to use

- No action is the main one: use [Overflow Menu](/vue/overflow-menu) with a `label`
- There are only two actions, and room for both: use two [Buttons](/vue/button)
- The others have nothing to do with the main one

## Installation

```ts
import { GTSplitButton } from '@grundtone/vue';
```

In Nuxt, `GTSplitButton` is auto-imported.

## Usage

```vue
<GTSplitButton
  menu-label="More ways to publish"
  :items="[
    { label: 'Publish later', value: 'later', icon: 'clock' },
    { label: 'Save as draft', value: 'draft', icon: 'file' },
  ]"
  @click="publish"
  @select="run($event.value)"
>
  Publish
</GTSplitButton>
```

`items` and `groups` are those of [Overflow Menu](/vue/overflow-menu#overflowmenuitem): icons, links,
hints and `danger` work here too. `groups` puts a line between the groups.

Say in `menu-label` what the menu is for. "More options" is the same for every such button on a page.

### Turning a half off

`disabled` is about the main button and `menu-disabled` about the menu. `loading` disables the main
button only; add `menu-disabled` when nothing else may be done meanwhile:

```vue
<GTSplitButton :items="items" :loading="saving" :menu-disabled="saving" @click="save">
  Save
</GTSplitButton>
```

### In a form

The main button is a `type="button"`. Attributes go to it, so `type="submit"` makes it send the form.

## Danish texts

The built-in text is English: `menu-label="Flere muligheder"`.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `OverflowMenuItem[]` | `[]` | The other actions |
| `groups` | `OverflowMenuGroup[]` | — | The other actions in groups; wins over `items` |
| `menuLabel` | `string` | `'More options'` | Accessible name of the arrow |
| `variant` | `'primary' \| 'secondary' \| 'outlined' \| 'negative'` | `'primary'` | Style of both halves |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size of both halves |
| `disabled` | `boolean` | `false` | The main button cannot be used |
| `menuDisabled` | `boolean` | `false` | The menu cannot be opened |
| `loading` | `boolean` | `false` | Disables the main button and shows a spinner |
| `raised` | `boolean` | `false` | Both halves stand up from the surface |
| `block` | `boolean` | `false` | As wide as its container |

`as` of [Button](/vue/button), and attributes such as `id` and `class`, go to the main button.

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `click` | `MouseEvent` | The main button was pressed |
| `select` | `OverflowMenuItem` | An action in the menu was chosen |

## Slots

| Slot | Description |
| --- | --- |
| `default` | What the main button shows |

## Accessibility

- Two buttons with a name each. The arrow has `aria-haspopup="menu"` and `aria-expanded`
- The keys in the menu are those of [Overflow Menu](/vue/overflow-menu#keyboard). Focus goes back to the
  arrow when the menu closes
