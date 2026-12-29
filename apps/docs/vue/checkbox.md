# Checkbox

Standalone checkbox for single yes/no confirmation (e.g. accept terms). For groups of checkboxes, use [Checkbox Group](/vue/checkbox-group).

## Demo

<CheckboxDemo />

## Installation

```vue
<script setup>
import { GTCheckbox } from '@grundtone/vue';
</script>
```

## Usage

```vue
<GTCheckbox v-model="accepted" label="Jeg accepterer vilkårene" />
<GTCheckbox v-model="newsletter" label="Modtag nyhedsbrev"
  help-text="Vi sender maks én email om ugen" />
```

### Required, with an error

With `required` the browser stops the form until the box is checked. Show your own message with
`error-text`.

```vue
<GTCheckbox
  v-model="accepted"
  label="I accept the terms"
  name="terms"
  required
  :error-text="tried && !accepted ? 'Accept the terms to continue' : undefined"
/>
```

### Other attributes {#attributes}

Attributes that are not props, such as `value`, `form` and `aria-*`, go to the `<input>`. `class`,
`style`, `hidden`, `inert` and `data-*` stay on the element around the whole field, and so do event
listeners. An `aria-describedby` is added to the field's own.
An `aria-invalid` marks the field for screen readers; `errorText` marks it for
everyone and wins.
A `title` goes there too, so it shows over the box and not over the label.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `boolean` | `false` | Checked state (v-model) |
| `label` | `string` | — | Label text |
| `helpText` | `string` | — | Help text below label |
| `errorText` | `string` | — | Error message; shown instead of the help text |
| `required` | `boolean` | `false` | Must be checked before the form can be sent; puts a star after the label |
| `disabled` | `boolean` | `false` | Disabled state |
| `name` | `string` | — | HTML name attribute |
| `id` | `string` | auto | HTML id |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `boolean` | Emitted on toggle |
| `focus` | `FocusEvent` | The checkbox gained focus |
| `blur` | `FocusEvent` | The checkbox lost focus |
