# Password Input

Password field with show/hide toggle. Allows users to visually verify their password before submitting.

## Demo

<PasswordInputDemo />

## Installation

```vue
<script setup>
import { GTPasswordInput } from '@grundtone/vue';
</script>
```

## Usage

### Login

```vue
<GTPasswordInput v-model="password" label="Adgangskode" autocomplete="current-password" required />
```

### Create password

```vue
<GTPasswordInput v-model="newPassword" label="Ny adgangskode"
  help-text="Mindst 8 tegn" autocomplete="new-password" required />
```

### Other attributes {#attributes}

Attributes that are not props, such as `minlength`, `maxlength`, `placeholder` and `aria-*`, go to
the `<input>`. `class`, `style`, `hidden`, `inert` and `data-*` stay on the element around the whole
field, and so do event listeners. An `aria-describedby` is added to the field's own.
An `aria-invalid` marks the field for screen readers; `errorText` marks it for
everyone and wins.

```vue
<GTPasswordInput v-model="password" label="New password" autocomplete="new-password" minlength="12" />
```

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTPasswordInput show-label="Vis" hide-label="Skjul" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string` | `''` | v-model |
| `label` | `string` | — | Label |
| `helpText` | `string` | — | Help text |
| `errorText` | `string` | — | Error message |
| `size` | `'sm'\|'md'\|'lg'` | `'md'` | Size |
| `required` | `boolean` | `false` | Required field; puts a star after the label |
| `disabled` | `boolean` | `false` | Disabled |
| `autocomplete` | `'new-password' \| 'current-password'` | `'current-password'` | Autocomplete hint |
| `showLabel` | `string` | `'Show'` | Show button text |
| `hideLabel` | `string` | `'Hide'` | Hide button text |
| `name` | `string` | — | HTML `name` attribute |
| `id` | `string` | auto | HTML `id` of the input |

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `string` | The value changed |
| `focus` | `FocusEvent` | The input gained focus |
| `blur` | `FocusEvent` | The input lost focus |

## Security

- `spellcheck="false"` prevents spell-jacking
- `autocapitalize="off"` prevents unwanted casing
- Always allow copy/paste
- Do not use `maxlength` — show errors instead
- Do not reveal which field was wrong on login failure
