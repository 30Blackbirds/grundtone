# Skeleton

A grey placeholder in the shape of what is on its way, so that the page does not jump when it comes.

## Demo

<SkeletonDemo />

## Installation

```vue
<script setup>
import { GTSkeleton } from '@grundtone/vue';
</script>
```

In Nuxt, `GTSkeleton` is auto-imported.

## When to use

Use it when you know roughly what the content looks like: rows, cards, a profile. Use
[`GTSpinner`](/vue/spinner) when you do not, or for an action the user started.

[`GTTable`](/vue/table) (`loading`) and [`GTMediaGrid`](/vue/media-grid) (`loading`) have their own
placeholders.

## Usage

```vue
<ul :aria-busy="loading">
  <template v-if="loading">
    <li v-for="n in 5" :key="n" class="flex items-center gap-4">
      <GTSkeleton shape="circle" />
      <GTSkeleton :lines="2" />
    </li>
  </template>
  <template v-else>…</template>
</ul>
```

A line is as tall as a line of the text around it, so put the skeleton where the text will be. For a
heading, put it inside the heading's class.

```vue
<GTSkeleton width="12rem" />
<GTSkeleton shape="block" height="8rem" />
<GTSkeleton shape="circle" width="4rem" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `shape` | `'text' \| 'block' \| 'circle'` | `'text'` | Lines of text, a box, or an avatar |
| `lines` | `number` | `1` | Number of text lines. The last of several is shorter |
| `width` | `string` | full width, `2.5rem` for a circle | CSS width |
| `height` | `string` | `6rem` | CSS height of a block |

## Accessibility

- The skeleton is `aria-hidden`: there is nothing to read.
- Put `aria-busy="true"` on the element that is loading, and say it in words once, for example with a
  visually hidden `role="status"`.
- The pulse is off under `prefers-reduced-motion`.

## CSS Classes

| Class | Description |
|-------|-------------|
| `gt-skeleton` | Wrapper |
| `gt-skeleton--text` / `--block` / `--circle` | Shape |
| `gt-skeleton__bar` | One bar |

Plain CSS: `.skeleton` on an element that you give a size.
