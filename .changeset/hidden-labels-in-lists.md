---
'@grundtone/vue': patch
'@grundtone/design-system': patch
'@grundtone/mcp': patch
---

A long list no longer makes the whole page scroll because of labels that only screen readers get.
The label is now held by its component in GTStatusLamp, GTCheckList, GTCountdown, GTFileUpload,
GTKbd, GTSpinner, GTAccordion, GTCheckboxGroup, GTNavLink, GTSummaryList, GTTable, GTTagInput and
GTWeekCalendar, and in the same design-system classes.
