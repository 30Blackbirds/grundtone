# Copy Button

A button that copies a text and says how it went.

## Demo

<CopyButtonDemo />

## When to use

- Next to a value that is already on the page, e.g. a link or an id

## When not to use

- The value should be shown together with the button: use [Copy Box](/vue/copy-box)
- Code with a copy button: use [Code Block](/vue/code-block)

## Installation

```ts
import { GTCopyButton } from '@grundtone/vue';
```

In Nuxt, `GTCopyButton` is auto-imported.

## Usage

```vue
<GTCopyButton :value="link" copy-text="Copy link" />
```

### When the browser refuses

Browsers offer the clipboard only on HTTPS and localhost, and can refuse there too. The button then
says "Could not copy" and emits `failed`:

```vue
<GTCopyButton :value="link" @failed="showLink = true" />
```

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTCopyButton :value="link" copy-text="Kopiér" copied-text="Kopieret" failed-text="Kunne ikke kopiere" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | **required** | The text to copy |
| `copyText` | `string` | `'Copy'` | Text of the button |
| `copiedText` | `string` | `'Copied'` | Text for two seconds after a copy |
| `failedText` | `string` | `'Could not copy'` | Text for two seconds when the browser refuses |
| `variant` | as [Button](/vue/button) | `'outlined'` | Style of the button |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size of the button |

Other attributes, such as `id`, `class` and `disabled`, go to the button. A new `value` puts the
text back to `copyText` at once.

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `copied` | `string` | The value is on the clipboard |
| `failed` | `string` | The browser refused, or has no clipboard |

## Exposed

| Method | Description |
| --- | --- |
| `focus()` | Moves focus to the button |

## Accessibility

- The result is read out through a live region (`role="status"`), and focus stays on the button
- Say what is copied, in `copyText` or with `aria-describedby`, when the page has several of them

## CSS classes

| Class | Description |
| --- | --- |
| `gt-copy-button` | Wrapper around the button |

The button itself has the classes of [Button](/vue/button).
