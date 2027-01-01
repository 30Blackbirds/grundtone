# Tabs

Minimalist tab variants: underline, segment, pill.

---

## Classes

| Class | Purpose |
| --- | --- |
| `.tabs` | Root container |
| `.tabs--underline` | Underline active indicator |
| `.tabs--segment` | Recessed track with raised active |
| `.tabs--pill` | Pill-shaped active background |
| `.tabs--sm` | Small tabs, 28 px high |
| `.tabs--fit` | With `.tabs--segment`: tabs only as wide as their text |
| `.tabs--wrap` | Tabs that do not fit go to the next line instead of scrolling |
| `.tabs__list` | Tab button row (flex) |
| `.tabs__tab` | Tab button |
| `.tabs__tab--active` | Active state |
| `.tabs__icon` | Tab icon |
| `.tabs__panel` | Content panel |

---

## Variants

### Underline

<CodePreview name="c-tabs-underline" />

### Segment

<CodePreview name="c-tabs-segment" />

### Pill

<CodePreview name="c-tabs-pill" />

The list must be a direct child of `.tabs`, and the tabs direct children of the list: that keeps the variant
away from other tabs inside a panel. The `segment` variant follows `--gt-tabs-background`, `--gt-tabs-border`,
`--gt-tabs-radius`, `--gt-tabs-active-background`, `--gt-tabs-active-shadow` and `--gt-tabs-tab-padding`; see
[the Vue component](/vue/tabs#segment-style).

---

## Accessibility

- Tab list: `role="tablist"`
- Tabs: `role="tab"`, `aria-selected`, `aria-controls`, `tabindex`
- Panels: `role="tabpanel"`, `aria-labelledby`
- Keyboard: Arrow keys cycle, Enter/Space activates
- Never disable tabs — remove them or explain empty content
