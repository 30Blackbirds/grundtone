---
'@grundtone/vue': minor
'@grundtone/design-system': minor
---

Window cards with a close button, and raised buttons.

- `GTCard variant="window"` takes the title bar options of the window modal: `closePosition`,
  `closeIcon`, `closeLabel` and `titleAlign`. `closable` adds the close button, which emits `close`.
- `GTCard variant="window" fill` is as high as its container. The body fills it without padding and
  scrolls inside it.
- `GTButton raised` stands up from the surface with a thicker bottom edge and goes down while
  pressed. `.buttons-raised` on an ancestor does it for every button inside, and `--button-raise`
  sets the height of the edge (default `2px`).
- The HTML classes follow: `.card__close`, `.card__close--box`, `.card--title-center`,
  `.card--fill`, `.btn-raised`, and the mixins `button-raised`, `button-raised-plain` and
  `window-close`.
- Docs: why `--shadow-hard-color` on `:root` has no effect when a theme is applied at run time.

Nothing changes for existing cards and buttons.
