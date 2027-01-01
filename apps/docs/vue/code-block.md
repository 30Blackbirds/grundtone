# Code Block

Displays a snippet of code or text with an optional header and a copy button.

---

## Demo

<CodeBlockDemo />

---

## When to use

- Install commands, usage examples and configuration snippets in an application
- Any text the user is expected to copy exactly

## When not to use

- Inline code in running text — use `<code>`
- Editable code — use [Textarea](/vue/textarea)
- A key or a link to copy and pass on — use [Copy Box](/vue/copy-box)

---

## Installation

```bash
pnpm add @grundtone/vue
```

## Usage

```vue
<template>
  <GTCodeBlock code="pnpm add @grundtone/vue" language="bash" label="Install" />
</template>
```

### Without copy button

```vue
<template>
  <GTCodeBlock :code="json" language="json" :copyable="false" />
</template>
```

### Do something when it is copied

`copied` is emitted when the code is on the clipboard, and `failed` when the browser refused:

```vue
<GTCodeBlock code="pnpm add @grundtone/vue" @copied="markStepAsDone" />
```

### Long code

Set a height on the block, and the code scrolls below the header:

```vue
<GTCodeBlock :code="config" label="nuxt.config.ts" style="max-height: 20rem" />
```

A long label wraps, so the copy button stays in view.

### Text that is read, not run {#wrap}

With `wrap` long lines go to the next line instead of scrolling, for a prompt or a message to copy. Leave
it out for code, where a break could be read as part of it. What is copied is the same.

```vue
<GTCodeBlock :code="prompt" label="Prompt" wrap />
```

---

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTCodeBlock copy-label="Kopiér kode" copied-label="Kopieret" copy-text="Kopiér" copied-text="Kopieret!" failed-text="Kunne ikke kopiere" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | `string` | **required** | The code or text to display |
| `language` | `string` | — | Language label in the header (e.g. `bash`, `json`). It is a label; there is no syntax highlighting |
| `label` | `string` | — | Caption in the header (e.g. `Install`, `tokens.json`) |
| `copyable` | `boolean` | `true` | Show a copy-to-clipboard button |
| `wrap` | `boolean` | `false` | [Long lines wrap](#wrap) instead of scrolling |
| `copyLabel` | `string` | `'Copy code'` | Accessible label for the copy button |
| `copiedLabel` | `string` | `'Copied'` | Accessible label for the copy button after copying |
| `copyText` | `string` | `'Copy'` | Visible text of the copy button |
| `copiedText` | `string` | `'Copied!'` | Visible text of the copy button after copying |
| `failedText` | `string` | `'Could not copy'` | Text and accessible label of the copy button for two seconds when the browser refuses |

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `copied` | `string` | The code is on the clipboard |
| `failed` | `string` | The browser refused the clipboard |

The header renders when `label` or `language` is set, or when `copyable` is `true`.

---

## Accessibility

- The code is in the tab order, so long lines can be scrolled with the arrow keys
- The copy button is labelled "Copy code", and "Copied" for two seconds after a copy
- Copying uses `navigator.clipboard`, which needs a secure context (HTTPS or localhost). When the browser refuses, the button says so
