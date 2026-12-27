---
'@grundtone/vue': patch
'@grundtone/design-system': patch
'@grundtone/mcp': patch
---

`GTAppShell`: the page no longer scrolls past the shell. A label only for screen readers in the
page's own content could push the sidebar and the top bar out of view. The body of `GTModal`, the
body of a `GTCard` with `fill`, and the panes of `GTSplitPane` hold such labels too.

Content with `position: absolute` in these parts is now placed against the part that scrolls, and no
longer against the page, unless something inside it is positioned.
