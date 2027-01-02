# @grundtone/email

## 0.4.0 - 2027-01-02

### Minor Changes

- [#613](https://github.com/30Blackbirds/grundtone/pull/613)
  [`585ee40`](https://github.com/30Blackbirds/grundtone/commit/585ee408e7094912edbf0ccb2464c830aaca5e41)
  Thanks [@allanasp](https://github.com/allanasp)! - A window, a dark theme and a line for when the
  button does not work

  - `window` on the layout, on a template and in the compile options: the card gets an outline and a
    striped title bar, without pictures. A client that drops gradients shows a plain bar
  - `darkTheme`: the colours for clients in dark mode, for every block
  - `fallbackLink`: a small line with the address in full, in the card or below it
  - `buttonBorder` gives the primary button an outline, and `outline` gives it to an infobox
  - `fullWidth` makes a button as wide as the card
  - `layout.bodyText` sets the colour of the text below the card
  - Headings are real `<h1>` and `<h2>` elements. They look the same. If you put a heading element
    in `text` yourself, take it out

  Without the new options an email looks as before.

## 0.3.17 - 2026-12-28

### Patch Changes

- Updated dependencies
  [[`9c0303e`](https://github.com/30Blackbirds/grundtone/commit/9c0303ecf430227225022d49b1fc6c64cf73718f)]:
  - @grundtone/core@3.26.0

## 0.3.16 - 2026-12-27

### Patch Changes

- Updated dependencies
  [[`0a2a3d4`](https://github.com/30Blackbirds/grundtone/commit/0a2a3d4a8c16ed186fbc0d0dfd2f696382b9d213)]:
  - @grundtone/core@3.23.0

## 0.3.15 - 2026-12-26

### Patch Changes

- Updated dependencies
  [[`57113ab`](https://github.com/30Blackbirds/grundtone/commit/57113abbb8e736a85dbfba36f7232248089f31c4)]:
  - @grundtone/core@3.18.2

## 0.3.14 - 2026-12-25

### Patch Changes

- Updated dependencies
  [[`37b4610`](https://github.com/30Blackbirds/grundtone/commit/37b4610996fdedc874bbc51c8a77b0edfb133dae)]:
  - @grundtone/core@3.13.1

## 0.3.13 - 2026-12-23

### Patch Changes

- [#462](https://github.com/30Blackbirds/grundtone/pull/462)
  [`059fb85`](https://github.com/30Blackbirds/grundtone/commit/059fb85f69fd35f1af32470ffed710603a44d761)
  Thanks [@allanasp](https://github.com/allanasp)! - The default colours are easier to see, in light
  and dark mode. The names do not change, and a theme that sets its own values keeps them.

  - `borderMedium`, the edge of inputs, checkboxes, toggles and menus, is at least 3:1 against every
    surface: `#838a91` in light mode and
    `[#777777](https://github.com/30Blackbirds/grundtone/issues/777777)` in dark mode. It was
    1.32–2.32:1.
  - `borderStrong` follows, so it is still the stronger of the two: `#6c757d` and `#8c8c8c`.
  - `focusRing` is at least 3:1 against every surface. It was about 1.5:1. The ring around a field
    with an error is stronger too.
  - `textSecondary` (`#5f676e`), `error` (`#c92a3a`) and `textPlaceholder` (`#6b6b6b`, dark
    `[#949494](https://github.com/30Blackbirds/grundtone/issues/949494)`) are at least 4.5:1 against
    every surface.
  - The placeholder in GTInput, GTTextarea, GTSearchField and GTSelect, and in the matching CSS
    classes, uses `textPlaceholder` at full strength. It was faded, and an empty GTSelect faded its
    border too.
  - GTSearchField: the "no results" line uses the secondary text colour instead of faded text.
  - GTAlert: text in the footer is no longer faded to 30 %. Only the line above it is.

- Updated dependencies
  [[`059fb85`](https://github.com/30Blackbirds/grundtone/commit/059fb85f69fd35f1af32470ffed710603a44d761)]:
  - @grundtone/core@3.12.0

## 0.3.12 - 2026-12-22

### Patch Changes

- [#434](https://github.com/30Blackbirds/grundtone/pull/434)
  [`3ff40bb`](https://github.com/30Blackbirds/grundtone/commit/3ff40bb32c362c0859019f9a49ef6f51811d7c84)
  Thanks [@allanasp](https://github.com/allanasp)! - Package READMEs point to the current docs site,
  and the email README no longer names a mail provider.

## 0.3.11 - 2026-12-21

### Patch Changes

- Updated dependencies
  [[`f397d70`](https://github.com/30Blackbirds/grundtone/commit/f397d704c136d6bc82f12f9afdd5664e986194b3)]:
  - @grundtone/core@3.9.0

## 0.3.10 - 2026-12-21

### Patch Changes

- [#417](https://github.com/30Blackbirds/grundtone/pull/417)
  [`790e9e9`](https://github.com/30Blackbirds/grundtone/commit/790e9e99be526a4f38e502e34e07438ddb387f88)
  Thanks [@allanasp](https://github.com/allanasp)! - Example names in the component demos and the
  email README now come from one generated fixture
  ([rockfaker](https://github.com/30Blackbirds/rockfaker), seed 42, Danish locale) instead of
  hand-written names. No component behaviour or API changes.

## 0.3.9 - 2026-12-21

### Patch Changes

- Updated dependencies
  [[`56f2ec4`](https://github.com/30Blackbirds/grundtone/commit/56f2ec43b367827be6d65a39e24d012134477e2b)]:
  - @grundtone/core@3.8.0

## 0.3.8 - 2026-12-19

### Patch Changes

- Updated dependencies
  [[`9f15bc6`](https://github.com/30Blackbirds/grundtone/commit/9f15bc622b9ff3cf602804bdf51ce15fb09e6157)]:
  - @grundtone/core@3.6.0

## 0.3.7 - 2026-12-19

### Patch Changes

- [#354](https://github.com/30Blackbirds/grundtone/pull/354)
  [`82b8601`](https://github.com/30Blackbirds/grundtone/commit/82b860153b6ab6f8b2e08fe589d0f8df9eb942c5)
  Thanks [@allanasp](https://github.com/allanasp)! - Point the repository URLs and the licence
  copyright line at the new project name.
- Updated dependencies
  [[`a94d29e`](https://github.com/30Blackbirds/grundtone/commit/a94d29ed36b8ae4e1ccc87055ea9bf40d0f19583),
  [`6fe38d5`](https://github.com/30Blackbirds/grundtone/commit/6fe38d5363164102ba61e91ca46aba290c02f29f),
  [`82b8601`](https://github.com/30Blackbirds/grundtone/commit/82b860153b6ab6f8b2e08fe589d0f8df9eb942c5)]:
  - @grundtone/core@3.5.0

## 0.3.6 - 2026-11-12

### Patch Changes

- [#325](https://github.com/KlangHaus/grundtone/pull/325)
  [`b126fa8`](https://github.com/KlangHaus/grundtone/commit/b126fa8474650d23e3b3675549f480b7e6dc53b6)
  Thanks [@allanasp](https://github.com/allanasp)! - `html-to-text` 9.0.5 → 10.0.1. Version 10
  replaces `deepmerge` with `deepmerge-ts`, so `@grundtone/email` no longer installs `deepmerge`.
  `toPlainText` output is unchanged for every built-in template. html-to-text 10 needs Node.js >=
  20.19.0.

- [#333](https://github.com/KlangHaus/grundtone/pull/333)
  [`9ea0a50`](https://github.com/KlangHaus/grundtone/commit/9ea0a50c2ed944fd443ea2e1d0add999640fe6da)
  Thanks [@allanasp](https://github.com/allanasp)! - Internal trimming and rem/em unit conversion
  now run in linear time. The output is unchanged.

## 0.3.5 - 2026-10-22

### Patch Changes

- [#259](https://github.com/KlangHaus/grundtone/pull/259)
  [`1b3751c`](https://github.com/KlangHaus/grundtone/commit/1b3751c6176a7f09c37b5a26808ca5acffb86806)
  Thanks [@allanasp](https://github.com/allanasp)! - Bump `handlebars` to `^4.7.10` — a critical
  advisory (`>=4.0.0 <=4.7.9`) with a patch in 4.7.10.

  This one is consumer-relevant, unlike most dependency bumps: `handlebars` is a runtime template
  engine declared directly in `@grundtone/email`, so the vulnerable code was in the published
  tarball's dependency closure, not merely in our tooling. Raised on the declared range rather than
  with an override, because an override on a direct dependency hides the real version from anyone
  reading the manifest.

- Updated dependencies
  [[`14e10ed`](https://github.com/KlangHaus/grundtone/commit/14e10ed26e95996f1f2d3e2c06b5cf5947b36412)]:
  - @grundtone/core@3.3.0

## 0.3.4 - 2026-09-28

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

- Updated dependencies
  [[`137bf22`](https://github.com/KlangHaus/grundtone/commit/137bf223f9b49a69c82c04e7e6c43103d7999595)]:
  - @grundtone/core@3.2.3

## 0.3.3 - 2026-09-24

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

- Updated dependencies
  [[`8930bbe`](https://github.com/KlangHaus/grundtone/commit/8930bbef4f321511d54e2c10de0fc28ec9e23b53)]:
  - @grundtone/core@3.2.2

## 0.3.2 - 2026-09-19

### Patch Changes

- Updated dependencies
  [[`90bc07d`](https://github.com/KlangHaus/grundtone/commit/90bc07df2e7cdff7368a692fdd60f354da5445d2)]:
  - @grundtone/core@3.2.0

## 0.3.1 - 2026-08-23

### Patch Changes

- Updated dependencies
  [[`e4ae9d6`](https://github.com/KlangHaus/grundtone/commit/e4ae9d6947bd21716476c776fdea80b2f51d307c)]:
  - @grundtone/core@3.0.0

## 0.3.0 - 2026-08-05

### Minor Changes

- [#111](https://github.com/KlangHaus/grundtone/pull/111)
  [`180ca8e`](https://github.com/KlangHaus/grundtone/commit/180ca8eea0beea013358f3119aba2d20b804a06a)
  Thanks [@allanasp](https://github.com/allanasp)! - Ny skabelon `vies-verification-failed` (da+en):
  momsnummer kunne ikke verificeres hos VIES — ruling-konform copy (ToS §5.5: 14-dages frist, ingen
  efteropkrævning ved rettidig rettelse), deep link til /orgs/:slug/billing. Vars: fornavn,
  momsnummer, plan_navn, org_slug.

## 0.2.0 - 2026-07-13

### Minor Changes

- [#54](https://github.com/KlangHaus/grundtone/pull/54)
  [`0ca7d77`](https://github.com/KlangHaus/grundtone/commit/0ca7d77bfda6ee97cc45880d63f7e1cf66753c02)
  Thanks [@allanasp](https://github.com/allanasp)! - Migrate to mjml 5. mjml's render is now
  asynchronous, so the compile chain is async accordingly: `compileMjml`, `compileTemplate` and
  `renderEmail` now return Promises (add `await`). `renderTemplate` (pure Handlebars interpolation)
  stays synchronous, and the published artifact shape/contract is unchanged — the Go notifications
  consumer is unaffected.

### Patch Changes

- [#48](https://github.com/KlangHaus/grundtone/pull/48)
  [`1c29557`](https://github.com/KlangHaus/grundtone/commit/1c295570c3701417d0cf6cad8c3873cdc2f87b01)
  Thanks [@allanasp](https://github.com/allanasp)! - Add the CDN publish step (`publish:cdn`, wired
  into `release.yml`): uploads the `compile:templates` output tree to Bunny Edge Storage so
  notifications' `CDNRenderer` can fetch published templates via `TEMPLATE_CDN_BASE_URL`. Skips
  cleanly until the Bunny zone secrets (`BUNNY_EMAIL_STORAGE_ZONE` / `BUNNY_EMAIL_STORAGE_API_KEY`)
  are provisioned. Upload failures are captured to Sentry (`SENTRY_DSN`, also optional) with tracing
  spans around each PUT; refuses to flip the "current" manifest pointer if zero artifacts were found
  for the version being published. No change to the package's public API or compiled artifact shape.

## 0.1.0 - 2026-07-13

### Minor Changes

- [#16](https://github.com/KlangHaus/grundtone/pull/16)
  [`571e383`](https://github.com/KlangHaus/grundtone/commit/571e38329ea22d7a0ed1c23b0dbf161a7e90839a)
  Thanks [@allanasp](https://github.com/allanasp)! - Add `@grundtone/email`: framework-agnostic,
  token-themed MJML email building blocks. Authoring uses blocks that read grundtone tokens; the
  build step compiles to bulletproof, CSS-inlined HTML with `{{handlebars}}` placeholders preserved
  for a send-time layer, plus a plain-text fallback. Includes a theme resolver, base layout, blocks
  (header, heading, text, button, divider, spacer, infobox, invoice table, footer), the
  `defineTemplate`/`compileTemplate`/`renderTemplate` API, built-in templates (magic-link,
  verify-email, org-invite, invoice), and a CDN-shaped publish script.
