# Copy Box

Shows a value to copy and pass on, with a button that copies it: a new key, or an invitation's link.

## Demo

<CopyBoxDemo />

## When to use

- A value the reader needs somewhere else, above all one that is shown only once

## When not to use

- Code and commands: use [Code Block](/vue/code-block), which keeps the lines as they are
- The value is already on the page: use [Copy Button](/vue/copy-button)

## Installation

```ts
import { GTCopyBox } from '@grundtone/vue';
```

In Nuxt, `GTCopyBox` is auto-imported.

## Usage

```vue
<GTCopyBox
  heading="Copy your new key now. It is shown only once."
  :value="key"
  hint="Keep it on your server, where you keep other secrets."
/>
```

### In a modal

Point `initial-focus` at the button, so the value can be copied with Enter as soon as the modal
opens:

```vue
<GTModal v-model:open="open" title="Invitation ready" initial-focus=".gt-copy-box__button">
  <GTCopyBox heading="Send this link" :value="link" />
</GTModal>
```

When the box takes the place of a form in an open modal, call `focus()` once it is there:

```vue
<script setup>
const box = useTemplateRef('box');

async function create() {
  key.value = await createKey();
  await nextTick();
  box.value.focus();
}
</script>

<template>
  <GTCopyBox v-if="key" ref="box" heading="Your new key" :value="key" />
</template>
```

### When the browser refuses

Browsers offer the clipboard only on HTTPS and localhost, and can refuse there too. The box then
selects the value and shows `failedHint`, which stays until a copy succeeds or the value changes.

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTCopyBox
  :value="link"
  copy-text="Kopiér"
  copied-text="Kopieret"
  failed-text="Kunne ikke kopiere"
  failed-hint="Teksten er markeret. Kopiér den derfra."
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | **required** | The text to show and copy. Long values wrap |
| `heading` | `string` | — | Says what the value is |
| `hint` | `string` | — | A line below the value, e.g. where to keep it |
| `copyText` | `string` | `'Copy'` | Text of the button |
| `copiedText` | `string` | `'Copied'` | Button text for two seconds after a copy |
| `failedText` | `string` | `'Could not copy'` | Button text for two seconds when the browser refuses |
| `failedHint` | `string` | `'The text is selected. Copy it from there.'` | What to do when the browser refuses |
| `variant` | as [Button](/vue/button) | `'primary'` | Style of the button |

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `copied` | `string` | The value is on the clipboard |
| `failed` | `string` | The browser refused, or has no clipboard |

## Exposed

| Method | Description |
| --- | --- |
| `focus()` | Moves focus to the copy button |

## Accessibility

- `heading` describes the button, so a screen reader says what is copied
- The result and `failedHint` are read out through live regions (`role="status"`)
- One click on the value selects all of it

## CSS classes

| Class | Description |
| --- | --- |
| `gt-copy-box` | The box |
| `gt-copy-box__heading`, `gt-copy-box__hint`, `gt-copy-box__failed` | Lines of text |
| `gt-copy-box__row` | The value and the button |
| `gt-copy-box__value` | The value |
| `gt-copy-box__button` | The button |
