---
'@grundtone/design-system': patch
'@grundtone/vue': patch
---

Text contrast, with and without the `gt-` prefix:

- Text that carries information no longer uses `--color-text-tertiary` (2.07:1 on white). The token
  keeps its value and is now for decoration only, such as separators and decorative icons.
- `--color-text-secondary`: table headers, captions and footers, summary list labels, `.caption` and
  figure captions, chart descriptions and footers, error page descriptions, breadcrumb text, the
  pagination ellipsis and the rich text placeholder.
- `--color-text`, where the background is grey or tinted: accordion summaries, anchor links and
  their heading, autocomplete descriptions, empty and loading lines, chart tooltip labels and the
  labels of a stacked table.
- The danger item of the overflow menu uses `--color-error-dark` (6.16:1 in light mode, before:
  4.30:1). If your theme sets `error`, set `errorDark` too.
- GTSelect, GTAutocomplete and GTAddressInput: the help line gets the same size, colour and margin
  as on GTInput, and the required mark of GTSelect and GTAutocomplete is red.
