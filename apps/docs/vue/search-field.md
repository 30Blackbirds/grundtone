# Search Field

Combined search input and submit button with optional autocomplete suggestions.

## Demo

<SearchFieldDemo />

## Installation

```vue
<script setup>
import { GTSearchField } from '@grundtone/vue';
</script>
```

In Nuxt, `GTSearchField` is auto-imported.

## When to use

Use when users need to search for content by keyword. At least 27 characters wide, or the
full width of a narrower container.

Do not use on single-page sites or where search is unnecessary.

## Usage

### Basic

```vue
<GTSearchField v-model="query" @submit="search" />
```

### Small

For toolbars and table filters, next to other `sm` controls.

```vue
<GTSearchField v-model="query" size="sm" placeholder="Filtrer..." />
```

### Large

```vue
<GTSearchField v-model="query" size="lg" placeholder="Søg i dokumentation..." />
```

### Debounced

Emit `update:modelValue` only once typing pauses, e.g. to search as you type without a request per
keystroke. The field itself updates on every keystroke; Enter, the button, a suggestion and
clearing the field emit at once.

```vue
<GTSearchField v-model="query" :debounce="300" />
```

A pending debounced update is dropped when the field unmounts. To debounce a value of your own, use [`useDebouncedRef`](/vue/composables#usedebouncedref).

### With suggestions

```vue
<GTSearchField
  v-model="query"
  :suggestions="filteredResults"
  @submit="search"
/>
```

### Other attributes {#attributes}

Attributes that are not props, such as `name`, `maxlength`, `autofocus` and `aria-describedby`, go to
the `<input>`. `class`, `style`, `hidden`, `inert`, `data-*` and event listeners stay on the `<form>`,
and so do the attributes of a form (`action`, `method`, `target`) and its `role`, `aria-label` and
`aria-labelledby`, which name the search landmark. The input gets its name from `label`.

```vue
<GTSearchField v-model="query" name="q" action="/search" aria-label="Documentation" @submit="search" />
```

With `name` and `action` the search also works before the page's JavaScript has loaded.

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTSearchField label="Søg" button-label="Søg" placeholder="Søg…" no-results-text="Ingen resultater" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string` | `''` | Search query (v-model) |
| `placeholder` | `string` | `'Search…'` | Placeholder text |
| `label` | `string` | `'Search'` | Accessible label (sr-only) |
| `buttonLabel` | `string` | `'Search'` | Submit button label |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size preset |
| `disabled` | `boolean` | `false` | Disabled state |
| `id` | `string` | auto | HTML id |
| `suggestions` | `SearchSuggestion[]` | — | Autocomplete suggestions |
| `loading` | `boolean` | `false` | Loading state |
| `minChars` | `number` | `2` | Min chars before suggestions |
| `noResultsText` | `string` | `'No results'` | Empty state text |
| `debounce` | `number` | `0` | Milliseconds to wait after typing before `update:modelValue` |

### SearchSuggestion

| Property | Type | Description |
|----------|------|-------------|
| `value` | `string` | Submitted value |
| `label` | `string` | Display text |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string` | Input change |
| `submit` | `string` | Search submitted (enter or button click) |
| `focus` | `FocusEvent` | Focus entered the field |
| `blur` | `FocusEvent` | Focus left the field; not sent between the input and the button |

## Accessibility

- `<form role="search">` wrapper
- Visually hidden label
- Without `suggestions` the input is a plain search input
- With `suggestions` (also an empty list) it is a `combobox` with `aria-autocomplete="list"` and
  `aria-expanded`; while the list is open, `aria-controls` points at it and `aria-activedescendant`
  at the highlighted option
- `type="search"` + `inputmode="search"`
- Arrow keys navigate suggestions
- Enter selects highlighted suggestion or submits
- Escape closes suggestions

See [Search Field (Design System)](/web/c-search-field) for full CSS reference.
