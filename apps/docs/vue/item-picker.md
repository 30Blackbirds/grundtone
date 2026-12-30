# Item Picker

A field where people choose something that exists already, such as a page, an artist or a product, by
searching for it. What is chosen is shown as a row with a Change button and a cross. With `multiple`
several can be chosen and put in order.

## Demo

<ItemPickerDemo />

## Installation

```vue
<script setup>
import { GTItemPicker } from '@grundtone/vue';
</script>
```

In Nuxt, `GTItemPicker` is auto-imported.

## When to use

- What is chosen has an identity of its own: you store an id, and show a title
- There are too many to list, so they are searched for
- Several are chosen, and their order matters

## When not to use

- The value is the text itself — use [Autocomplete](/vue/autocomplete)
- People may write values you do not know — use [Tag Input](/vue/tag-input)
- A few fixed options — use [Select](/vue/select) or [Checkbox Group](/vue/checkbox-group)

## Usage

`find` gets what is typed, and answers with what it found. It is called with an empty text when the
search is opened, so that there is something to choose before anything is typed.

```vue
<script setup>
import { ref } from 'vue';

const page = ref([]);

async function find(query) {
  const answer = await fetch(`/api/pages?limit=20&q=${encodeURIComponent(query)}`);
  if (!answer.ok) throw new Error(answer.statusText);
  const { pages, total } = await answer.json();
  return {
    items: pages.map(({ id, title, path }) => ({
      value: id,
      label: title,
      description: path,
    })),
    total,
  };
}
</script>

<template>
  <GTItemPicker v-model="page" label="Link" search-label="Search pages" :find="find" />
</template>
```

The field does the rest: it waits until the typing pauses, says that it is searching, and drops a slow
answer to an older question. When `find` throws, it shows `failedText` with a button that tries again.
Answer with a list alone when it holds everything. With a `total` that is higher than the number of
items, `moreText` says so under the results.

### One line {#compact}

With `compact` the search box is always there, without a button that opens it. The one that is chosen
stands in the box, and the cross empties it. Leaving the box without choosing puts the text back.
`mark-match` marks what was searched for:

```vue
<GTItemPicker v-model="page" label="Link" compact mark-match :find="find" />
```

With `multiple` the chosen ones are tags above the box. They cannot be put in order, so leave `compact`
out when the order matters. The slots `item`, `actions` and `panel` are not used, and `readonly` shows
the same rows as without `compact`.

### Search on your own {#search}

Without `find`, keep `suggestions` and `loading` up to date yourself. `search` is sent when the search
is opened, and then each time the text changes, without a pause:

```vue
<GTItemPicker
  v-model="page"
  label="Link"
  :suggestions="found"
  :loading="loading"
  :failed="failed"
  @search="search"
/>
```

### The value is always a list {#value}

`v-model` holds the items themselves, in a list, also when only one can be chosen. It is empty when
nothing is chosen. Fields of your own on an item are kept. If you store ids, turn them into items for
the field and back:

```vue
<GTItemPicker
  :model-value="ids.map(id => ({ value: id, label: titles[id] }))"
  label="Artists"
  multiple
  :suggestions="found"
  @update:model-value="ids = $event.map(item => item.value)"
  @search="search"
/>
```

### Several, in order {#multiple}

```vue
<GTItemPicker v-model="lineUp" label="Line-up" multiple :max="10" :suggestions="found" @search="search" />
```

A new item is added at the end. Rows are moved as in [Sortable List](/vue/sortable-list): with the
grip, the buttons or the keyboard. When there are `max`, the button that adds is gone. Items that are
chosen already are left out of what the search found.

### Something is wrong with a chosen item {#item-messages}

An item can have an `errorText`, for example when the page is deleted, or a `helpText`. It is shown
under the item, and read with its Change button. `errorText` on the field itself is about the whole
field.

```js
{ value: 'p7', label: 'Deleted page', errorText: 'Choose another page, or remove the link.' }
```

### What a row shows {#slots}

`item` draws a chosen item, and `suggestion` one row of what the search found. `note` is the line under
the results, in place of `moreText`. It is read out when it changes, so it suits a count.
`count` is how many are shown, without those that are chosen already:

```vue
<GTItemPicker v-model="page" label="Link" :suggestions="found" @search="search">
  <template #item="{ item }">
    <GTStatusLamp :state="item.live ? 'ok' : 'idle'" :label="item.label" />
  </template>
  <template #suggestion="{ suggestion }">
    <GTStatusLamp :state="suggestion.live ? 'ok' : 'idle'" :label="suggestion.label" />
  </template>
  <template #note="{ count }">{{ count }} pages</template>
</GTItemPicker>
```

Keep links and buttons out of `suggestion`: the row itself is what one chooses.

### Other buttons on a row {#actions}

`remove` draws the cross as something else, such as an icon; the button and its name stay. `actions`
takes the place of all the buttons on a row, for example with a
[menu](/vue/overflow-menu). `moveUp` and `moveDown` are missing where the item cannot go. The grip
stays:

```vue
<GTItemPicker v-model="lineUp" label="Line-up" multiple :find="find">
  <template #actions="{ item, change, remove, moveUp, moveDown }">
    <GTOverflowMenu
      :aria-label="`Actions for ${item.label}`"
      :items="[
        { label: 'Change', value: 'change' },
        { label: 'Move up', value: 'up', disabled: !moveUp },
        { label: 'Move down', value: 'down', disabled: !moveDown },
        { label: 'Remove', value: 'remove', danger: true },
      ]"
      @select="({ change, remove, up: moveUp, down: moveDown })[$event.value]?.()"
    />
  </template>
</GTItemPicker>
```

Offer Move up and Move down in some way: not everyone can drag.

### Other ways to choose {#panel}

`panel` takes the place of the search, for example with [tabs](/vue/tabs) for a page and a web address.
Call `choose` with an item, or `cancel`. `item` is the one that is being replaced. Focus moves to the
first text field in the panel, and Escape cancels.

```vue
<GTItemPicker v-model="link" label="Link">
  <template #panel="{ choose, cancel }">
    <GTInput v-model="address" type="url" label="Web address" />
    <GTButton type="button" @click="choose({ value: address, label: address })">Use address</GTButton>
    <GTButton type="button" variant="link" @click="cancel">Cancel</GTButton>
  </template>
</GTItemPicker>
```

### In a form

With a `name`, the `value` of each item is sent under that name. `required` marks the field, but the
browser does not stop the form: check the value and set `errorText`.

### Other attributes {#attributes}

Attributes that are not props go to the element around the whole field, which is a `group`. An
`aria-describedby` is added to the field's own, and a `form` also reaches the values that are sent.
Without a `label`, name the field with `aria-label` or `aria-labelledby`.

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTItemPicker
  choose-text="Vælg"
  change-text="Skift"
  cancel-text="Annuller"
  search-label="Søg"
  no-results-text="Ingen resultater"
  loading-text="Søger…"
  failed-text="Søgningen mislykkedes"
  retry-text="Prøv igen"
  :more-text="(shown, total) => `De første ${shown} af ${total}. Skriv mere for at finde andre.`"
  empty-text="Intet valgt"
  required-label="skal udfyldes"
  :change-label="label => `Skift ${label}`"
  :remove-label="label => `Fjern ${label}`"
  clear-label="Ryd"
  :chosen-text="label => `${label} er valgt`"
  :removed-text="label => `${label} er fjernet`"
  move-up-label="Flyt op"
  move-down-label="Flyt ned"
  handle-label="Træk for at flytte"
  :moved-text="(label, position, total) => `${label} er nu nummer ${position} af ${total}`"
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | `ItemPickerItem[]` | `[]` | What is chosen (v-model), in order; a list with one item without `multiple` |
| `find` | `(query) => Promise<ItemPickerItem[] \| { items, total }>` | — | Searches for this text; `''` when the search is opened. In place of `suggestions`, `loading` and `failed` |
| `suggestions` | `ItemPickerItem[]` | `[]` | What the search found, without `find` |
| `compact` | `boolean` | `false` | One line: the search box is always there, with the chosen one in it, or several as tags above it |
| `markMatch` | `boolean` | `false` | Marks what was searched for in the results; not with your own `suggestion` |
| `multiple` | `boolean` | `false` | Several can be chosen, and put in order |
| `max` | `number` | — | The most that can be chosen, with `multiple` |
| `loading` | `boolean` | `false` | A search is running |
| `failed` | `boolean` | `false` | The search failed: says so, with a button that sends `search` again |
| `label` | `string` | — | Visible label |
| `helpText` | `string` | — | Help text |
| `errorText` | `string` | — | Error message for the whole field |
| `required` | `boolean` | `false` | Something has to be chosen; puts a star after the label |
| `disabled` | `boolean` | `false` | Nothing can be changed, and nothing is sent with a form |
| `readonly` | `boolean` | `false` | What is chosen is shown without the buttons |
| `name` | `string` | — | Name in a form; the `value` of each item is sent under it |
| `id` | `string` | auto | HTML `id` of the field |
| `chooseText` | `string` | `'Choose'`, or `'Add'` with `multiple` | Button that opens the search |
| `changeText` | `string` | `'Change'` | Button that replaces an item |
| `cancelText` | `string` | `'Cancel'` | Button that closes the search |
| `searchLabel` | `string` | `'Search'` | Accessible name and placeholder of the search box |
| `noResultsText` | `string` | `'No results'` | Text when the search found nothing |
| `loadingText` | `string` | `'Searching…'` | Text while a search is running |
| `failedText` | `string` | `'The search failed'` | Text when the search failed |
| `retryText` | `string` | `'Try again'` | Button that searches again |
| `moreText` | `(shown, total) => string` | `'The first 20 of 80. …'` | Under the results when `find` has more |
| `emptyText` | `string` | `'Nothing chosen'` | Text in a `readonly` field where nothing is chosen |
| `requiredLabel` | `string` | `'required'` | Read after the label when `required` |
| `changeLabel` | `(label) => string` | `'Change …'` | Accessible name of a Change button; start it with `changeText` |
| `removeLabel` | `(label) => string` | `'Remove …'` | Accessible name of a cross |
| `clearLabel` | `string` | `'Clear'` | Accessible name of the cross that empties the search box, with `compact`. With one chosen it is `removeLabel` |
| `chosenText` | `(label) => string` | `'… chosen'` | Said when an item is chosen |
| `removedText` | `(label) => string` | `'… removed'` | Said when an item is removed |
| `moveUpLabel` | `string` | `'Move up'` | Accessible name of each Move up button |
| `moveDownLabel` | `string` | `'Move down'` | Accessible name of each Move down button |
| `handleLabel` | `string` | `'Drag to reorder'` | Accessible name of each grip |
| `movedText` | `(label, position, total) => string` | `'…, moved to position 1 of 3'` | Said when an item is moved |

An `ItemPickerItem` has `value`, `label` and, if you like, `description`, `errorText` and `helpText`.

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `ItemPickerItem[]` | An item was chosen, replaced, removed or moved |
| `search` | `string` | Find suggestions for this text; `''` when the search is opened |
| `focus` | `FocusEvent` | The field was entered |
| `blur` | `FocusEvent` | The field was left |

## Slots

| Slot | Scope | Description |
| --- | --- | --- |
| `item` | `{ item, index }` | What a chosen item shows. Default its label and description |
| `suggestion` | `{ suggestion }` | One row of what the search found. Default its label and description |
| `remove` | — | What the cross shows, such as an icon |
| `actions` | `{ item, index, disabled, change, remove, moveUp, moveDown }` | In place of the buttons on a row |
| `note` | `{ count }` | Under what the search found; read out when it changes |
| `panel` | `{ choose, cancel, item }` | In place of the search |

## Accessibility

- The field is a `group` with the label as its name. The button that opens the search is named after
  the label too, e.g. "Line-up Add"
- The search box is a `combobox`. The first result is active at once: Enter chooses it, the arrow keys
  choose another
- Escape closes the search and changes nothing. It does not close a modal around the field
- Focus moves to the search box when it opens, and back to the button that belongs to the item when it
  closes
- With `compact` the label belongs to the search box. Removing a tag moves focus to the next one
- What is chosen, removed and moved is read out, and so is a search that failed
