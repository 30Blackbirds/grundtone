# Split Pane

Two panes with a draggable divider, side by side or one above the other. Follows the WAI-ARIA window
splitter pattern: the divider is a focusable separator that arrow keys move, and Enter collapses and
restores the first pane. Drag works with mouse, touch and pen.

## Demo

<SplitPaneDemo />

## Installation

```vue
<script setup>
import { GTSplitPane } from '@grundtone/vue';
</script>
```

In Nuxt, `GTSplitPane` is auto-imported.

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { GTSplitPane } from '@grundtone/vue';

const size = ref(25);
</script>

<template>
  <GTSplitPane
    v-model:size="size"
    class="editor"
    :min="15"
    :max="50"
    collapsible
    persist-key="editor-sidebar"
    label="Resize sidebar"
  >
    <template #start><GTTreeView :items="files" /></template>
    <template #end><main>…</main></template>
  </GTSplitPane>
</template>

<style>
.editor {
  block-size: 100dvh;
}
</style>
```

- `size` is the first pane, in `unit`: percent of the container (default) or `px`.
- `min` and `max` limit the first pane, `endMin` and `endMax` the second. In percent, or in pixels
  once the container has been measured.
- The split fills its container's width. Give it a height (or place it in a flex or grid area) for
  the panes to scroll on their own.
- `collapsible`: Enter hides the first pane and brings it back at the same size. Arrow keys and
  dragging bring it back too. `v-model:collapsed` reads and sets it.
- A double-click on the divider resets to `defaultSize`.
- `persistKey` stores size and collapsed state in `localStorage`. It is read after mount, so the
  server render and hydration use `size` or `defaultSize`.
- `stackBelow` stacks the panes without a divider when the container is narrower (in px). Stacked
  panes share the container's height; set `block-size: auto` on `.gt-split-pane--stacked` to let
  them flow. Without `stackBelow` the split stays a split; the panes shrink and scroll, and nothing
  overflows the page.

### Vertical, in pixels

```vue
<GTSplitPane
  orientation="vertical"
  unit="px"
  :default-size="240"
  :min="120"
  :end-min="160"
  label="Resize preview"
>
  <template #start>…</template>
  <template #end>…</template>
</GTSplitPane>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Side by side, or one above the other |
| `v-model:size` | `number` | — | Size of the first pane |
| `defaultSize` | `number` | `50` | Size without `size`; double-click resets to it |
| `unit` | `'%' \| 'px'` | `'%'` | Unit of every size |
| `min` / `max` | `number` | — | Limits of the first pane |
| `endMin` / `endMax` | `number` | — | Limits of the second pane |
| `step` | `number` | `5` (`%`), `20` (`px`) | Arrow key step |
| `collapsible` | `boolean` | `false` | Enter collapses and restores the first pane |
| `v-model:collapsed` | `boolean` | — | First pane collapsed |
| `persistKey` | `string` | — | `localStorage` key to remember the split |
| `stackBelow` | `number` | — | Container width (px) below which the panes stack |
| `label` | `string` | `'Resize panes'` | Accessible name of the divider |
| `valueText` | `(size, unit) => string` | `'30%'`, `'240 px'` | `aria-valuetext` of the divider |
| `collapsedText` | `string` | `'Collapsed'` | `aria-valuetext` while collapsed |

### Exported types

| Type | Description |
|------|-------------|
| `SplitPaneProps` | The props above |
| `SplitPaneOrientation` | `'horizontal' \| 'vertical'` |
| `SplitPaneUnit` | `'%' \| 'px'` |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:size` | `number` | The size changed (drag, keys, double-click, stored value) |
| `update:collapsed` | `boolean` | The first pane collapsed or came back |

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `start` | — | First pane: left, or top |
| `end` | — | Second pane: right, or bottom |

## Keyboard

The divider is one tab stop between the panes.

| Key | Action |
|-----|--------|
| Left / Up | Make the first pane smaller by `step` |
| Right / Down | Make the first pane larger by `step` |
| Home / End | First pane to its smallest / largest size |
| Enter | Collapse or restore the first pane (`collapsible`) |

## Accessibility

- The divider is `role="separator"` with `aria-orientation`, `aria-valuenow`, `aria-valuemin`,
  `aria-valuemax`, `aria-valuetext` and `aria-controls` pointing at the first pane.
- A collapsed pane gets `hidden`, so nothing inside it can be reached by Tab.
- The divider's hit area is wider than its line, and it highlights on hover and drag; keyboard focus
  shows the focus ring.
- Size changes animate only under `prefers-reduced-motion: no-preference`, and never during a drag.

## CSS Classes

| Class | Description |
|-------|-------------|
| `gt-split-pane` | Wrapper; `--horizontal` / `--vertical`, `--stacked`, `--dragging`, `--collapsed` |
| `gt-split-pane__pane` | A pane; `--start` / `--end` |
| `gt-split-pane__divider` | The separator |

Plain CSS (without the `gt-` prefix): `.split-pane` with the same elements.

## CSS Tokens

| Token | Default | Description |
|-------|---------|-------------|
| `--gt-split-pane-divider` | `0.5rem` | Width of the divider's hit area |
| `--gt-split-pane-size` | `50%` | Size of the first pane; set by the component, set it yourself in plain CSS |

The line is `--color-border-strong`, on hover and drag `--color-primary`; the focus ring is
`--color-focus`.
