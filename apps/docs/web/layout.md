# Layout (Stack, Cluster, Page Header)

Three small layout classes in `@grundtone/design-system`, all using the spacing tokens for gaps.
Vue wrappers: [`GTStack`](/vue/stack), [`GTCluster`](/vue/cluster) and
[`GTPageHeader`](/vue/page-header). Page width is set by the [containers](/web/containers).

For one-off cases the flex and gap utilities (`flex`, `flex-col`, `gap-*`, `items-*`, `justify-*`)
still work; these classes name the common patterns.

---

## Stack

Children in a column with an even gap.

| Class | Purpose |
| --- | --- |
| `.stack` | Flex column, gap `--space-md` |
| `.stack--gap-{none,xs,sm,md,lg,xl,2xl,3xl}` | Gap from `--space-{size}` |

```html
<div class="stack stack--gap-lg">
  <label>Name <input /></label>
  <label>Email <input /></label>
  <button>Save</button>
</div>
```

## Cluster

A row that wraps when there is no room.

| Class | Purpose |
| --- | --- |
| `.cluster` | Wrapping flex row, centred items, gap `--space-md` |
| `.cluster--gap-{none,xs,sm,md,lg,xl,2xl,3xl}` | Gap |
| `.cluster--align-{start,center,end,baseline,stretch}` | `align-items` |
| `.cluster--justify-{start,center,end,between}` | `justify-content` |

```html
<div class="cluster cluster--gap-sm cluster--justify-between">
  <span class="tag">Rock</span>
  <button class="btn">Add</button>
</div>
```

## Page header

A title with actions; the actions wrap below the title on narrow screens.

| Class | Purpose |
| --- | --- |
| `.page-header` | Wrapping flex row, space between |
| `.page-header__text` | Title and description |
| `.page-header__title` | The heading (use `h1`, or a lower level) |
| `.page-header__description` | Text under the title |
| `.page-header__actions` | Buttons |

```html
<header class="page-header">
  <div class="page-header__text">
    <h1 class="page-header__title">Events</h1>
    <p class="page-header__description">Everything on the calendar.</p>
  </div>
  <div class="page-header__actions">
    <button class="btn">New event</button>
  </div>
</header>
```
