---
'@grundtone/email': minor
---

A window, a dark theme and a line for when the button does not work

- `window` on the layout, on a template and in the compile options: the card gets an outline and a
  striped title bar, without pictures. A client that drops gradients shows a plain bar
- `darkTheme`: the colours for clients in dark mode, for every block
- `fallbackLink`: a small line with the address in full, in the card or below it
- `buttonBorder` gives the primary button an outline, and `outline` gives it to an infobox
- `fullWidth` makes a button as wide as the card
- `layout.bodyText` sets the colour of the text below the card
- Headings are real `<h1>` and `<h2>` elements. They look the same. If you put a heading element in
  `text` yourself, take it out

Without the new options an email looks as before.
