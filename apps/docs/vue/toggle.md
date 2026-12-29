# Toggle

A toggle switch is a digital on/off button. Unlike radio buttons or checkboxes, the choice takes effect the moment the user interacts with it.

## Demo

<ToggleDemo />

## Installation

```vue
<script setup>
import { GTToggle } from '@grundtone/vue';
</script>
```

In Nuxt, `GTToggle` is auto-imported.

## When to use

Use a toggle switch to turn a single option on or off immediately. The user's choice always takes effect as soon as the switch is pressed.

Do not use a toggle switch when the choice only takes effect after clicking a save button or similar. Use radio buttons or checkboxes instead.

## Usage

### Basic

```vue
<GTToggle v-model="notifications" label="Notifications" />
```

### Sizes

```vue
<GTToggle v-model="value" size="sm" label="Small" />
<GTToggle v-model="value" size="md" label="Medium" />
<GTToggle v-model="value" size="lg" label="Large" />
```

### Disabled

```vue
<GTToggle v-model="value" disabled label="Cannot change" />
```

### Help and error text

The text gets a line of its own under the switch, and a screen reader reads it with the switch. An error
replaces the help text.

```vue
<GTToggle v-model="sound" label="Sound" help-text="Plays as soon as you turn it on" />
<GTToggle v-model="sound" label="Sound" error-text="No speaker found" />
```

### Without label

A toggle can be rendered without a visible label. Always give it a name with `aria-label`, or point at a
text on the page with `aria-labelledby`.

```vue
<GTToggle v-model="value" aria-label="Notifications" />
```

### Other attributes {#attributes}

Attributes that are not props, such as `autofocus`, `title` and `aria-*`, go to the switch. `class`,
`style`, `hidden`, `inert`, `data-*` and event listeners stay on the element around the whole field. An
`aria-describedby` is added to the field's own. With `name`, a `form` and a `value` also reach what is
sent: the `value` in place of `on`. An `aria-invalid` marks it for screen readers; `errorText` marks it
for everyone and wins.

## Guidelines

- Give the switch a short, precise label placed **to the left** of the toggle.
- Distance between label and toggle depends on context, device, and text length.
- When a page has multiple toggles, place them directly below each other so the switches visually align in a straight line.
- Ensure toggle usage is consistent across the solution.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `boolean` | `false` | Bound value (v-model) |
| `label` | `string` | — | Visible label to the left of the toggle |
| `size` | `ToggleSize` | `'md'` | Size preset: sm, md, lg |
| `helpText` | `string` | — | Help text under the switch |
| `errorText` | `string` | — | Error message; shown instead of the help text |
| `disabled` | `boolean` | `false` | Disabled state |
| `name` | `string` | — | Name in a form; `on` is sent under it while the switch is on, as from a checkbox |
| `id` | `string` | auto | HTML id (auto-generated for label association) |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `boolean` | Emitted when toggled (v-model) |
| `focus` | `FocusEvent` | The switch gained focus |
| `blur` | `FocusEvent` | The switch lost focus |

## Accessibility

- Uses `role="switch"` — the correct ARIA role for on/off controls
- `aria-checked` reflects the current state
- Label associated with toggle via `for`/`id`
- Keyboard operable: Space and Enter toggle the switch
- Focus ring on `:focus-visible`

## CSS Classes

| Class | Description |
|-------|-------------|
| `gt-toggle-field` | Wrapper for label + toggle |
| `gt-toggle-field--message` | Wrapper with a help or error text |
| `gt-toggle-label` | Label text |
| `gt-toggle` | The toggle button |
| `gt-toggle--sm` | Small size |
| `gt-toggle--md` | Medium size |
| `gt-toggle--lg` | Large size |
| `gt-toggle--checked` | Checked/on state |
| `gt-toggle--disabled` | Disabled state |
| `gt-toggle__track` | Track (background pill) |
| `gt-toggle__thumb` | Thumb (sliding circle) |
