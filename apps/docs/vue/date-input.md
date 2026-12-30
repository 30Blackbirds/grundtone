# Date Input

Three separate fields for day, month, and year. Use for dates the user knows from memory (birth date, passport issue date). Includes label, help text, error state, auto-advance, and accessible markup.

## Demo

<DateInputDemo />

## Installation

```vue
<script setup>
import { GTDateInput } from '@grundtone/vue';
</script>
```

In Nuxt, `GTDateInput` is auto-imported.

## When to use

Use date input when you need a specific, known date — such as a birth date, document issue date, or historical event. Three separate fields are easier and faster than a single date picker for memorised dates.

Do not use date input for scheduling, booking, or selecting dates from a range. Do not use on mobile native (React Native) — use the platform's native date picker instead.

## Usage

### Basic

```vue
<GTDateInput
  v-model="birthDate"
  label="Fødselsdato"
  help-text="For eksempel: 27 03 1990"
  autocomplete="bday"
  required
/>
```

### With pre-filled value

```vue
<script setup>
import { ref } from 'vue';
const passportDate = ref({ day: '05', month: '12', year: '2018' });
</script>

<template>
  <GTDateInput
    v-model="passportDate"
    label="Hvornår blev dit pas udstedt?"
    help-text="For eksempel: 05 12 2018"
  />
</template>
```

### Error state

Error messages appear between the label and the fields, replacing help text. All field borders turn red. Only show errors after the user has interacted.

```vue
<GTDateInput
  v-model="date"
  label="Startdato"
  error-text="Datoen kan ikke være i fremtiden"
/>
```

### Sizes

```vue
<GTDateInput v-model="date" label="Small" size="sm" />
<GTDateInput v-model="date" label="Medium" size="md" />
<GTDateInput v-model="date" label="Large" size="lg" />
```

### Custom field labels

The default labels are "Day", "Month" and "Year". Override them for other languages:

```vue
<GTDateInput
  v-model="date"
  label="Fødselsdato"
  day-label="Dag"
  month-label="Måned"
  year-label="År"
/>
```

### Disabled

```vue
<GTDateInput
  :model-value="{ day: '01', month: '01', year: '2020' }"
  label="Oprettelsesdato"
  disabled
/>
```

### Field widths

Each field is as wide as its digits (`2ch`, `2ch` and `4ch`) plus the padding and border of the chosen size, so it has the same height as `GTInput` of that size. The widths follow the font size. When the fields do not fit side by side, as in a narrow grid column, they wrap to the next line instead of overflowing. The `width` of the input class does not apply to these fields.

### Beside another field {#beside}

Fields have no margin of their own. Put them in a flex row with a gap from the spacing tokens, and let the
row wrap. `align-items: flex-end` keeps the boxes on one line. A help text and an error stand above the box,
so it also works when only one field has them. The last demo above shows it:

```vue
<div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: var(--space-lg)">
  <GTDateInput v-model="date" label="Date" />
  <GTInput v-model="venue" label="Venue" style="flex: 1; min-width: 12rem" />
</div>
```

The gap has to be clearly wider than the one between day, month and year, or the next field looks like a
part of the date.

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTDateInput day-label="Dag" month-label="Måned" year-label="År" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `DateInputValue` | `{ day: '', month: '', year: '' }` | Bound value (v-model) |
| `size` | `DateInputSize` | `'md'` | Size preset: sm, md, lg |
| `label` | `string` | — | Visible label above the date group |
| `helpText` | `string` | — | Help text between label and fields |
| `errorText` | `string` | — | Error message (replaces helpText) |
| `name` | `string` | — | Name in a form (e.g. `"born"` → `born-day`, `born-month`, `born-year`) |
| `required` | `boolean` | `false` | Required field; puts a star after the label |
| `disabled` | `boolean` | `false` | Disabled state |
| `id` | `string` | auto | ID prefix for sub-fields |
| `dayLabel` | `string` | `'Day'` | Label for day field |
| `monthLabel` | `string` | `'Month'` | Label for month field |
| `yearLabel` | `string` | `'Year'` | Label for year field |
| `autocomplete` | `string` | — | Autocomplete prefix (e.g. `"bday"` → `bday-day`, `bday-month`, `bday-year`) |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `DateInputValue` | Emitted on input in any field |
| `focus` | `FocusEvent` | One of the three fields gained focus |
| `blur` | `FocusEvent` | Focus left all three fields; not sent between day, month and year |

## Behaviors

- **Auto-advance:** When the user types 2 digits in day, focus moves to month. When 2 digits in month, focus moves to year.
- **Numeric filtering:** Non-digit characters are stripped automatically.
- **Maxlength:** Day/month limited to 2 digits, year to 4.

## Accessibility

- `role="group"` on the date wrapper with `aria-labelledby`
- Each field has its own `<label>` (Day, Month, Year)
- `aria-required` set on all fields when `required` is true
- `aria-invalid` set on all fields when `errorText` is present
- `aria-describedby` links the group to help or error text
- `inputmode="numeric"` for numeric keyboard on mobile
- `pattern="[0-9]*"` for iOS numeric keyboard
- `autocomplete` attributes for autofill
- Error text uses `role="alert"` for screen reader announcement

## Validation with useDateField

Use the `useDateField` composable for reactive validation. It holds a `DateInputValue` internally and derives a `"DD-MM-YYYY"` string for validators. It returns a `UseFieldReturn`-compatible interface, so it works with `useFormValidation`.

```vue
<script setup>
import {
  GTDateInput, GTButton,
  useDateField, useFormValidation,
  required, date, datePast,
} from '@grundtone/vue';

const birthDate = useDateField({
  validators: [
    required('Fødselsdato er påkrævet'),
    date('Ugyldig dato'),
    datePast('Datoen skal være i fortiden'),
  ],
  validateOn: 'blur',
});

const form = useFormValidation({ birthDate });

function onSubmit() {
  if (!form.validateAll()) return;
  console.log('Valid:', birthDate.dateValue.value);
}
</script>

<template>
  <form @submit.prevent="onSubmit">
    <GTDateInput
      v-model="birthDate.dateValue.value"
      :error-text="birthDate.errorText.value"
      v-bind="birthDate.handlers"
      label="Fødselsdato"
      help-text="For eksempel: 27 03 1990"
      autocomplete="bday"
      required
    />
    <GTButton type="submit" variant="primary">Submit</GTButton>
  </form>
</template>
```

See [useDateField](/vue/use-date-field) for full composable documentation.

### Available date validators

| Validator | Description |
|-----------|-------------|
| `date(message?)` | Validates that the date exists (e.g. not 31 February) |
| `datePast(message?)` | Validates that the date is in the past |
| `dateFuture(message?)` | Validates that the date is in the future |

Validators expect a `"DD-MM-YYYY"` format string (hyphen-separated). `useDateField` handles this conversion automatically.

## CSS Classes

| Class | Description |
|-------|-------------|
| `date-input` | Flex container for the three fields |
| `date-input__field` | Wrapper for a single field |
| `date-input__label` | Small label for each field |
| `date-input__input--day` | Day input, `2ch` wide plus padding and border |
| `date-input__input--month` | Month input, `2ch` wide plus padding and border |
| `date-input__input--year` | Year input, `4ch` wide plus padding and border |
| `gt-input` | Base input class (reused) |
| `gt-input--sm/md/lg` | Size variants (reused) |
| `gt-input--error` | Error state (reused) |
| `gt-input-field` | Outer wrapper (reused) |
| `gt-input-label` | Group label (reused) |
| `gt-input-hint` | Help text (reused) |
| `gt-input-error` | Error text (reused) |

See [Date Input (Design System)](/web/c-date-input) for full CSS reference.
