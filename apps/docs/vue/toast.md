# Toast

Sonner-style toast notifications with countdown bar, stacking, and optional icons.

## Demo

<ToastDemo />

## Installation

```vue
<script setup>
import { GTToastContainer, useToast } from '@grundtone/vue';
</script>
```

In Nuxt, both are auto-imported.

## Usage

### Setup

Add `GTToastContainer` once in your app layout:

```vue
<template>
  <div>
    <RouterView />
    <GTToastContainer position="bottom-center" />
  </div>
</template>
```

### Show toasts

```vue
<script setup>
import { useToast } from '@grundtone/vue';

const toast = useToast();

toast.success('Din ansøgning er afsendt');
toast.error('Der opstod en fejl');
toast.warning('Advarsel', { description: 'Detaljer...' });
toast.info('Ny besked');
toast('Standard besked');
</script>
```

### With icon

```vue
toast.success('Gemt', { icon: 'check' });
toast.error('Fejl', { icon: 'close' });
```

### With an action

`action` puts one button in the toast, e.g. to undo. Pressing it removes the toast and calls `onClick`:

```vue
<script setup>
import { useToast } from '@grundtone/vue';

const toast = useToast();

function remove(grid) {
  const restore = grid.remove();
  toast('Deleted the grid and 2 components inside it', {
    duration: 10000,
    action: { label: 'Undo', onClick: restore },
  });
}
</script>
```

Give people time to read the text and reach the button: use a longer `duration` than the default five
seconds, or `0`. The countdown stands still while the pointer or focus is in the toast. A toast must
not be the only way to do something, since it goes away; keep Undo in a menu or on a shortcut too. The
button goes away with focus on it, and focus goes back to where it came from. Move it in `onClick` when
another place is better, for example what was restored.

### Persistent (no auto-hide)

```vue
toast.error('Kritisk fejl', { duration: 0 });
```

### Dismiss programmatically

```vue
const id = toast.info('Processing...');
// Later:
toast.dismiss(id);
toast.dismissAll();
```

## useToast API

| Method | Description |
|--------|-------------|
| `toast(message, options?)` | Default toast |
| `toast.success(message, options?)` | Success variant |
| `toast.warning(message, options?)` | Warning variant |
| `toast.error(message, options?)` | Error variant |
| `toast.info(message, options?)` | Info variant |
| `toast.dismiss(id)` | Remove specific toast |
| `toast.dismissAll()` | Remove all toasts |

### ToastOptions

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `description` | `string` | — | Secondary text |
| `icon` | `string` | — | Icon name from registry |
| `duration` | `number` | `5000` | ms (0 = persistent) |
| `dismissible` | `boolean` | `true` | Show close button |
| `closeLabel` | `string` | `'Close'` | Accessible label for this toast's close button |
| `action` | `{ label: string; onClick: () => void }` | — | A button in the toast (`ToastAction`) |

## GTToastContainer Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `position` | `ToastPosition` | `'bottom-center'` | Screen position |
| `visibleToasts` | `number` | `3` | Max visible before stacking |
| `richColors` | `boolean` | `false` | Filled variant backgrounds |
| `expand` | `boolean` | `false` | Always expanded (no stacking) |
| `closeLabel` | `string` | `'Close'` | Accessible label for every toast's close button, unless a toast sets its own |

## GTToast Props

`GTToastContainer` renders one `GTToast` per toast. Use `GTToast` on its own for a static message.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'success' \| 'warning' \| 'error' \| 'info'` | `'default'` | Toast variant |
| `message` | `string` | — | Main text (required) |
| `description` | `string` | — | Secondary text |
| `icon` | `string` | — | Icon name from the registry |
| `duration` | `number` | `5000` | Auto-dismiss time in ms (`0` = persistent) |
| `dismissible` | `boolean` | `true` | Show the close button |
| `rich` | `boolean` | `false` | Filled variant background |
| `index` | `number` | `0` | Position in the stack, used for the stacking transform |
| `closeLabel` | `string` | `'Close'` | Accessible label for the close button |
| `actionLabel` | `string` | — | Text of a button in the toast |

| Event | Payload | Description |
| --- | --- | --- |
| `dismiss` | — | The close button was clicked, or the duration ran out |
| `action` | — | The button with `actionLabel` was pressed; remove the toast yourself |

## Features

- **Stacking**: 3D scale effect, expand on hover
- **Countdown bar**: Visual timer, pauses on hover/focus
- **Keyboard**: with a [modal](/vue/modal) or modal [drawer](/vue/drawer) open, Tab goes from it to the
  buttons of the toasts and back. A toast that goes away hands focus back to where it came from
- **Phones**: below 640 px a toast is as wide as the screen. An open modal moves, and gets lower when
  it has to, so that its buttons stay in view. A drawer gets room at the end of what it scrolls
- **Reduced motion**: the countdown bar stands still, and the toast goes away after the same time.
  An app that switches off all animations with `!important` does not change that
- **Rich colors**: Optional filled backgrounds per variant
- **WCAG**: Correct aria-live per variant, timing adjustable

See [Toast (Design System)](/web/c-toast) for full CSS reference.

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTToast message="Gemt" close-label="Luk" />
```
