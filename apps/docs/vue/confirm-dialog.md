# Confirm Dialog

A small modal that asks the user to confirm or cancel an action. Built on [Modal](/vue/modal).

---

## Demo

<ConfirmDialogDemo />

---

## When to use

- Before a destructive or irreversible action (delete, revoke, publish)
- When the consequence of an action needs to be stated before it happens

## When not to use

- Routine actions that are easy to undo — act, then offer undo in a [Toast](/vue/toast)
- Forms or longer content — use [Modal](/vue/modal)

---

## Installation

```bash
pnpm add @grundtone/vue
```

## Usage

### Destructive action with async confirm

Confirm does **not** close the dialog. The parent closes it when the action is done, and binds `loading` while it runs.

```vue
<script setup>
  import { ref } from 'vue';
  const open = ref(false);
  const busy = ref(false);

  async function remove() {
    busy.value = true;
    await deleteProject();
    busy.value = false;
    open.value = false;
  }
</script>

<template>
  <GTButton variant="negative" @click="open = true">Delete project</GTButton>
  <GTConfirmDialog
    v-model:open="open"
    title="Delete project?"
    message="The project and all its versions are deleted. This cannot be undone."
    confirm-label="Delete"
    destructive
    :loading="busy"
    @confirm="remove"
  />
</template>
```

---

### Type a name to confirm

Bind `confirm-disabled` to keep the confirm button disabled until the content of the default slot is
right. Cancel, Escape and close keep working. `initial-focus` puts the focus in the field on open;
without it, the first focusable element gets it.

```vue
<script setup>
  import { ref } from 'vue';
  const props = defineProps({ projectName: String });
  const open = ref(false);
  const typed = ref('');
</script>

<template>
  <GTConfirmDialog
    v-model:open="open"
    title="Delete project?"
    message="The project and all its versions are deleted. This cannot be undone."
    confirm-label="Delete"
    destructive
    :confirm-disabled="typed !== props.projectName"
    initial-focus="input"
    @confirm="remove"
  >
    <GTInput v-model="typed" :label="`Type ${props.projectName} to confirm`" />
  </GTConfirmDialog>
</template>
```

Clear `typed` when the dialog closes, so the next one starts disabled.

---

### Window variant

The dialog takes the same `variant`, `transition`, `close-position`, `close-icon` and `title-align`
as [Modal](/vue/modal#window-variant), and follows the same
[defaults for every dialog](/vue/modal#dialog-defaults).

```vue
<GTConfirmDialog
  v-model:open="open"
  title="Delete project?"
  variant="window"
  close-position="start"
  title-align="center"
/>
```

---

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTConfirmDialog confirm-label="Bekræft" cancel-label="Annuller" close-label="Luk" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | **required** | Visibility (`v-model:open`) |
| `title` | `string` | **required** | Dialog title / question |
| `message` | `string` | — | Supporting text below the title (or use the default slot) |
| `confirmLabel` | `string` | `'Confirm'` | Confirm button label |
| `cancelLabel` | `string` | `'Cancel'` | Cancel button label |
| `closeLabel` | `string` | `'Close'` | Accessible name of the close button |
| `destructive` | `boolean` | `false` | Render the confirm button in the negative variant |
| `confirmDisabled` | `boolean` | `false` | Disables the confirm button, e.g. until a name is typed in the default slot |
| `loading` | `boolean` | `false` | Spinner on confirm; cancel is disabled while it runs |
| `variant` | `'default' \| 'window'` | `'default'` | As on [Modal](/vue/modal#props) |
| `transition` | `ModalTransition` | `'scale'` | As on [Modal](/vue/modal#transitions) |
| `closePosition` | `'start' \| 'end'` | `'end'` | Side of the close button (window variant) |
| `closeIcon` | `'cross' \| 'box'` | `'cross'` | Icon of the close button (window variant) |
| `titleAlign` | `'start' \| 'center'` | `'start'` | Title alignment (window variant) |
| `initialFocus` | `string` | — | Selector of the element to focus on open, as on [Modal](/vue/modal#props) |

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `confirm` | — | Confirm was clicked. The dialog stays open |
| `cancel` | — | Cancel, Escape or close was used. The dialog closes |
| `update:open` | `boolean` | Visibility changed |

## Slots

| Slot | Description |
| --- | --- |
| `default` | Extra content below `message` |

---

## Accessibility

- Inherits [Modal](/vue/modal)'s dialog semantics, focus trap and Escape handling
- With `confirmDisabled`, say in the content what is needed: a disabled button cannot be focused and does not explain itself
- State the consequence in `title` or `message`, and name the action on the button ("Delete", not "OK")
