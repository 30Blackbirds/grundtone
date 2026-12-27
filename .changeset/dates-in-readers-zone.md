---
'@grundtone/utils': minor
'@grundtone/mcp': patch
---

`formatDate` and `formatRelativeTime` read a moment in the reader's own time zone by default. The
default was `Europe/Copenhagen`.

To keep Danish time for everyone, or when a server renders the date, pass
`timeZone: 'Europe/Copenhagen'`. Bare dates such as `'2027-06-30'` are not affected.
