---
'@grundtone/utils': minor
'@grundtone/vue': minor
---

Fix `isValidEmail` and `formatDate`, and add `toIsoDate`.

- `isValidEmail` is now a deliberately loose client-side check. It accepts `+` tags, apostrophes and
  internationalised domains (`kim+band@example.org`, `o'neil@example.org`, `kim@blåbær.dk`) and
  still rejects whitespace, multiple `@`, empty domain labels and one-letter TLDs. The `email()`
  validator delegates to it.
- `formatDate` formats a bare `YYYY-MM-DD` string as that calendar day in any time zone (it used to
  show the previous day west of UTC). It takes an optional `{ timeZone }` for `Date` instances and
  full ISO timestamps, defaulting to `Europe/Copenhagen`; output for those inputs no longer depends
  on the process time zone.
- New `toIsoDate({ day, month, year })` returns `YYYY-MM-DD` for a valid date, otherwise `null`.
  `useDateField` exposes it as `isoValue`.
