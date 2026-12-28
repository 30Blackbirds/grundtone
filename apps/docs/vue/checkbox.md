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
