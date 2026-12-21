# @grundtone/mcp

## 0.2.8 - 2026-12-21

### Patch Changes

- [#410](https://github.com/30Blackbirds/grundtone/pull/410)
  [`b4319f7`](https://github.com/30Blackbirds/grundtone/commit/b4319f70c05b4c5d726d4522af5debbc845447c4)
  Thanks [@allanasp](https://github.com/allanasp)! - Building blocks for an application shell:

  - `GTOverflowMenu`: `#trigger` slot (the trigger stays the menu button), `groups` with visible
    labels (`role="group"`) and separators, per-item `icon`, `hint` and `hintLabel`, a `#footer`
    slot outside the menu, and `href` items that are real links (`target`, `rel`, `mailto:`) while
    still emitting `select`; `rel="noopener noreferrer"` is set for `target="_blank"`. An open menu
    keeps Escape to itself. `items` works as before.
  - `GTModal`: `variant="window"` (the window card's frame and title bar, from shared mixins),
    `size` (`sm`, `md` default, `lg`, `full`), `#titlebar` slot, `initialFocus`. Escape stops at the
    modal that handles it, so stacked layers close one at a time. A modal that mounts open now gets
    its focus trap and scroll lock.
  - `GTKbd`: keycaps for a key combination with platform labels (⌘ / Ctrl), SSR-safe, readable
    accessible name.
  - `GTCommandPalette`: combobox with a grouped listbox in a modal, built-in or caller filtering,
    loading, error and empty states, key hints, `#item-trailing` slot; `useCommandPaletteShortcut`
    for ⌘K / Ctrl+K.
  - Design system: plain CSS for `.kbd`, `.command-palette`, the new overflow-menu parts and the
    modal sizes and window variant; `window-frame`, `window-titlebar` and `window-title` mixins.
  - Nuxt: the new components and composable are auto-imported.
  - MCP: republished so the catalog includes the new components; tests guard the catalog.

## 0.2.7 - 2026-12-19

### Patch Changes

- [#399](https://github.com/30Blackbirds/grundtone/pull/399)
  [`9f15bc6`](https://github.com/30Blackbirds/grundtone/commit/9f15bc622b9ff3cf602804bdf51ce15fb09e6157)
  Thanks [@allanasp](https://github.com/allanasp)! - Card window variant and the tokens behind it:

  - Core: new border width scale `borderWidth` (`thin` 1px, `medium` 2px, `thick` 4px,
    `defaultBorderWidth`) and a `hard` shadow (offset, no blur) in `defaultShadowDefinitions`.
    `ShadowLayer` takes an optional `colorToken`, so a shadow can be drawn in a semantic colour that
    follows light and dark. `createTheme()` now also accepts `borderWidth` and `shadowDefinitions`
    overrides per mode; `theme.shadows` is derived from the merged definitions. `Theme.borderWidth`
    and `ThemeShadows.hard` are optional, so hand-built theme objects still type-check.
  - Design system: CSS custom properties `--border-width-thin|medium|thick` and `--shadow-hard`, the
    SCSS function `border-width()`, the `shadow-hard` utility, and `.card--window` with
    `.card__titlebar` / `.card__titlebar-actions`.
  - Vue: `GTCard` `variant="window"` renders a title bar (the `title` as its heading, plus a
    `titlebar` slot for controls such as a close button), a solid border, a hard offset shadow and
    the theme radius, using tokens only. `applyThemeToDOM()` sets the border width properties.
  - Vue: `GTButton` `as` is typed `string | Component`, so `:as="RouterLink"` needs no cast. Only a
    native `<button>` gets the `disabled` attribute (an `<a>` no longer renders `disabled="false"`).
    A disabled non-button renders `aria-disabled="true"`, drops `href` and `to`, takes
    `tabindex="-1"` and blocks click, Enter and Space; a disabled component renders as a plain
    `<a>`.
  - React Native: `shadowToRN(layers, colors)` resolves colour-token layers; new
    `borderWidthsToRN()`.
  - MCP: republished so the catalog describes the new card variant.

## 0.2.6 - 2026-12-19

### Patch Changes

- [#396](https://github.com/30Blackbirds/grundtone/pull/396)
  [`851f2a7`](https://github.com/30Blackbirds/grundtone/commit/851f2a7d086f25ac4bbcbd511e42f94bc3cdb91e)
  Thanks [@allanasp](https://github.com/allanasp)! - New components and additions for admin-style
  apps:

  - `GTAvatar`: photo or initials, `xs`–`xl`, circle or square, falls back to initials when the
    photo fails, `decorative` for use next to a visible name.
  - `GTNavLink` and `GTNavList`: side-navigation item with icon, `current` (`aria-current="page"`),
    unread `dot` with screen-reader text, router support through `as` + `to`, and nested sub-items
    that expand and collapse with an accessible toggle.
  - `GTCountdown`: m:ss countdown from `seconds` or to `until`, emits `done`, a polite live region
    that announces at the start, at intervals and at zero (not every second), slot wording, SSR
    safe.
  - `GTCheckList`: can / cannot list with check and cross icons and overridable screen-reader
    prefixes (`Kan` / `Kan ikke`).
  - `GTDivider`: horizontal rule with an optional readable centred label and spacing sizes.
  - `GTButton`: new `link` variant that looks like a text link and stays a button, or an anchor
    through `as`.
  - `GTOverflowMenu` items take optional `description`, `avatar`, `current` and `dot`, so the menu
    can be used as a switcher. Existing items render as before.
  - Design system: plain CSS for `.avatar`, `.divider`, `.check-list`, `.nav-list` / `.nav-link` and
    the richer overflow-menu items.
  - Nuxt: the new components are auto-imported.
  - MCP: republished so the catalog includes the new components; tests guard the catalog.

- [#354](https://github.com/30Blackbirds/grundtone/pull/354)
  [`82b8601`](https://github.com/30Blackbirds/grundtone/commit/82b860153b6ab6f8b2e08fe589d0f8df9eb942c5)
  Thanks [@allanasp](https://github.com/allanasp)! - Point the repository URLs and the licence
  copyright line at the new project name.

## 0.2.5 - 2026-11-07

### Patch Changes

- [#310](https://github.com/KlangHaus/grundtone/pull/310)
  [`a0238ca`](https://github.com/KlangHaus/grundtone/commit/a0238ca64b9c1870b5d1bd70034e3c2302600381)
  Thanks [@dependabot](https://github.com/apps/dependabot)! - Raise dependency ranges:
  `@grundtone/mcp` now requires `@modelcontextprotocol/sdk` ^1.32.2 (was ^1.18.0), and
  `@grundtone/nuxt` now requires `@nuxt/kit` ^4.6.4 (was ^4.6.2) and builds and tests against Nuxt
  4.6.4.

## 0.2.4 - 2026-11-06

### Patch Changes

- [#286](https://github.com/KlangHaus/grundtone/pull/286)
  [`9bab261`](https://github.com/KlangHaus/grundtone/commit/9bab261a1394b4d3141008331d571376dfe420ee)
  Thanks [@allanasp](https://github.com/allanasp)! - Raise the zod floor to 4.6.6 for
  GHSA-mrhx-c7xc-m3w5 (high).

## 0.2.3 - 2026-09-28

### Patch Changes

- [#233](https://github.com/KlangHaus/grundtone/pull/233)
  [`137bf22`](https://github.com/KlangHaus/grundtone/commit/137bf223f9b49a69c82c04e7e6c43103d7999595)
  Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump development dependencies
  ([#233](https://github.com/KlangHaus/grundtone/issues/233)): `@vitejs/plugin-vue` 6.0.8→6.0.9,
  `eslint` 10.10.0→10.11.0, `tsx` 4.23.13→4.23.15, `@vue/test-utils` 2.5.0→2.5.1 and the rest of the
  dev-remainder group.

  No source file changes. Written because the repo's own gate requires a changeset from every
  published package whose `package.json` is touched, and Dependabot does not write one — not because
  these bumps are known to alter what consumers receive.

  🔴 Whether they DO alter it is unmeasured here. The honest test is whether the packed tarball
  changes byte for byte, which is the instrument this repo already uses for the licence text; it
  does not exist for this question yet. Until it does, a changeset is the conservative answer: a
  version nobody needed costs a patch number, a missing one ships a change with no record.

## 0.2.2 - 2026-09-24

### Patch Changes

- [#231](https://github.com/KlangHaus/grundtone/pull/231)
  [`8930bbe`](https://github.com/KlangHaus/grundtone/commit/8930bbef4f321511d54e2c10de0fc28ec9e23b53)
  Thanks [@allanasp](https://github.com/allanasp)! - Ship the MIT licence text inside the package
  itself.

  Every package already declared `license: MIT`, and npm has served that to everyone installing them
  — but the text existed nowhere in the repository, and the README's licence badge linked to a file
  that answered 404. npm includes `LICENSE` from the package directory only; it does not reach up to
  a monorepo root, so a root-level file would satisfy a human browsing GitHub and nobody who
  installs the package.

  No terms change: this makes the grant that was already published readable in the artefact that
  carries it.

## 0.2.1 - 2026-08-28

### Patch Changes

- [#162](https://github.com/KlangHaus/grundtone/pull/162)
  [`ed9c11c`](https://github.com/KlangHaus/grundtone/commit/ed9c11c4f5aa83b1371c27807e03271f45ccd3db)
  Thanks [@allanasp](https://github.com/allanasp)! - The catalog now lists every component a
  directory exports, not just the first, and search matches words separately instead of the whole
  query as one string.

- [#161](https://github.com/KlangHaus/grundtone/pull/161)
  [`5f2a896`](https://github.com/KlangHaus/grundtone/commit/5f2a89658a2726f985d65aa5304726720ca975ef)
  Thanks [@allanasp](https://github.com/allanasp)! - Adds the `repository` field, without which npm
  rejects the publish: OIDC provenance validates that the package's declared repository matches the
  attestation, and an empty field cannot match.
