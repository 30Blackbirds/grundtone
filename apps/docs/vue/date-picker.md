# Date Picker

Calendar popover for selecting dates. For dates the user already knows, use [DateInput](/vue/date-input) instead. For a date
and a time in one field, use [Input](/vue/input#date-and-time).

## Demo

<DatePickerDemo />

## Installation

```vue
<script setup>
import { GTDatePicker } from '@grundtone/vue';
</script>
```

## Usage

### Basic

```vue
<GTDatePicker v-model="date" label="Dato for aftale" />
```

### With min/max

```vue
<GTDatePicker v-model="date" label="Booking" min="2025-12-01" max="2025-12-31" />
```

### With initial date

```vue
<GTDatePicker v-model="date" label="Start" initial-date="2025-12-01" />
```

### Other attributes {#attributes}

Attributes that are not props, such as `autocomplete`, `title` and `aria-*`, go to the input. `class`,
`style`, `hidden`, `inert`, `data-*` and event listeners stay on the element around the whole field.
An `aria-describedby` is added to the field's own. With `name`, a `form` also reaches the date that is
sent. An `aria-invalid` marks the field for screen readers; `errorText` marks it for everyone and wins.

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTDatePicker locale="da" placeholder="DD/MM/ÅÅÅÅ" previous-month-label="Forrige måned" next-month-label="Næste måned" open-calendar-label="Åbn kalender" close-calendar-label="Luk kalender" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string` | `''` | ISO date YYYY-MM-DD (v-model) |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size of the field, as [GTInput](/vue/input). The calendar stays the same |
| `label` | `string` | — | Label |
| `helpText` | `string` | — | Help text |
| `errorText` | `string` | — | Error message |
| `placeholder` | `string` | `'DD/MM/YYYY'` | Placeholder |
| `format` | `string` | `'DD/MM/YYYY'` | Display format |
| `min` | `string` | — | Earliest date (ISO) |
| `max` | `string` | — | Latest date (ISO) |
| `initialDate` | `string` | — | Calendar starts at this month |
| `name` | `string` | — | Name in a form; the ISO date is sent under it, whatever `format` shows |
| `disabled` | `boolean` | `false` | Disabled |
| `required` | `boolean` | `false` | Required field; puts a star after the label |
| `locale` | `string` | `'en'` | Language of month and weekday names (`en` or `da`) |
| `id` | `string` | auto | HTML `id` of the input |
| `previousMonthLabel` | `string` | `'Previous month'` | Accessible label for the previous-month button |
| `nextMonthLabel` | `string` | `'Next month'` | Accessible label for the next-month button |
| `openCalendarLabel` | `string` | `'Open calendar'` | Accessible label for the calendar toggle while the calendar is closed |
| `closeCalendarLabel` | `string` | `'Close calendar'` | Accessible label for the calendar toggle while the calendar is open |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string` | ISO date selected |
| `focus` | `FocusEvent` | Focus entered the field |
| `blur` | `FocusEvent` | Focus left the field and its calendar; not sent between them |

## Accessibility

- The calendar is a dialog named by the field's label and the month it shows, such as "Arrival
  December 2026".

## Calendar utilities

Available from `@grundtone/utils`:

```ts
import { getCalendarGrid, formatDate, parseDate, getMonthNames, getWeekdayNames } from '@grundtone/utils';
```

## DatePicker vs DateInput

Use **DatePicker** for booking/scheduling. Use **DateInput** for known dates (birth date, passport).
