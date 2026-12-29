---
'@grundtone/design-system': patch
'@grundtone/vue': patch
---

The classes without Vue look like the Vue components in more places:

- `.modal__body` scrolls when it is too tall, and the title and buttons stay in view. Before, the
  whole dialog scrolled. The dialog can now use the full height between the margins, also on a phone
  with a browser bar.
- `.nav-link__link` fades its background and has a line height of its own, and so do
  `.tree-view__row` and `.divider--labelled`.
- `.avatar` and `.toggle-label` use the base font.
- `.anchor-links__link` and `.details__arrow` move at the speed of the theme.
