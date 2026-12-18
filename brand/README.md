# Brand sources

Source files for the grundtone identity. Built assets live in `packages/core/assets/` (published
with `@grundtone/core`) and `apps/web/public/`.

## `iconic-mark/`

The iconic mark as 1281x1281 PNGs, one per colour pair, from the original logo delivery.
`apps/web/scripts/vendor-hero-icons.mjs` reads these files to build the hero images in
`apps/web/public/hero/`, and CI checks that the built images still match them.

## Full lockup

`packages/core/assets/lockup-full*.svg` carry the endorsed-brand line "-a part of 30blackbirds". The
line is set in IBM Plex Sans Medium (the typeface of the original artwork), converted to outlines,
with no tracking and default kerning. It spans the same left and right edges as the line it replaced
(x 295.26 to 1275.12), and its ascenders sit the same distance below the blocks (y 385.46), so the
viewBox is 1280 x 474.87.

IBM Plex Sans is licensed under the SIL Open Font License 1.1.
