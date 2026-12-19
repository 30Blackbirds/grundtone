---
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/nuxt': minor
'@grundtone/mcp': patch
---

New components and additions for admin-style apps:

- `GTAvatar`: photo or initials, `xs`–`xl`, circle or square, falls back to initials when the photo
  fails, `decorative` for use next to a visible name.
- `GTNavLink` and `GTNavList`: side-navigation item with icon, `current` (`aria-current="page"`),
  unread `dot` with screen-reader text, router support through `as` + `to`, and nested sub-items
  that expand and collapse with an accessible toggle.
- `GTCountdown`: m:ss countdown from `seconds` or to `until`, emits `done`, a polite live region
  that announces at the start, at intervals and at zero (not every second), slot wording, SSR safe.
- `GTCheckList`: can / cannot list with check and cross icons and overridable screen-reader prefixes
  (`Kan` / `Kan ikke`).
- `GTDivider`: horizontal rule with an optional readable centred label and spacing sizes.
- `GTButton`: new `link` variant that looks like a text link and stays a button, or an anchor
  through `as`.
- `GTOverflowMenu` items take optional `description`, `avatar`, `current` and `dot`, so the menu can
  be used as a switcher. Existing items render as before.
- Design system: plain CSS for `.avatar`, `.divider`, `.check-list`, `.nav-list` / `.nav-link` and
  the richer overflow-menu items.
- Nuxt: the new components are auto-imported.
- MCP: republished so the catalog includes the new components; tests guard the catalog.
