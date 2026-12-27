---
'@grundtone/vue': patch
'@grundtone/design-system': patch
'@grundtone/mcp': patch
---

On phones: a long word in a stacked `GTTable`, such as an email address, wraps instead of being cut
off, and an open `GTModal`, `GTConfirmDialog` or `GTDrawer` keeps clear of toasts, so they no longer
cover its buttons.

Toasts now go away by themselves when the system asks for reduced motion.
