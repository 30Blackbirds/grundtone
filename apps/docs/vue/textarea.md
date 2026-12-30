# Textarea

Multi-line text input with label, help text, error state, and optional character count.

## Demo

<TextareaDemo />

## Installation

```vue
<script setup>
import { GTTextarea } from '@grundtone/vue';
</script>
```

In Nuxt, `GTTextarea` is auto-imported.

## When to use

Use for unstructured text of more than 2 lines. Set `rows` to match expected input length.

Do not use for structured data or single-line input (use GTInput).

## Usage

### Basic

```vue
<GTTextarea v-model="comment" label="Kommentar" placeholder="Skriv her..." />
```

### With character limit

```vue
<GTTextarea v-model="text" label="Beskrivelse" :max-chars="200" />
```

Shows remaining characters. When over limit, counter turns red but input is NOT blocked.
An emoji counts as one character, and screen readers hear the count when the typing pauses, as in
[Input](/vue/input#count).

The counter is English by default; `counterText` and `overLimitText` set it in your language:

```vue
<GTTextarea v-model="text" :max-chars="200" :counter-text="n => `${n} tegn tilbage`" />
```

### Error state

```vue
<GTTextarea v-model="text" label="Begrundelse" error-text="Feltet er påkrævet" />
```

### Custom rows

```vue
<GTTextarea v-model="text" label="Detaljer" :rows="8" />
```

### Suggestions while writing {#suggestions}

With `suggestions`, writing `@` opens a list to choose from, for example the people one can mention:

```vue
<script setup>
const people = [
  { value: 'u1', label: 'Debbie Harry', description: 'Vocals' },
  { value: 'u2', label: 'Clem Burke', description: 'Drums' },
];
const mentioned = ref([]);
</script>

<template>
  <GTTextarea
    v-model="comment"
    label="Comment"
    :suggestions="people"
    suggestions-label="People you can mention"
    @select="person => mentioned.push(person.value)"
  />
</template>
```

- The list narrows to labels with a word that starts with what is written after `@`. In the middle of a
  word, as in a mail address, `@` does not open it.
- The chosen label is put into the text after the `@`, followed by a space. `select` gives you the
  whole suggestion. The text holds only the label, so keep the `value` yourself if you need it.
- The list opens above the text when there is no room below, and becomes lower when neither side has room
  for all of it. The active option follows the arrow keys and the mouse.
- `trigger` sets another sign, such as `#`.
- The `suggestion` slot draws one row, for example with an [avatar](/vue/avatar):

```vue
<GTTextarea v-model="comment" label="Comment" :suggestions="people">
  <template #suggestion="{ suggestion }">{{ suggestion.label }}</template>
</GTTextarea>
```

To send with Enter, listen for `keydown` and leave the event when the list has used it:
`if (event.defaultPrevented) return;`.

### Other attributes {#attributes}

Attributes that are not props, such as `maxlength`, `spellcheck`, `autocomplete` and `aria-*`, go to the
`<textarea>`. `class`, `style`, `hidden`, `inert` and `data-*` stay on the element around the whole
field, and so do event listeners. An `aria-describedby` is added to the field's own.
An `aria-invalid` marks the field for screen readers; `errorText` marks it for
everyone and wins.

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTTextarea :max-chars="200" :counter-text="n => `${n} tegn tilbage`" :over-limit-text="n => `${n} tegn for meget`" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string` | `''` | Bound value (v-model) |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size, as [GTInput](/vue/input) |
| `label` | `string` | — | Visible label |
| `helpText` | `string` | — | Help text |
| `errorText` | `string` | — | Error message (replaces helpText) |
| `placeholder` | `string` | — | Placeholder text |
| `required` | `boolean` | `false` | Required field; puts a star after the label |
| `disabled` | `boolean` | `false` | Disabled state |
| `readonly` | `boolean` | `false` | Readonly state |
| `rows` | `number` | `4` | Visible rows |
| `maxChars` | `number` | — | Max characters (shows counter) |
| `counterText` | `(remaining, max) => string` | `'N characters remaining'` | Counter text |
| `overLimitText` | `(over, max) => string` | `'N characters over the limit'` | Counter text over the limit |
| `name` | `string` | — | HTML name |
| `id` | `string` | auto | HTML id |
| `block` | `boolean` | `false` | Full-width |
| `suggestions` | `AutocompleteSuggestion[]` | — | `{ value, label, description? }` to choose from after `trigger` |
| `trigger` | `string` | `'@'` | What opens the list, and stands before the chosen one |
| `suggestionsLabel` | `string` | `'Suggestions'` | Accessible name of the list |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string` | Input change |
| `focus` | `FocusEvent` | Focus |
| `blur` | `FocusEvent` | Blur |
| `select` | `AutocompleteSuggestion` | A suggestion was chosen |

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `suggestion` | `{ suggestion }` | One row of the list. Default the label and the description |

## Accessibility

- Label associated via `for`/`id`
- `aria-invalid` on error or over-limit
- `aria-describedby` for help/error text
- `aria-required` when required
- Character count uses `aria-live="polite"`
- Suggestions: the focus stays in the text. Arrow keys choose, Enter and Tab put the name in, Escape
  closes the list and not a dialog around it. Shift+Enter is still a new line

See [Textarea (Design System)](/web/c-textarea) for full CSS reference.
