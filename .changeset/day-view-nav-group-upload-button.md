---
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/mcp': patch
---

- `GTWeekCalendar`: in a narrow container the day view keeps its hours downwards and fits the width.
  Before, it turned sideways and scrolled, as the week view still does
- `GTNavLink`: `:collapsible="false"` shows the sub-items always, without a button. Without `href`
  and `to` the item is a heading that names them
- `GTFileUpload`: `compact` has a button in place of the drop zone, with its text in `button-text`
