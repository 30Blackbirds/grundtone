---
'@grundtone/vue': patch
'@grundtone/design-system': patch
'@grundtone/nuxt': patch
---

- GTCard `variant="window"` now renders its body as normal body text (base font size and the `text`
  colour) instead of the small, muted description style. Other variants are unchanged.
- GTAppShell's skip link now has visible-on-focus text, so it has an accessible name. The text
  defaults to "Spring til indhold" and can be changed with the new `skipLinkLabel` prop.
- GTRadioGroup no longer puts `aria-required` on its `<fieldset>`, where it is not allowed.
  `required` is now set on the radio inputs.
- The `@grundtone/nuxt` `theme` module option is typed as `Theme`, so the result of `createTheme()`
  can be passed without a cast.
