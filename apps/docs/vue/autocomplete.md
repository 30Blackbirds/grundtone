# Autocomplete

Input field with dropdown suggestion list. Follows the ARIA combobox pattern for full keyboard and screen reader support.

---

## Demo

<AutocompleteDemo />

---

## When to use

- User needs to select from a large set of options (more than 15)
- Options can be filtered by typing
- Free text input combined with suggestions (e.g. search, address lookup)

## When not to use

- 5–15 fixed options — use [Select](/vue/select)
- Fewer than 5 options — use radio buttons
- A choice that is a thing of its own, such as a page, and not a text — use [Item Picker](/vue/item-picker)
- Multiple selections — use [Checkbox Group](/vue/checkbox-group), or [Tag Input](/vue/tag-input) for values people write

---

## Installation

```bash
pnpm add @grundtone/vue
```

## Usage

```vue
<script setup>
  import { ref } from 'vue';
  const query = ref('');
  const suggestions = ref([]);

  function onSearch(q) {
    suggestions.value = myData.filter(item =>
      item.label.toLowerCase().includes(q.toLowerCase())
    );
  }
</script>

<template>
  <GTAutocomplete
    v-model="query"
    :suggestions="suggestions"
    label="Search"
    placeholder="Type to search..."
    @search="onSearch"
    @select="handleSelect"
  />
</template>
```

---

### What a suggestion shows {#suggestion}

The `suggestion` slot draws one row, for example with a [status lamp](/vue/status-lamp) before the
title:

```vue
<GTAutocomplete v-model="query" :suggestions="pages" label="Page">
  <template #suggestion="{ suggestion }">
    <span style="display: flex; align-items: center; gap: 0.5rem">
      <GTStatusLamp :state="states[suggestion.value]" label="Status" label-hidden />
      <span>{{ suggestion.label }}</span>
    </span>
  </template>
</GTAutocomplete>
```

All text in the row, hidden text too, is what a screen reader reads for it. Keep links and buttons out:
the row itself is what one chooses.

### The active suggestion {#active}

A bar at its left edge marks it, so that it does not depend on colour alone. `--gt-autocomplete-bar`
sets the width, also for the lists in [Textarea](/vue/textarea) and [Tag Input](/vue/tag-input). Only
take it away if your theme shows the active row in another way than by a faint colour:

```css
:root {
  --gt-autocomplete-bar: 0px;
}
```

### Other attributes {#attributes}

Attributes that are not props, such as `maxlength`, `autofocus` and `aria-*`, go to the `<input>`.
`class`, `style`, `hidden`, `inert` and `data-*` stay on the element around the whole field, and so
do event listeners. An `aria-describedby` is added to the field's own.
An `aria-invalid` marks the field for screen readers; `errorText` marks it for
everyone and wins.
The browser's own list is off, as it would lie over the suggestions; `autocomplete` sets it if you
need it. The `role` and the `aria-*` that make the list work cannot be changed.

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTAutocomplete no-results-text="Ingen resultater" loading-text="Søger…" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | `string` | `''` | Input text (v-model) |
| `suggestions` | `AutocompleteSuggestion[]` | `[]` | Suggestion list |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size preset |
| `placeholder` | `string` | — | Placeholder text |
| `label` | `string` | — | Visible label |
| `helpText` | `string` | — | Help text |
| `errorText` | `string` | — | Error message |
| `required` | `boolean` | `false` | Required field; puts a star after the label |
| `disabled` | `boolean` | `false` | Disabled state |
| `loading` | `boolean` | `false` | Show loading indicator |
| `minChars` | `number` | `2` | Min chars before showing suggestions |
| `autoHighlight` | `boolean` | `false` | The first suggestion is active at once, so that Enter chooses it |
| `noResultsText` | `string` | `'No results'` | Empty state text |
| `loadingText` | `string` | `'Searching…'` | Text while loading |
| `name` | `string` | — | HTML `name` attribute of the input |
| `id` | `string` | auto | HTML `id` of the input |

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `string` | Input text changed |
| `search` | `string` | Debounced search query |
| `select` | `AutocompleteSuggestion` | Suggestion selected |
| `focus` | `FocusEvent` | The input gained focus |
| `blur` | `FocusEvent` | The input lost focus; not sent when a suggestion is chosen |

## Slots

| Slot | Scope | Description |
| --- | --- | --- |
| `suggestion` | `{ suggestion }` | One row of the list. Default the label and the description |

---

## Accessibility

- `role="combobox"` on input with `aria-expanded`, `aria-controls`, `aria-activedescendant`
- `role="listbox"` on dropdown, `role="option"` on each item
- Keyboard: Arrow up/down navigates, Enter selects, Escape closes. An arrow opens a closed list again
- Enter and the arrows are left to an input method (e.g. for Japanese) while it is in use
- `autocomplete="off"` to prevent browser interference
- Loading and empty states are `role="presentation"`

---

## Design system

The CSS-only version is documented in the [Design System — Autocomplete](/web/c-autocomplete) reference.
