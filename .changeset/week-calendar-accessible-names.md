---
'@grundtone/vue': patch
---

GTWeekCalendar: accessible names now hold the visible text (WCAG 2.5.3, axe
`label-content-name-mismatch`).

- A cell in the day and week views is named by its content: day and hour, the day marker and its
  events. It no longer has an `aria-label`, so select it by role and name instead of by that
  attribute.
- An event's name uses the time shown on it, `10–18` instead of `10:00–18:00`. `eventLabel` gets the
  same text.
