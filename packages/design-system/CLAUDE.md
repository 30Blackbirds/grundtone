# @grundtone/design-system

Pure HTML + CSS design system. No JavaScript required (behaviors are optional). This is the
foundation — all framework implementations (Vue, Nuxt, RN) are layers on top.

## Installation

```bash
npm install @grundtone/design-system
```

```html
<link rel="stylesheet" href="node_modules/@grundtone/design-system/dist/index.css" />
```

## SCSS Token API

Available via `@use '@grundtone/design-system/src/lib.scss' as tokens;`

```scss
// Colors
tokens.color('primary')          // → var(--color-primary)
tokens.color('text-secondary')   // → var(--color-text-secondary)
tokens.color('error')            // → var(--color-error)

// Typography
tokens.font-size('base')         // xs | sm | base | lg | xl | 2xl | 3xl | 4xl | 5xl
tokens.font-weight('medium')     // thin | light | normal | medium | semibold | bold | extrabold
tokens.font-family('base')       // base | heading | mono
tokens.line-height('normal')     // none | tight | snug | normal | relaxed | loose

// Spacing
tokens.space('md')               // xs | sm | md | lg | xl | 2xl | 3xl | 4xl

// Border radius
tokens.radius('md')              // none | xs | sm | md | lg | xl | 2xl | 3xl | full

// Border width
tokens.border-width('medium')     // thin | medium | thick

// Shadows
tokens.shadow('md')              // none | xs | sm | md | lg | xl | 2xl | inner | hard

// Z-index
tokens.z-index('modal')          // dropdown | sticky | fixed | modal-backdrop | modal | popover | tooltip | toast

// Animation
tokens.duration('fast')          // fast | base | slow
tokens.ease('ease-out')          // ease | ease-in | ease-out | ease-in-out | linear
```

Optional CSS tokens (set them on `:root` or any element; each has a default where it is used):
`--desk-dot-gap`, `--desk-dot-size`, `--titlebar-stripe-width`, `--titlebar-gap-width`,
`--titlebar-stripe-offset`, `--titlebar-height`, `--titlebar-close-size`, `--rise-distance`,
`--rise-duration`.

Text colours: `text-secondary` for supporting text on every plain surface; `text` on tints.
`text-tertiary` (2.07:1 on white) is for decoration only: separators and decorative icons, never
labels, captions or placeholders. Red text on a tint is `error-dark`, not `error`. Control borders
are `border-medium` (3:1 or more); `border-light` is for dividers. The default values are checked in
`packages/core/src/theme-contrast.test.ts`.

Dark mode follows the system. `data-theme="dark"` or `"light"` on `<html>` picks one mode for every
colour token.

## Component CSS Classes

All components use BEM naming. Classes are unprefixed in SCSS source but some use configurable
prefix in Vue.

| Component     | Base Class       | Modifiers                                                                                                                         |
| ------------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Accordion     | `.accordion`     | `--bordered`, `--card`                                                                                                            |
| Alert         | `.alert`         | `--info`, `--success`, `--warning`, `--error`                                                                                     |
| Badge         | `.badge`         | `--info`, `--success`, `--warning`, `--error`, `--neutral`, `--sm`, `--md`                                                        |
| Card          | `.card`          | `--bordered`, `--flat`, `--window`, `--nav`, `--horizontal`, `__titlebar`                                                         |
| Date Input    | `.date-input`    | `__field`, `__label`, `__input--day`, `__input--month`, `__input--year`                                                           |
| Details       | `.details`       | `--default`, `--subtle`, `--card`                                                                                                 |
| Input         | `.input`         | `--sm`, `--md`, `--lg`, `--error`, `--disabled`, `--readonly`                                                                     |
| Menu Bar      | `.menu-bar`      | `__start`, `__menus`, `__end` (holds `.overflow-menu`)                                                                            |
| Select        | `.select`        | `--sm`, `--md`, `--lg`, `--error`                                                                                                 |
| Skip Link     | `.skip-link`     | (visible on `:focus` only)                                                                                                        |
| Split Pane    | `.split-pane`    | `--horizontal/vertical`, `--stacked`, `--dragging`, `__pane--start/end`, `__divider`                                              |
| Sortable List | `.sortable-list` | `__item` (`--dragging`, `--move`), `__handle`, `__content`, `__moves` (`__up`, `__down`), `__actions`, `--dragging`, `--disabled` |
| Status Lamp   | `.status-lamp`   | `--ok/warning/error/idle/busy/scheduled`, `--pulse` with busy, `--sm`, `--md`                                                     |
| Tabs          | `.tabs`          | `--underline`, `--segment`, `--pill`                                                                                              |
| Toggle        | `.toggle`        | `--sm`, `--md`, `--lg`, `--checked`                                                                                               |
| Tree View     | `.tree-view`     | `__tree`, `__group`, `__item`, `__row` (`--actions`), `__toggle--open`, `__actions`                                               |

Date Input fields are `2ch`/`4ch` wide plus the input padding and border, and wrap in narrow
columns. Their rules are scoped under `.date-input`, so they beat the `width: 100%` of `.input`.

`.select` inherits `line-height` like the `input` element reset, so `--sm/md/lg` are as high as
`.input`. Keep the two in step when either changes.

### Form field pattern

```html
<div class="input-field">
  <label class="input-label" for="name">Name <span class="input-label__required">*</span></label>
  <p class="input-help">Help text between label and input</p>
  <input id="name" class="input input--md" type="text" required aria-required="true" />
</div>
```

Error state: add `input--error` to input, replace `.input-help` with `.input-error[role="alert"]`.

## Vanilla JS Behaviors

Optional — for HTML-only usage without Vue.

```html
<script src="node_modules/@grundtone/design-system/dist/behaviors.umd.global.js"></script>
<script>
  Grundtone.initAll();
</script>
```

| Behavior      | Selector                                         | What it does                                          |
| ------------- | ------------------------------------------------ | ----------------------------------------------------- |
| Accordion     | `.accordion`                                     | Expand/collapse items, toggle-all, keyboard nav       |
| Tabs          | `.tabs`                                          | Tab switching, arrow key navigation, panel visibility |
| Table         | `.table[data-sortable], .table[data-selectable]` | Column sorting, row selection with checkboxes         |
| Carousel      | `.carousel`                                      | Slide/fade navigation, touch, keyboard, autoplay      |
| Toggle        | `.toggle`                                        | Checked state, change event                           |
| Alert         | `.alert[data-dismissible]`                       | Close button, `gt:dismiss` event                      |
| CookieMessage | `.cookie-message`                                | Accept/reject/settings, custom events                 |
| AnchorLinks   | `.anchor-links`                                  | Smooth scroll, active link highlight                  |
| Modal         | `.modal`                                         | Open/close, backdrop, Escape key, focus trap          |
| OverflowMenu  | `.overflow-menu`                                 | Toggle panel, outside click, keyboard nav             |
| BackToTop     | `.back-to-top`                                   | Show on scroll, smooth scroll to top                  |
| Tooltip       | `.tooltip`                                       | Hover/click show/hide, position flip, Escape          |
| Toast         | `.toast`                                         | Close button, auto-dismiss countdown                  |
| Stepper       | `.stepper`                                       | Step click navigation, completed state                |
| SearchField   | `.search-field`                                  | Enter submit, clear event, form integration           |

## Utility Classes

Responsive variants via breakpoint prefixes (`sm:`, `md:`, `lg:`, `xl:`, `2xl:`).

Categories: spacing, display, flex, grid, text alignment, text color, background, border, radius,
shadow, opacity, sizing, position, z-index, transitions, aspect-ratio, interactivity, typography,
containers, container queries, lists (`list-none`: no markers, indent or item margin; add
`role="list"` for Safari).

## Build

```bash
pnpm --filter @grundtone/design-system build
# Outputs: dist/index.css, dist/behaviors.js, dist/behaviors.umd.global.js
```
