---
'@grundtone/vue': minor
'@grundtone/nuxt': minor
'@grundtone/design-system': minor
'@grundtone/mcp': patch
---

Controls for editors.

- New `GTIconButton`: a button with only an icon, whose required `label` is its accessible name and
  its tooltip.
- `useToast` takes an `action` (`{ label, onClick }`), a button in the toast such as Undo. `GTToast`
  has `actionLabel` and emits `action`.
- `GTBreadcrumb`: an item with a `value` is a button that emits `select`, for a path that chooses
  something on the same page. `.breadcrumb__link` also works on a `<button>`.
- `GTTreeView` has `toggleOn`: with `chevron`, choosing a row does not open or close it.
- `GTTooltip` is as wide as its text, up to 250 px, instead of as narrow as what it sits on, and
  stays inside the window.
