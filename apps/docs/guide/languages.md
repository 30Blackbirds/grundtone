# Texts and languages

Every built-in text in `@grundtone/vue`, `@grundtone/react-native` and `@grundtone/utils` is English
by default: visible texts, screen-reader names, month and weekday names, and key names. There is no
global language setting; pass the texts where you use a component.

## Where to pass a text

- **Plain texts** are string props, such as `closeLabel` or `placeholder`.
- **Texts with a value in them** are functions, such as `removeLabel: (label) => string`.
- **A few templates** are strings with placeholders: `GTPagination` `pageAriaLabel` (`{page}`) and
  `GTStepper` `simpleLabel` (`{current}`, `{total}`).
- **Dates and sizes** follow a `locale` prop.

Each component page lists the props and their defaults.

## A Danish example

```vue
<script setup lang="ts">
const counter = (remaining: number) => `${remaining} tegn tilbage`;
const tooLong = (over: number) => `${over} tegn for meget`;
const remove = (label: string) => `Fjern ${label}`;
</script>

<template>
  <GTSearchField label="Søg" button-label="Søg" placeholder="Søg…" no-results-text="Ingen resultater" />
  <GTSelect :options="options" placeholder="Vælg…" />
  <GTTextarea :max-chars="200" :counter-text="counter" :over-limit-text="tooLong" />
  <GTTag label="Rav Havn" dismissible :remove-label="remove" />
  <GTDatePicker
    locale="da"
    placeholder="DD/MM/ÅÅÅÅ"
    previous-month-label="Forrige måned"
    next-month-label="Næste måned"
    open-calendar-label="Åbn kalender"
    close-calendar-label="Luk kalender"
  />
</template>
```

To avoid repeating the texts, wrap a component once in your app and set them there.

## Locales

| Component or function | Setting | Default | Danish |
|-----------------------|---------|---------|--------|
| `GTDatePicker` (month and weekday names) | `locale` | `en` | `da` |
| `GTFileUpload` (file sizes) | `locale` | `en` | `da-DK` |
| `GTTable` (sorting of text columns) | `locale` | `en` | `da` |
| `getMonthNames`, `getWeekdayNames` | argument | `en` | `da` |

The calendar names exist in English and Danish; any other language reads in English.

The formatters `formatDate`, `formatCurrency` and `formatBytes` in `@grundtone/utils` are not texts
of a component and format as Danish unless you pass another locale or currency.
`formatRelativeTime` writes English unless you pass a `locale`.

## Key names and file types

`GTKbd` and `GTCommandPalette` take `keyNames`, and `formatAccept` takes words for the wildcards:

```ts
const keyNames = {
  up: 'Pil op',
  down: 'Pil ned',
  left: 'Pil venstre',
  right: 'Pil højre',
  space: 'Mellemrum',
};
const acceptLabel = (accept: string) =>
  formatAccept(accept, { image: 'Billeder', audio: 'Lyd', text: 'Tekst', '*': 'Alle filer' });
```

## Validator messages

The validators take the message as their last argument:

```ts
required('Feltet skal udfyldes');
minLength(3, 'Skriv mindst 3 tegn');
```
