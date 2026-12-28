---
'@grundtone/design-system': patch
'@grundtone/vue': patch
'@grundtone/mcp': patch
---

The design system's own classes look like the Vue components in six places where they did not:

- `.input-help` and `.input-error` stand close to their field.
- `.check-list` and `.nav-list` have the same space between all items.
- `.accordion__summary` has a line of its own under the heading.
- `.tooltip` is as wide as its text, not as its trigger.
- `.toggle` has the same focus ring as other controls.

A disabled `GTToggle` shows that it cannot be clicked, and a click on it does not reach what is
behind it, for example a table row.
