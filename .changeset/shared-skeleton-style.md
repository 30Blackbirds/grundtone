---
'@grundtone/design-system': patch
'@grundtone/vue': patch
---

One shared loading placeholder style. The new `skeleton-pulse` mixin and `gt-skeleton-pulse`
keyframes (off under `prefers-reduced-motion`) replace the separate table and media grid pulses, and
a `.skeleton` utility is added. Class names are unchanged; the pulse is now 1.5s to 50% opacity for
both components.
