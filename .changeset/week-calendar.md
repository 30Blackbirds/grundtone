---
'@grundtone/vue': minor
'@grundtone/nuxt': minor
'@grundtone/mcp': minor
---

Add `GTWeekCalendar`: a day, week and month calendar for bookings. Events are placed by time in an
IANA time zone with `Intl` only, overlapping events sit side by side, and the state (confirmed,
pending, held) is shown by look and named in the accessible name. Empty slots can be picked by click
or Enter/Space, the grid has a roving tabindex with arrow keys, and narrow containers get a sideways
layout with days as rows. All texts are props with English defaults. Events are neutral by default
and take their colours from `--gt-week-calendar-<state>-<part>` tokens, and `tagShape` picks a pill
or square tag chip. The Nuxt module registers it and the MCP catalog lists it.
