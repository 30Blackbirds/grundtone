# OTP Input

Single-digit input fields for one-time verification codes (2FA, SMS).

## Demo

<OtpInputDemo />

## Installation

```vue
<script setup>
import { GTOtpInput } from '@grundtone/vue';
</script>
```

## Usage

### 6-digit (default)

```vue
<GTOtpInput v-model="code" label="Bekræftelseskode" help-text="Indtast koden fra din SMS" />
```

### 4-digit PIN

```vue
<GTOtpInput v-model="pin" :length="4" label="PIN" />
```

### In a form

With `name` the whole code is sent as one value. With `required` the browser stops the form until every
box is filled.

```vue
<form method="post" action="/verify">
  <GTOtpInput v-model="code" label="Code" name="code" required />
  <GTButton type="submit">Verify</GTButton>
</form>
```

## Danish texts

The built-in text is English. Pass a Danish one as a prop:

```vue
<GTOtpInput label="Kode" :digit-label="(position, length) => `Ciffer ${position} af ${length}`" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string` | `''` | Combined OTP value (v-model) |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size of the boxes: 2.25, 3 or 3.75 rem |
| `length` | `number` | `6` | Number of digits |
| `label` | `string` | — | Label |
| `helpText` | `string` | — | Help text |
| `errorText` | `string` | — | Error message |
| `digitLabel` | `(position, length) => string` | `'Digit … of …'` | Accessible name of one box |
| `name` | `string` | — | Name in a form; the whole code is sent under it |
| `required` | `boolean` | `false` | Every box must be filled before the form can be sent; puts a star after the label |
| `disabled` | `boolean` | `false` | Disabled; the code is not sent with the form |
| `id` | `string` | auto | HTML `id` prefix of the digit inputs |

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `string` | The combined value changed |
| `focus` | `FocusEvent` | Focus entered the boxes |
| `blur` | `FocusEvent` | Focus left all the boxes; not sent between them |

## Behavior

- **Auto-advance**: typing a digit moves focus to next field
- **Backspace**: deletes digit and moves focus to previous field
- **Paste**: distributes pasted code across all fields
- **Autofill**: a phone or a password manager can write the whole code in one box; it is spread across all
- **Filled box**: a new digit replaces the one that is there
- **Numeric only**: non-digit characters filtered
- `inputmode="numeric"` for numeric keyboard
- `autocomplete="one-time-code"` for SMS autofill
- Filled fields get subtle primary background tint

## Accessibility

- The boxes are a group with the label as its name, and each box has its own: "Digit 1 of 6"
- With `errorText` each box has `aria-invalid`, and the group is described by the error
