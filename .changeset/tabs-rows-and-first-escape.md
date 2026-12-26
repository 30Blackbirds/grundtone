---
'@grundtone/vue': patch
---

`GTTabs`, vertical with the `after-list` slot: no more empty space below a panel that is higher than
the list, and the list no longer disappears when the tabs have a fixed height and the panel is
higher. `GTModal` and `GTDrawer`: Escape works from the moment they open, not only after the first
frame.
