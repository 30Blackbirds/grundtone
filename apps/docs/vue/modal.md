# Modal

Overlay dialog for confirmations, destructive actions, and critical decisions. Forces user focus while the rest of the page is deactivated.

## Demo

<ModalDemo />

## Installation

```vue
<script setup>
import { GTModal } from '@grundtone/vue';
</script>
```

In Nuxt, `GTModal` is auto-imported.

## When to use

Use a modal when the user must see and respond to specific content before continuing.

Do not use for page content, long text, multi-field forms, or as a default pattern. Keep content short — no scrolling inside the modal.

## Usage

### Standard

```vue
<script setup>
import { ref } from 'vue';
const showModal = ref(false);
</script>

<template>
  <GTButton @click="showModal = true">Åbn modal</GTButton>

  <GTModal v-model:open="showModal" title="Bekræft handling">
    <p>Er du sikker på at du vil fortsætte?</p>
    <template #footer>
      <GTButton variant="outlined" size="sm" @click="showModal = false">Annuller</GTButton>
      <GTButton variant="primary" size="sm" @click="showModal = false">Bekræft</GTButton>
    </template>
  </GTModal>
</template>
```

### Persistent (kræver handling)

Cannot be closed with Escape, backdrop click, or close button. User must click an action button.

```vue
<GTModal v-model:open="showDelete" title="Slet konto?" persistent>
  <p>Denne handling kan ikke fortrydes.</p>
  <template #footer>
    <GTButton variant="outlined" size="sm" @click="showDelete = false">Annuller</GTButton>
    <GTButton variant="negative" size="sm" @click="deleteAccount">Slet konto</GTButton>
  </template>
</GTModal>
```

### Window variant

Same frame and title bar as `GTCard variant="window"`: the title sits in a title bar with the
close button, the dialog gets `--border-width-medium` + `--color-border-strong`, `--shadow-hard` and
`--radius-lg`, and the body is normal body text. Card and modal share the same SCSS mixins
(`window-frame`, `window-titlebar`, `window-title`), so a theme restyles both through tokens.

```vue
<GTModal v-model:open="show" title="Indstillinger" variant="window">
  <template #titlebar>
    <GTKbd keys="esc" size="sm" />
  </template>
  <p>Indhold</p>
</GTModal>
```

The `#titlebar` slot adds content between the title and the close button (e.g. a key hint). It
works in both variants.

#### Title bar options

These apply to `variant="window"` only.

```vue
<GTModal
  v-model:open="show"
  title="Settings"
  variant="window"
  close-position="start"
  title-align="center"
/>
```

- `close-position="start"` puts the close button before the title, also in the tab order.
- `title-align="center"` centres the title in the whole bar. The `#titlebar` slot then sits on the
  side opposite the close button.
- `close-icon="box"` draws the close button as an empty square box instead of a cross.
  `--titlebar-close-size` (default `0.75rem`) sets the side of the box. The button keeps its
  `closeLabel`, its focus ring and a target of at least 24 by 24 px.
- `--titlebar-height` (default `2.5rem`) sets the minimum height of the bar. Window cards use it too.

For striped title bars, see [Colors](/web/colors#desk-and-window-title-bar).

Modals render in `<body>`, outside your app's root. Put `.window-striped`, `--titlebar-*` and
`--rise-*` on `<html>` or `<body>` for them to reach a modal.

### Defaults for every dialog {#dialog-defaults}

Set the look and the close label once, and every `GTModal`, `GTConfirmDialog` and `GTCommandPalette` uses it. A prop on a
dialog still wins.

```ts
// main.ts: the whole app
import { GT_DIALOG_DEFAULTS_KEY } from '@grundtone/vue';

app.provide(GT_DIALOG_DEFAULTS_KEY, {
  variant: 'window',
  closePosition: 'start',
  titleAlign: 'center',
  transition: 'rise',
  closeLabel: 'Luk',
});
```

```vue
<!-- or for the components below this one -->
<script setup>
import { provideDialogDefaults } from '@grundtone/vue';

provideDialogDefaults({ variant: 'window' });
</script>
```

In Nuxt, set the `dialogDefaults` [module option](/vue/nuxt#dialog-defaults) instead.

A nested provider replaces the outer one; the two are not merged. Pass a `reactive()` object to
change the defaults while the app runs.

### Sizes

```vue
<GTModal size="sm" ... />   <!-- 24rem -->
<GTModal size="md" ... />   <!-- 32rem, default (the previous fixed width) -->
<GTModal size="lg" ... />   <!-- 48rem -->
<GTModal size="full" ... /> <!-- the viewport minus the backdrop padding (--space-lg) -->
```

The dialog never grows past the viewport: header and footer stay, the body scrolls.

### Stacked modals

A modal opened from another modal works as expected: Escape closes the topmost one only. When a
modal handles Escape it stops the event, so layers underneath (another modal, a drawer, a document
listener) do not close on the same press. A persistent modal also keeps Escape to itself.

### Initial focus

Focus goes to the dialog itself as soon as it opens, so Escape works at once, and a frame later to
the first focusable element. When that is a text field, it has the focus at once, so nothing written is
lost. `initial-focus` picks another element, with a CSS selector inside the dialog, e.g. a search field
after the close button:

```vue
<GTModal v-model:open="show" title="Søg" initial-focus="#search">
  <input id="search" type="search" />
</GTModal>
```

When your own code has moved focus to something in the dialog by then, it stays there.

### Transitions

```vue
<GTModal transition="fade" ... />
<GTModal transition="scale" ... />      <!-- default -->
<GTModal transition="slide-up" ... />   <!-- bottom sheet feel -->
<GTModal transition="slide-down" ... />
<GTModal transition="slide-right" ... />
<GTModal transition="rise" ... />       <!-- moves up a little, fades out -->
<GTModal transition="none" ... />
```

`rise` uses the same tokens as [`.animate-rise`](/web/transitions#enter-animation):
`--rise-distance` (default `var(--space-sm)`) and `--rise-duration` (default
`var(--duration-base)`). All transitions are off under `prefers-reduced-motion: reduce`.

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTModal title="Indstillinger" close-label="Luk" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` | `boolean` | **required** | Controls visibility (`v-model:open`) |
| `title` | `string` | — | Dialog title (required) |
| `persistent` | `boolean` | `false` | Only closeable via action buttons |
| `transition` | `ModalTransition` | `'scale'` | Enter/exit animation |
| `ariaLabel` | `string` | — | Screen reader label (defaults to title) |
| `closeLabel` | `string` | `'Close'` | Accessible label of the close button |
| `variant` | `'default' \| 'window'` | `'default'` | `window`: title bar, strong border, hard shadow |
| `closePosition` | `'start' \| 'end'` | `'end'` | Side of the close button (window variant) |
| `closeIcon` | `'cross' \| 'box'` | `'cross'` | Cross or empty square box in the close button (window variant) |
| `titleAlign` | `'start' \| 'center'` | `'start'` | Title alignment (window variant) |
| `size` | `'sm' \| 'md' \| 'lg' \| 'full'` | `'md'` | Dialog width |
| `initialFocus` | `string` | — | Selector of the element to focus on open |

The defaults of `variant`, `transition`, `closePosition`, `closeIcon` and `titleAlign` can be changed
for [every dialog](#dialog-defaults).

### ModalTransition

`'fade' | 'scale' | 'slide-up' | 'slide-down' | 'slide-right' | 'rise' | 'none'`

## Slots

| Slot | Description |
|------|-------------|
| `default` | Modal body content |
| `footer` | Action buttons |
| `titlebar` | Extra title-bar content between the title and the close button |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:open` | `boolean` | v-model binding |
| `close` | — | Emitted when modal closes |

## Behavior

- **Focus trap**: Tab/Shift+Tab cycles within the modal. The dialog has `tabindex="-1"`, so a click
  on text in it, or on a button in Safari, keeps focus inside and Escape keeps working
- **Toasts**: while toasts are shown, Tab goes on from the modal to their buttons and back. A toast
  that goes away with focus in it hands focus back to the modal. On a phone the modal keeps clear of
  the toasts, so they do not cover its buttons
- **While closing**: a click during the closing animation reaches the page under the modal
- **Double-click**: the second click on a button that closes the modal reaches nothing. For half a
  second after the modal closes, a spot of 24 by 24 px is covered where the last click was. `GTConfirmDialog`,
  `GTDrawer` and `GTCommandPalette` do the same
- **Focus restore**: Focus returns to the trigger element on close
- **Scroll lock**: Body scroll disabled with scrollbar compensation
- **Escape**: Closes the modal (standard variant) and stops there, so stacked layers close one at
  a time
- **Open on mount**: A modal rendered with `open` already true gets its focus trap and scroll lock
  after mount
- **Backdrop click**: Closes the modal (standard variant)
- **Teleport**: Rendered in `<body>` for z-index isolation

## Accessibility

- `role="dialog"` with `aria-modal="true"` on the dialog
- `aria-labelledby` points to the title
- Focus trapped inside dialog
- Escape key closes (standard variant)
- Body scroll locked while open

## CSS Classes

| Class | Description |
|-------|-------------|
| `gt-modal` | Fixed backdrop overlay |
| `gt-modal__dialog` | Centered dialog container |
| `gt-modal__header` | Title + close button |
| `gt-modal__title` | Heading text |
| `gt-modal__close` | Close button |
| `gt-modal__close--box` | Empty square box (window variant) |
| `gt-modal__body` | Content area |
| `gt-modal__footer` | Action buttons |
| `gt-modal__dialog--sm` / `--md` / `--lg` / `--full` | Sizes |
| `gt-modal__dialog--window` | Window variant |
| `gt-modal__dialog--title-center` | Centred title (window variant) |
| `gt-modal__titlebar-actions` | `#titlebar` slot wrapper |

See [Modal (Design System)](/web/c-modal) for full CSS reference.
