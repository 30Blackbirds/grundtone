---
'@grundtone/vue': minor
'@grundtone/mcp': patch
---

GTTabs:

- New prop `orientation`. `vertical` puts the tab list to the left of the panel, moves with the up
  and down arrow keys and sets `aria-orientation="vertical"`. The default is `horizontal`.
- New slot `trailing` (`{ tab, active }`) at the end of every tab button, such as a status lamp.
- The default `ariaLabel` is now `Tabs` (before: `Faner`). Set `ariaLabel` for another language.
- The panels are now wrapped in `.gt-tabs__panels`, which takes no box when horizontal. A selector
  such as `.gt-tabs > .gt-tabs__panel` no longer matches.
- MCP: republished so the catalog includes the new prop.
