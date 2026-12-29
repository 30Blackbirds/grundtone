# Tag Input

A field for a list of short values: codes, keywords, email addresses. Each value becomes a tag that
can be removed. Values are typed or pasted, checked one by one, and keep the order they were added in.

## Demo

<TagInputDemo />

## Installation

```vue
<script setup>
import { GTTagInput } from '@grundtone/vue';
</script>
```

In Nuxt, `GTTagInput` is auto-imported.

## When to use

- The number of values is open, and people may write values you do not know
- Values are often pasted from somewhere else

## When not to use

- A few fixed options — use [Checkbox Group](/vue/checkbox-group)
- One value with suggestions — use [Autocomplete](/vue/autocomplete)
- Showing or filtering by tags — use [Tag](/vue/tag)
- The order is changed often, or only things that exist can be chosen — use [Item Picker](/vue/item-picker)

## Usage

```vue
<script setup>
import { ref } from 'vue';

const languages = ref(['da']);

const check = code =>
  /^[a-z]{2}(-[A-Z]{2})?$/.test(code) ? undefined : `${code} is not a language code`;
</script>

<template>
  <GTTagInput
    v-model="languages"
    label="Languages"
    help-text="Write a code and press Enter"
    :validate="check"
    :max="50"
  />
</template>
```

### How values are added

- **Enter** or a comma adds what is typed. Leaving the field adds it too, so that it is not lost on
  the way to the save button.
- Pasted text is split at commas, semicolons, tabs and new lines: `da, en` gives two values. Pass
  `separator` to split elsewhere.
- Spaces around a value are removed. A value that is there already is not added again; upper and lower
  case count as different.
- A value that `validate` returns a text for is not added. It stays in the field with the text as its
  error, and the right ones from the same paste are added. The same goes for values above `max`.

`validate` and `max` apply to what is added in the field. Check the whole list again where you save it.

### With a save button

What is refused is not in the value, so a form that saves only the value would leave it out without a
word. `v-model:text` holds what is in the field and not a value yet. Do not save while it is not empty:

```vue
<GTTagInput v-model="languages" v-model:text="unsaved" label="Languages" :validate="check" />
<GTButton @click="unsaved || save()">Save</GTButton>
```

A click on the button leaves the field first, so text that is right has become a value by then. The
field shows the error itself, which moves what is below it. Keep the button where it does not move, such
as in the footer of a modal, or the first click can miss it. Set `unsaved` to `''` to empty the field.

### Suggestions

```vue
<GTTagInput v-model="bands" label="Line-up" :suggestions="[{ value: 'b1', label: 'The Ravens' }]" />
```

Suggestions match on `value` and `label` while typing. The `value` is what is added and shown in the
tag. Values outside the list are still accepted; refuse them in `validate` if they must not be.

### In a form

With a `name`, every value is sent under that name, as checkboxes are. Enter adds while there is text
in the field, and submits the form when it is empty.

### Other attributes {#attributes}

Attributes that are not props, such as `maxlength`, `inputmode`, `autocapitalize` and `aria-*`, go to
the input. `class`, `style`, `hidden`, `inert`, `data-*` and event listeners stay on the element
around the whole field. An `aria-describedby` is added to the field's own. An `aria-label` or
`aria-labelledby` also names the list of values and the suggestions, and a `form` reaches the values
that are sent. An `aria-invalid` marks the field for screen readers; `errorText` marks it for everyone
and wins.

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTTagInput
  :remove-label="value => `Fjern ${value}`"
  :added-text="values => `Tilføjet: ${values.join(', ')}`"
  :removed-text="value => `Fjernet: ${value}`"
  :duplicate-text="value => `${value} er allerede tilføjet`"
  :max-text="max => `Højst ${max}`"
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | `string[]` | `[]` | The values (v-model), in order |
| `text` | `string` | `''` | What is in the field and not a value yet (v-model:text) |
| `validate` | `(value: string) => string \| undefined` | — | Returns the error text for a wrong value |
| `max` | `number` | — | The most values the field takes |
| `separator` | `RegExp` | comma, semicolon, tab, new line | What separates values in typed and pasted text |
| `suggestions` | `AutocompleteSuggestion[]` | `[]` | Suggestions while typing |
| `label` | `string` | — | Visible label |
| `helpText` | `string` | — | Help text |
| `errorText` | `string` | — | Error message; shown instead of the field's own |
| `placeholder` | `string` | — | Placeholder while there are no values |
| `required` | `boolean` | `false` | At least one value is required; puts a star after the label |
| `disabled` | `boolean` | `false` | Disabled state |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size preset |
| `shape` | `'pill' \| 'square'` | `'pill'` | Corner shape of the tags |
| `name` | `string` | — | Name in a form; each value is sent under it |
| `id` | `string` | auto | HTML `id` of the input |
| `removeLabel` | `(value) => string` | `'Remove …'` | Accessible name of a remove button |
| `addedText` | `(values) => string` | `'Added …'` | Said when values are added |
| `removedText` | `(value) => string` | `'Removed …'` | Said when a value is removed |
| `duplicateText` | `(value) => string` | `'… is already added'` | Said when a value is there already |
| `maxText` | `(max) => string` | `'At most …'` | Error when there is no room for more |

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `string[]` | A value was added or removed |
| `update:text` | `string` | What is typed or refused changed; `''` when nothing is left |
| `focus` | `FocusEvent` | The field was entered |
| `blur` | `FocusEvent` | The field was left, after what was typed is added |

## Accessibility

- The values are a list, and each remove button names its value
- Keyboard: Tab goes through the remove buttons to the input. Backspace in an empty input removes the
  last value, once per press
- When a value is removed, focus moves to the next one, or to the input
- Added, removed and repeated values are announced; errors are announced and tied to the input
- With suggestions the input is a `combobox`: arrow keys choose, Enter adds, Escape closes the list
