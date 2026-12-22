# Status Lamp

A small dot with a label that shows how something is doing: a connection, a job, a device.

## Demo

<StatusLampDemo />

## Installation

```vue
<script setup>
import { GTStatusLamp } from '@grundtone/vue';
</script>
```

In Nuxt, `GTStatusLamp` is auto-imported.

## When to use

Use it for a live state next to other text, e.g. in a toolbar, a table cell or a
[menu bar](/vue/menu-bar). For a status or category as a pill, use [`GTBadge`](/vue/badge). For a
message people must act on, use [`GTAlert`](/vue/alert).

## Usage

```vue
<GTStatusLamp state="ok" label="Backup" />
<GTStatusLamp state="busy" label="Synkroniserer" state-label="" pulse />
<GTStatusLamp state="error" label="Printer" label-hidden size="sm" />
```

| State | Colour | Default screen-reader word |
|-------|--------|----------------------------|
| `ok` | `--color-success` | OK |
| `warning` | `--color-warning` | Warning |
| `error` | `--color-error` | Error |
| `idle` (default) | `--color-text-tertiary`, hollow | Idle |
| `busy` | `--color-info` | Busy |
| `scheduled` | `--color-info`, hollow with a dot in the middle | Scheduled |

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTStatusLamp state="busy" label="Prøvelokale" state-label="Optaget" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `state` | `'ok' \| 'warning' \| 'error' \| 'idle' \| 'busy' \| 'scheduled'` | `'idle'` | What the lamp shows |
| `label` | `string` | — | What the lamp is about (or use the default slot) |
| `labelHidden` | `boolean` | `false` | Keep the label for screen readers only |
| `stateLabel` | `string` | word per state | The state in words for screen readers; `''` leaves it out |
| `pulse` | `boolean` | `false` | Pulse while `busy` |
| `size` | `'sm' \| 'md'` | `'md'` | Size of the dot and the label |

## Slots

| Slot | Description |
|------|-------------|
| `default` | The label, instead of `label` |

## Accessibility

- The dot is `aria-hidden`. The state is read in words after the label: "Backup, OK".
- Colour alone does not tell everyone the state. Say it in the visible label too when it matters
  ("Printer offline"), and pass `state-label=""` so it is not read twice.
- `idle` (hollow) and `scheduled` (hollow with a dot) also differ in shape. `scheduled` keeps its dot
  in forced colours, such as Windows high contrast mode.
- Changes are not announced. Add `role="status"` to the lamp if they should be.
- The pulse is off under `prefers-reduced-motion`.

## CSS Classes

| Class | Description |
|-------|-------------|
| `gt-status-lamp` | Wrapper |
| `gt-status-lamp--ok` / `--warning` / `--error` / `--idle` / `--busy` / `--scheduled` | State |
| `gt-status-lamp--sm` / `gt-status-lamp--md` | Size |
| `gt-status-lamp--pulse` | Pulsing dot |
| `gt-status-lamp__dot`, `gt-status-lamp__label` | Dot and visible label |

Plain CSS (without the `gt-` prefix): `.status-lamp`, `.status-lamp--ok`, `.status-lamp__dot`.
