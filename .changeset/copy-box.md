---
'@grundtone/vue': minor
'@grundtone/nuxt': minor
'@grundtone/mcp': patch
---

New `GTCopyBox`: a value to copy and pass on, such as a new key or an invitation's link. It has a
heading, a value that wraps, a copy button and a hint. When the browser refuses the clipboard, the
value is selected and the box says what to do.

New `GTCopyButton`: the button on its own, for a value that is already on the page.

`GTCodeBlock` says "Could not copy" when the browser refuses the clipboard, where it used to say
nothing. The text is the new `failedText` prop.
