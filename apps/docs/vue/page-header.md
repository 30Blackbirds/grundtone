# Page Header

A page title (with an optional description) and its actions. The actions sit on the right and wrap
below the title on narrow screens.

---

## Demo

<PageHeaderDemo />

---

## Usage

```vue
<GTPageHeader title="Events" description="Everything on the calendar.">
  <GTButton variant="secondary">Export</GTButton>
  <GTButton>New event</GTButton>
</GTPageHeader>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading text (the `title` slot wins). With neither a title nor the slot no heading element is rendered |
| `description` | `string` | — | Text under the title (the `description` slot wins) |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `1` | Heading level |

## Slots

| Slot | Description |
| --- | --- |
| `default` | Actions (buttons, menus) |
| `title` | Title content |
| `description` | Description content |

## CSS Classes

| Class | Description |
| --- | --- |
| `.gt-page-header` | `<header>`, wrapping flex row |
| `.gt-page-header__text` | Title and description |
| `.gt-page-header__title` | The heading |
| `.gt-page-header__description` | Description paragraph |
| `.gt-page-header__actions` | Actions |

Plain CSS: `.page-header` with the same elements.
