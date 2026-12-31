---
'@grundtone/vue': minor
'@grundtone/design-system': patch
'@grundtone/mcp': patch
---

- `GTSearchField` and `GTSlider` emit `focus` when they are entered and `blur` when they are left,
  as the other fields do. Moving between their own parts emits nothing
- `GTFileUpload` and `.file-upload__dropzone`: the drop zone shows when the keyboard has reached it
- `GTDatePicker`: the calendar has a name for screen readers, the label and the month it shows
- `GTWeekCalendar`: the column with the hours has a header for screen readers, "Time". Change it
  with `labels.hours`
