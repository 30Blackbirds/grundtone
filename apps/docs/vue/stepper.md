# Stepper

Horizontal step indicator with dots, checkmarks, connecting lines. Guides users through multi-step flows.

## Demo

<StepperDemo />

## Installation

```vue
<script setup>
import { GTStepper } from '@grundtone/vue';
</script>
```

In Nuxt, `GTStepper` is auto-imported.

## Usage

### Basic

```vue
<script setup>
const step = ref(0);
const steps = [
  { label: 'Kontaktinfo' },
  { label: 'Adresse' },
  { label: 'Betaling' },
  { label: 'Opsummering' },
];
</script>

<GTStepper v-model:active-step="step" :steps="steps" />
```

### All steps clickable

```vue
<GTStepper v-model:active-step="step" :steps="steps" all-clickable />
```

### With info text

```vue
<GTStepper :steps="[
  { label: 'Kontakt', info: 'Navn og email' },
  { label: 'Adresse', info: 'Leveringsadresse' },
]" />
```

### With error

```vue
<GTStepper :steps="[
  { label: 'Kontakt', error: true },
  { label: 'Adresse' },
]" :active-step="1" />
```

### All steps open {#expanded}

`expanded` shows every step under the other with its content, for a guide that can be followed in any
order. `done` on a step gives it a check mark. No step is current, and none is clickable.

```vue
<script setup>
const steps = ref([
  { label: 'Book the venue', info: 'At least two months before', done: true },
  { label: 'Print the posters' },
]);
</script>

<GTStepper :steps="steps" expanded>
  <template #step="{ step }">
    <GTCheckbox v-model="step.done" label="Done" />
  </template>
</GTStepper>
```

- The labels are headings. Choose the level that fits the page with `heading-level`
- Screen readers hear "Done" or "Not done" before each label. Change the words with `done-label` and
  `not-done-label`

#### Content beside the label {#beside}

With `beside` the content is to the right of the label where the stepper is at least 40rem wide, and below
it where it is narrower. The `info` slot is under the label, for more than a text:

```vue
<GTStepper :steps="steps" expanded beside>
  <template #info="{ step }">
    {{ step.info }}
    <GTCheckbox v-model="step.done" label="Done" />
  </template>
  <template #step="{ step }">
    <GTCodeBlock :code="step.command" />
  </template>
</GTStepper>
```

The stepper takes the width it is given. In a row of flex items, give it one, such as `flex: 1`.

#### A mark of your own {#mark}

The `mark` slot takes the place of the dot, here with a [status lamp](/vue/status-lamp). It has 24 × 24 px.
It is hidden from screen readers, which still hear "Done" or "Not done".

```vue
<GTStepper :steps="steps" expanded>
  <template #mark="{ step }">
    <GTStatusLamp :state="step.done ? 'ok' : 'idle'" />
  </template>
</GTStepper>
```

### Simple variant

```vue
<GTStepper :steps="steps" :active-step="1" simple />
<!-- Renders: "Step 2 of 4" -->

<GTStepper :steps="steps" :active-step="0" simple simple-label="Step {current} of {total}" />
<!-- Renders: "Step 1 of 4" -->
```

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTStepper simple-label="Trin {current} af {total}" />
<GTStepper expanded done-label="Færdig" not-done-label="Ikke færdig" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `steps` | `StepperStep[]` | — | Steps config (required) |
| `activeStep` | `number` | `0` | Active step index (v-model) |
| `allClickable` | `boolean` | `false` | All steps navigable |
| `simple` | `boolean` | `false` | Simple "Step X of Y" text |
| `simpleLabel` | `string` | `'Step {current} of {total}'` | Template for simple variant |
| `expanded` | `boolean` | `false` | [All steps open](#expanded) under each other |
| `beside` | `boolean` | `false` | [Content beside the label](#beside) when `expanded` and wide |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | `3` | Level of the labels when `expanded` |
| `doneLabel` | `string` | `'Done'` | Read out for a step that is done, when `expanded` |
| `notDoneLabel` | `string` | `'Not done'` | Read out for a step that is not done, when `expanded` |

### StepperStep

| Property | Type | Description |
|----------|------|-------------|
| `label` | `string` | Step label |
| `info` | `string` | Extra info below label |
| `error` | `boolean` | Error state |
| `done` | `boolean` | The step is done, when `expanded` |

## Slots

| Slot | Description |
|------|-------------|
| `step` | Content of a step when `expanded`, with `{ step, index }` |
| `info` | Under the label when `expanded`, in place of `step.info`, with `{ step, index }` |
| `mark` | [In place of the dot](#mark) when `expanded`, with `{ step, index }` |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:activeStep` | `number` | Step clicked |

## Accessibility

- Ordered list `<ol>` with `aria-current="step"` on active
- Completed steps are clickable, upcoming are disabled
- Error steps visually distinct

See [Stepper (Design System)](/web/c-stepper) for full CSS reference.
