# Bar Chart

One series of vertical bars, for example one per day. One bar can stand out, such as today. The value
of a bar shows on hover and with the arrow keys, and screen readers also get the numbers as a table.
No chart library is needed.

For several series, lines or pies, use a chart library inside [`GTChartContainer`](/vue/chart).

---

## Demo

<BarChartDemo />

---

## Usage

```vue
<script setup>
  const items = [
    { label: '29 December', tick: '29/12', value: 1890 },
    { label: '30 December', tick: '30/12', value: 0 },
    { label: '31 December, today', tick: '31/12', value: 1330 },
  ];
</script>

<template>
  <h2>Requests per day</h2>
  <GTBarChart
    label="Requests per day"
    value-header="Requests"
    :items="items"
    :marked="items.length - 1"
  />
</template>
```

Give every day an item, also those with nothing: the value `0` draws a thin line, so the day is seen
as empty and not as missing. `label` on the chart is only read out, so write a heading above it too.

### A small chart

Without `axis` the highest bar fills the height. Give `tick` to the first and last bar only:

```vue
<GTBarChart
  label="Published per day, last 4 weeks"
  :items="items"
  :marked="27"
  :height="56"
  :axis="false"
/>
```

### Other units

```vue
<GTBarChart
  label="Traffic per day"
  :items="items"
  :format-value="bytes => formatBytes(bytes, 'en')"
/>
```

`formatValue` writes the value in the tooltip, on the lines and in the table. `formatBytes` is in
`@grundtone/utils`.

### In another language

```vue
<GTBarChart
  label="Kald pr. dag"
  locale="da-DK"
  label-header="Dag"
  value-header="Kald"
  empty-text="Ingen kald endnu"
  :items="items"
/>
```

## The texts under the bars

- With more than five `tick`s, only as many are shown as there is room for: at most ten, and five in a
  narrow container. They are counted from the last one, so that one is always shown. It does not matter
  whether every bar has a `tick`.
- With five or fewer, all of them are shown, so leave room between them.
- Without any, the first and the last `label` are shown.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `{ label, value, tick? }[]` | — | The bars, from left to right (required) |
| `label` | `string` | — | What the chart shows, for screen readers (required) |
| `marked` | `number` | — | Index of the one bar that stands out |
| `height` | `number` | `200` | Height of the bars in px |
| `axis` | `boolean` | `true` | Lines with values behind the bars |
| `formatValue` | `(value: number) => string` | the number in `locale` | Text of a value |
| `locale` | `string` | `'en'` | Locale of the numbers |
| `emptyText` | `string` | `'Nothing yet'` | Text when there are no bars, or all are zero |
| `labelHeader` | `string` | `'Day'` | Header of the labels in the table |
| `valueHeader` | `string` | `'Value'` | Header of the values in the table |

Bars are measured from zero, always: a bar that starts higher makes a small difference look large. A
value below zero counts as zero. For a number that hardly changes, such as storage in use, show the
number itself or a line.

## Themable tokens

| Custom property | Default | Used for |
| --- | --- | --- |
| `--gt-bar-chart-bar` | `--color-border-medium` | The bars |
| `--gt-bar-chart-marked` | `--color-primary` | The bar that stands out |

## Accessibility

- The chart is one stop for the keyboard. Left and Right move between the bars, Home and End go to the
  first and last, and Escape closes the value. It starts at the marked bar, or the last.
- It is a read-only slider, so each bar is read out as it is reached: "30 December: 1,890".
- The table is hidden from view and holds every number.
- Colour alone does not say which bar is marked, so say it in its `label`, as "today" above. Its `tick`
  is bold.
- Do not put it inside `GTChartContainer`: that is an image to screen readers, which hides the table.
