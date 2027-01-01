# Tabs

Switch between related content sections. Three minimalist variants: underline, segment, and pill,
horizontal or vertical.

---

## Demo

<TabsDemo />

---

## When to use

- Content has clear groupings that benefit from chunking
- Users need only one section at a time — not simultaneous comparison
- Few tabs (max 5–7) with short, scannable labels

## When not to use

- Sequential flows or step-by-step processes — use a step indicator
- Users need to compare content across tabs — show all content or use a table
- More than 7 groupings — consider separate pages
- Content lacks distinct logical groupings

---

## Installation

```bash
pnpm add @grundtone/vue
```

## Usage

### Underline (default)

```vue
<template>
  <GTTabs
    :tabs="[
      { id: 'overview', label: 'Overview' },
      { id: 'details', label: 'Details' },
    ]"
  >
    <GTTabPanel id="overview"><p>Overview content.</p></GTTabPanel>
    <GTTabPanel id="details"><p>Details content.</p></GTTabPanel>
  </GTTabs>
</template>
```

### Segment

```vue
<template>
  <GTTabs variant="segment" :tabs="tabs">
    <GTTabPanel id="vue"><p>Vue content.</p></GTTabPanel>
    <GTTabPanel id="nuxt"><p>Nuxt content.</p></GTTabPanel>
  </GTTabs>
</template>
```

The segments share the whole width. With `fit` they are only as wide as their text:

```vue
<GTTabs variant="segment" fit :tabs="tabs">…</GTTabs>
```

### Controls beside the tabs {#controls}

The `controls` slot is at the end of the row, for filters that belong to the panels. When there is no
room for both, the controls go under the tabs. They come after the tabs in the tab order. The slot is not
shown when the tabs are vertical.

```vue
<GTTabs variant="segment" fit :tabs="tabs">
  <template #controls>
    <GTSelect v-model="city" size="sm" aria-label="City" :options="cities" />
  </template>
  <GTTabPanel id="all">…</GTTabPanel>
  <GTTabPanel id="concerts">…</GTTabPanel>
</GTTabs>
```

Several controls wrap when they are wider than the tabs. With `controls-nowrap` they stay on one line and
shrink instead. Use it for controls that can be narrow, such as selects.

### Pill

```vue
<template>
  <GTTabs variant="pill" :tabs="tabs">
    <GTTabPanel id="all"><p>All items.</p></GTTabPanel>
    <GTTabPanel id="active"><p>Active items.</p></GTTabPanel>
  </GTTabs>
</template>
```

### More tabs than there is room for

A row that is too narrow scrolls sideways. The chosen tab is always scrolled into view: when the row is
first shown, and when `v-model` changes. Only the row scrolls, not the page.

With `wrap` the tabs that do not fit go to the next line instead. It has no effect when vertical.

### Small {#small}

`size="sm"` makes the tabs 28 px high and brings the panel closer, for a side panel or a picker:

```vue
<template>
  <GTTabs variant="segment" size="sm" wrap :tabs="tabs">
    <GTTabPanel id="page"><p>Choose a page.</p></GTTabPanel>
    <GTTabPanel id="address"><p>Write an address.</p></GTTabPanel>
  </GTTabs>
</template>
```

### The frame and fill of a segment {#segment-style}

These variables change the `segment` variant, here to an outline without a filled track. Set them on the
tabs or on anything around them; tabs inside a panel get them too.

```css
.my-tabs {
  --gt-tabs-background: none;
  --gt-tabs-border: 1px solid var(--color-border-medium);
  --gt-tabs-radius: 4px;
  --gt-tabs-active-background: var(--color-surface-alt);
  --gt-tabs-active-shadow: none;
  --gt-tabs-tab-padding: 0 min(12px, 2vw);
}
```

Give `--gt-tabs-radius` a unit, also when it is `0px`. `--gt-tabs-tab-padding` is the space round the text
of a tab, also with `size="sm"`; the tabs keep their lowest height.

### Without panels {#without-panels}

`GTTabPanel` is optional. Without one for a tab, the tab has no `aria-controls`, as there is nothing to
point at. Show the content yourself from `v-model`.

### With icons

```vue
<template>
  <GTTabs
    :tabs="[
      { id: 'search', label: 'Search', icon: 'search' },
      { id: 'done', label: 'Done', icon: 'check' },
    ]"
  >
    <GTTabPanel id="search"><p>Search results.</p></GTTabPanel>
    <GTTabPanel id="done"><p>Completed items.</p></GTTabPanel>
  </GTTabs>
</template>
```

### Icons alone {#icon-only}

`icon-only` hides the labels, for a narrow rail of tools. The label is still the accessible name, and a
tooltip shows it on hover and on focus. A tab without an icon keeps its text.

`list-position="end"` puts a vertical list on the other side of the panel. The tooltips open toward the
panel.

```vue
<GTTabs
  icon-only
  orientation="vertical"
  list-position="end"
  aria-label="Tools"
  :tabs="[
    { id: 'edit', label: 'Edit', icon: 'pencil' },
    { id: 'history', label: 'History', icon: 'history' },
    { id: 'files', label: 'Files', icon: 'files' },
  ]"
>
  <GTTabPanel id="edit">…</GTTabPanel>
  <GTTabPanel id="history">…</GTTabPanel>
  <GTTabPanel id="files">…</GTTabPanel>
</GTTabs>
```

- A touch screen has no hovering. Use icons alone only where people know them, or have a label elsewhere
- The list does not scroll, because that would cut the tooltips. A horizontal one wraps

### Vertical

`orientation="vertical"` puts the tabs to the left of the panel. The list takes at most 40 % of the
width, and long labels wrap. Give the component a height to make a long list scroll on its own.

The `trailing` slot adds content at the end of every tab button, here a
[status lamp](/vue/status-lamp).

```vue
<script setup>
  const tabs = [
    { id: 'rav', label: 'Rav Havn', icon: 'home' },
    { id: 'neon', label: 'Neon Sølv', icon: 'calendar' },
  ];
  const status = {
    rav: { state: 'ok', text: 'online' },
    neon: { state: 'idle', text: 'offline' },
  };
</script>

<template>
  <GTTabs orientation="vertical" :tabs="tabs" aria-label="Bands">
    <template #trailing="{ tab }">
      <GTStatusLamp :state="status[tab.id].state" :state-label="status[tab.id].text" size="sm" />
    </template>
    <GTTabPanel id="rav"><p>Rav Havn play Viking Metal.</p></GTTabPanel>
    <GTTabPanel id="neon"><p>Neon Sølv play Smørrebrød Soul.</p></GTTabPanel>
  </GTTabs>
</template>
```

The trailing content is part of the tab button, so its text is read as part of the tab's name ("Rav
Havn online"):

- Give it words when it carries information (`state-label` on the lamp), in the language of the
  page.
- Mark it `aria-hidden="true"` when it is decoration only.
- Do not put links, buttons or other controls in it: a tab cannot contain another control.

Long labels wrap. To cut them instead, style the label's own element:

```css
.my-tabs .gt-tabs__label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
```

The `after-list` slot goes right after the list, under it when vertical. It is outside the
`tablist`, so it may hold links and buttons. It stays in view when a long list scrolls.

```vue
<GTTabs orientation="vertical" :tabs="tabs" aria-label="Bands">
  <template #after-list>
    <GTButton variant="link" @click="addBand">Add a band</GTButton>
  </template>
</GTTabs>
```

### When the panel changes

The old panel is gone at once and the new one slides in, so what is below the tabs moves once, straight to
its place. There is nothing to wait for before the next click.

### Ask before leaving a tab {#before-change}

`before-change` is asked before another tab is chosen, with the wanted and the current id. Return
`false` to stay. It may return a promise, so a dialog can ask: until it is answered, the current tab
stays selected, keeps its panel and nothing is emitted.

```vue
<script setup>
  import { ref } from 'vue';

  const unsaved = ref(true);
  const asking = ref(false);
  let answer = () => {};

  function askFirst() {
    if (!unsaved.value) return true;
    asking.value = true;
    return new Promise(resolve => (answer = resolve));
  }
  function leave() {
    answer(true);
    asking.value = false;
  }
</script>

<template>
  <GTTabs :tabs="tabs" :before-change="askFirst">…</GTTabs>
  <GTConfirmDialog
    v-model:open="asking"
    title="Leave without saving?"
    confirm-label="Leave"
    cancel-label="Stay"
    @confirm="leave"
    @cancel="answer(false)"
  />
</template>
```

- A tab set from outside, through `v-model`, is not asked about.
- When another tab is chosen before the answer comes, only the newest choice counts.
- With the arrow keys, focus moves to the new tab when the answer is yes.

---

## GTTabs Props

| Prop           | Type                                                        | Default        | Description                                                   |
| -------------- | ----------------------------------------------------------- | -------------- | ------------------------------------------------------------- |
| `tabs`         | `TabItem[]`                                                 | **required**   | Tab definitions                                               |
| `modelValue`   | `string`                                                    | first tab ID   | Active tab (v-model)                                          |
| `variant`      | `'underline' \| 'segment' \| 'pill'`                        | `'underline'`  | Visual variant                                                |
| `orientation`  | `'horizontal' \| 'vertical'`                                | `'horizontal'` | `vertical` puts the list left of the panel                    |
| `size` | `'sm' \| 'md'` | `'md'` | `sm` for tight places |
| `wrap` | `boolean` | `false` | Tabs that do not fit go to the next line; not when vertical |
| `fit` | `boolean` | `false` | `segment`: tabs only as wide as their text |
| `controlsNowrap` | `boolean` | `false` | What is in [`controls`](#controls) stays on one line and shrinks |
| `iconOnly` | `boolean` | `false` | [Icons alone](#icon-only), with the label as a tooltip |
| `listPosition` | `'start' \| 'end'` | `'start'` | Side of the panel the list is on when vertical |
| `ariaLabel`    | `string`                                                    | `'Tabs'`       | Accessible label for tab list                                 |
| `beforeChange` | `(to, from) => boolean \| void \| Promise<boolean \| void>` | —              | [Asked before the tab changes](#before-change); `false` stays |

### TabItem

| Property | Type     | Description                                              |
| -------- | -------- | -------------------------------------------------------- |
| `id`     | `string` | Unique identifier                                        |
| `label`  | `string` | Tab label text                                           |
| `icon`   | `string` | Optional icon name (all tabs must have icon if one does) |

## GTTabPanel Props

| Prop | Type     | Description             |
| ---- | -------- | ----------------------- |
| `id` | `string` | Must match a TabItem.id |

## Slots

| Slot       | Description                                                         |
| ---------- | ------------------------------------------------------------------- |
| `default`  | `GTTabs`: one `GTTabPanel` per tab. `GTTabPanel`: the panel content |
| `trailing` | `GTTabs`: end of every tab button, with `{ tab, active }`           |
| `after-list` | `GTTabs`: right after the tab list, e.g. a button that adds a tab |
| `controls` | `GTTabs`: [beside a horizontal list](#controls), under it when narrow |

## Events

| Event               | Payload  | Description                                                      |
| ------------------- | -------- | ---------------------------------------------------------------- |
| `update:modelValue` | `string` | Active tab changed; not sent when the active tab is chosen again |

---

## Accessibility

- `role="tablist"` on tab bar, `role="tab"` on each button, `role="tabpanel"` on panels
- `aria-selected` and `aria-labelledby` are linked, and `aria-controls` when the tab has a `GTTabPanel`
- Keyboard: Arrow left/right cycles tabs (up/down when vertical, where the list also gets
  `aria-orientation="vertical"`), Home/End jumps to first/last, Enter/Space activates
- Active tab has `tabindex="0"`, inactive tabs have `tabindex="-1"` (roving tabindex)
- No disabled tabs — all tabs are always visible and active
- Icons are decoration beside the label. With `icon-only` the label is still in the tab, for screen readers

---

## CSS Classes

| Class                   | Element                                        |
| ----------------------- | ---------------------------------------------- |
| `.gt-tabs`              | Root container                                 |
| `.gt-tabs--underline`   | Underline variant                              |
| `.gt-tabs--segment`     | Segment variant                                |
| `.gt-tabs--pill`        | Pill variant                                   |
| `.gt-tabs--vertical`    | Vertical orientation                           |
| `.gt-tabs--sm` | Small tabs |
| `.gt-tabs--wrap` | Tabs that go to the next line |
| `.gt-tabs--fit` | Segments as wide as their text |
| `.gt-tabs--controls` | Tabs with something in the `controls` slot |
| `.gt-tabs--controls-nowrap` | Controls that stay on one line |
| `.gt-tabs--icon-only` | Icons without a visible label |
| `.gt-tabs--list-end` | Vertical, with the list after the panel |
| `.gt-tabs__list`        | Tab button row, a column when vertical         |
| `.gt-tabs__tab`         | Single tab button                              |
| `.gt-tabs__tab--active` | Active tab                                     |
| `.gt-tabs__icon`        | Tab icon                                       |
| `.gt-tabs__trailing`    | Box around the `trailing` slot                 |
| `.gt-tabs__label` | The label of a tab |
| `.gt-tabs__after-list` | Box around the `after-list` slot |
| `.gt-tabs__controls` | Box around the `controls` slot |
| `.gt-tabs__panels`      | Box around the panels (no box when horizontal) |
| `.gt-tabs__panel`       | Content panel                                  |

---

## Design system

The CSS-only version is documented in the [Design System — Tabs](/web/c-tabs) reference.
