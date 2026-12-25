---
'@grundtone/mcp': minor
---

The server now covers the whole design system. Three new tools: `grundtone_search_css` finds the CSS
classes, with declarations, breakpoint prefixes and optional custom properties;
`grundtone_search_scss` finds the SCSS mixins and functions; `grundtone_search_exports` finds the
helper functions, composables, constants and types of `@grundtone/utils`, `@grundtone/core` and
`@grundtone/vue`, with signatures. `grundtone_list_tokens` also gives the dark value of each colour.
A search puts a match in the name before one in the description. `typescript` is no longer installed
with the package.
