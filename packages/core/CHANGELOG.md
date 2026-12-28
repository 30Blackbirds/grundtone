# @grundtone/core

## 3.26.0 - 2026-12-28

### Minor Changes

- [#549](https://github.com/30Blackbirds/grundtone/pull/549)
  [`9c0303e`](https://github.com/30Blackbirds/grundtone/commit/9c0303ecf430227225022d49b1fc6c64cf73718f)
  Thanks [@allanasp](https://github.com/allanasp)! - `GrundtoneThemeProvider` applies every token
  group of its `theme`: radius, typography, spacing, border widths, shadows, transitions and
  z-index, not only colours. The others were dropped without a warning. Check your theme if it has
  such groups: they take effect now.

  - A single set of overrides, without `light` and `dark`, applies to both modes. Its `colors` still
    apply to light mode only.
  - `createTheme()` accepts `zIndex`, and `ThemeConfig` accepts partial groups such as
    `{ radius: { lg: '0' } }`.

## 3.23.0 - 2026-12-27

### Patch Changes

- [#521](https://github.com/30Blackbirds/grundtone/pull/521)
  [`0a2a3d4`](https://github.com/30Blackbirds/grundtone/commit/0a2a3d4a8c16ed186fbc0d0dfd2f696382b9d213)
  Thanks [@allanasp](https://github.com/allanasp)! - The description of `prefix` in
  `defineGrundtoneConfig` now says what it does: it changes the class names components write, but
  the built CSS only has `gt-`. To rename components, use the `prefix` option of the Nuxt module.

## 3.18.2 - 2026-12-26

### Patch Changes

- [#497](https://github.com/30Blackbirds/grundtone/pull/497)
  [`57113ab`](https://github.com/30Blackbirds/grundtone/commit/57113abbb8e736a85dbfba36f7232248089f31c4)
  Thanks [@allanasp](https://github.com/allanasp)! - Remove leftover files that nothing used.
  Nothing changes in how the packages work.

## 3.13.1 - 2026-12-25

### Patch Changes

- [#475](https://github.com/30Blackbirds/grundtone/pull/475)
  [`37b4610`](https://github.com/30Blackbirds/grundtone/commit/37b4610996fdedc874bbc51c8a77b0edfb133dae)
  Thanks [@allanasp](https://github.com/allanasp)! - Doc comments for the validators, `sleep`, the
  default theme constants, and the SCSS mixins and functions that had none, so editors and the MCP
  server can describe them. No change in behaviour or CSS.

## 3.12.0 - 2026-12-23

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

## 3.9.0 - 2026-12-21

### Patch Changes

- [#426](https://github.com/30Blackbirds/grundtone/pull/426)
  [`f397d70`](https://github.com/30Blackbirds/grundtone/commit/f397d704c136d6bc82f12f9afdd5664e986194b3)
  Thanks [@allanasp](https://github.com/allanasp)! - Visual fixes and clean-up:

  - `GTFileUpload` and `.file-upload`: the browse link keeps the text colour and the underline
    carries the primary colour, so it no longer depends on primary passing 4.5:1 on
    `--color-surface-alt`.
  - `GTMediaTile` and `.media-tile`: the selected ring is drawn over the preview, so it shows all
    the way round on light and dark images. The check mark gets a surface ring. No layout shift.
  - `GTPagination` and `.pagination`: a disabled button is dimmed with opacity, like `GTButton`,
    instead of `--color-text-tertiary`, which looked enabled in dark mode.
  - `@grundtone/core`: removes the unused copy of the icon registry and its generator. Icons live in
    `@grundtone/icons`; the `IconDefinition` and `IconRegistry` types are unchanged.

## 3.8.0 - 2026-12-21

### Minor Changes

- [#413](https://github.com/30Blackbirds/grundtone/pull/413)
  [`56f2ec4`](https://github.com/30Blackbirds/grundtone/commit/56f2ec43b367827be6d65a39e24d012134477e2b)
  Thanks [@allanasp](https://github.com/allanasp)! - Tokens and helpers for windowed, desktop-like
  app shells:

  - Core: colour tokens `desk`, `deskDot` and `titlebarStripe` (`--color-desk`, `--color-desk-dot`,
    `--color-titlebar-stripe`) with light and dark defaults, in the colour presets, `ThemeColors`,
    the generated SCSS defaults and the Rust tokens. They are optional keys of `ThemeColors`, so a
    hand-written full colour set without them still compiles; `createTheme()` fills them from the
    presets. The backdrop colour for overlays is the existing `modalBackdrop`, which GTModal already
    uses.
  - Design system: `.desk` utility and `desk` mixin (dot pattern from the two desk tokens),
    `.window-striped` and `window-titlebar($striped: true)` for a striped window title bar (the
    default title bar is unchanged), and `.animate-rise` with the `gt-rise` keyframes, built from
    the duration and easing tokens and off under `prefers-reduced-motion`.
  - Hard shadow: new tokens `--shadow-hard-x`, `--shadow-hard-y` and `--shadow-hard-color` (defaults
    `4px`, `4px`, `var(--color-border-strong)`); `--shadow-hard` is built from them, so the rendered
    shadow is unchanged. `createTheme` takes an optional `shadowHard: { x, y, color }` per mode, and
    `applyThemeToDOM` / `applyThemeTokens` write the parts. A theme can set only the colour.
    `shadowDefinitions.hard` still wins when set.
  - MCP: `grundtone_list_tokens` no longer cuts values at the first comma (`rgba(...)`,
    `cubic-bezier(...)`), and lists the hard shadow parts.
  - Utils: keyboard helpers `isApplePlatform`, `parseKeys`, `normaliseKey`, `describeKey`,
    `keyLabel`, `matchesKeys` and the new `isTypingTarget`.
  - Vue: the key helpers moved to `@grundtone/utils` and are still exported from `@grundtone/vue`;
    `useCommandPaletteShortcut` skips its shortcut while focus is in a text field unless the
    combination includes `mod`.
  - React Native: `shadowToRN` falls back to the layer colour when a colour token is not set, which
    the optional desk keys make possible in the types.

## 3.6.0 - 2026-12-19

### Minor Changes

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

## 3.5.0 - 2026-12-19

### Patch Changes

- [#392](https://github.com/30Blackbirds/grundtone/pull/392)
  [`a94d29e`](https://github.com/30Blackbirds/grundtone/commit/a94d29ed36b8ae4e1ccc87055ea9bf40d0f19583)
  Thanks [@allanasp](https://github.com/allanasp)! - The full lockup and the default tagline now
  read "a part of 30blackbirds". The lockup SVGs have a new viewBox height (474.87), and
  `LOGO_VARIANT_SIZES` follows it.

- [#351](https://github.com/30Blackbirds/grundtone/pull/351)
  [`6fe38d5`](https://github.com/30Blackbirds/grundtone/commit/6fe38d5363164102ba61e91ca46aba290c02f29f)
  Thanks [@allanasp](https://github.com/allanasp)! - Update the documentation links in the package
  READMEs to the new site URL.

- [#354](https://github.com/30Blackbirds/grundtone/pull/354)
  [`82b8601`](https://github.com/30Blackbirds/grundtone/commit/82b860153b6ab6f8b2e08fe589d0f8df9eb942c5)
  Thanks [@allanasp](https://github.com/allanasp)! - Point the repository URLs and the licence
  copyright line at the new project name.

## 3.3.0 - 2026-10-22

### Patch Changes

- [#257](https://github.com/KlangHaus/grundtone/pull/257)
  [`14e10ed`](https://github.com/KlangHaus/grundtone/commit/14e10ed26e95996f1f2d3e2c06b5cf5947b36412)
  Thanks [@allanasp](https://github.com/allanasp)! - Align `@typescript-eslint/parser` on `^8.71.1`
  in all four manifests.

  The three packages were pinned at `^6.21.0` while the root was already at `^8.65.0` — two major
  lines of the same lint parser in one workspace. This is the split being closed, not just a version
  bump.

  No consumer-visible change: the dependency is a `devDependency` in each package, so nothing in the
  published tarballs changes behaviour. The changeset is here because the gate reasons at path level
  and `package.json` ships — deliberately, since comparing against the `files` field was wrong in
  the dangerous direction (`dist` is built from `src`). A patch release is the honest way past it;
  an empty changeset is the thing that gate exists to prevent.

## 3.2.3 - 2026-09-28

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

## 3.2.2 - 2026-09-24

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

## 3.2.0 - 2026-09-19

### Patch Changes

- [#189](https://github.com/KlangHaus/grundtone/pull/189)
  [`90bc07d`](https://github.com/KlangHaus/grundtone/commit/90bc07df2e7cdff7368a692fdd60f354da5445d2)
  Thanks [@allanasp](https://github.com/allanasp)! - `createTheme()` accepts the override object
  form again, next to a bare colour preset:
  `{ light: { colors, typography, radius, spacing, transitions } }`, and the same for `dark`.

  **What changed in 3.0.0, undeclared until now:** 2.22.0 accepted both forms. 3.0.0 kept only the
  colour preset. An override object was spread into the colour map, and every value in it resolved
  to the defaults. A theme built from published tokens therefore rendered the default brand, and
  nothing reported an error.

  This patch restores the 2.22.0 behaviour. The `CreateThemeOverrides` type is exported again and
  describes that form. Partial `typography` and `transitions` groups merge with the defaults. Bare
  colour presets behave exactly as in 3.0.0.

  **Mixed objects are read as overrides, as in 2.22.0.** An object that has any of `colors`,
  `typography`, `radius`, `spacing` or `transitions` as a key, even with an `undefined` value, is
  read entirely as the override form. Colour keys at its top level are then ignored without an
  error: `{ light: { primary: '#ff0000', radius: { md: '4px' } } }` keeps the radius and drops
  `primary`. Put colours under `colors` when you combine them with other groups.

## 3.0.0 - 2026-08-23

### Major Changes

- [#155](https://github.com/KlangHaus/grundtone/pull/155)
  [`e4ae9d6`](https://github.com/KlangHaus/grundtone/commit/e4ae9d6947bd21716476c776fdea80b2f51d307c)
  Thanks [@allanasp](https://github.com/allanasp)! - grundtone 3.0.0 — develop becomes the published
  line.

  The 2.x line was cut from main and never flowed back, so develop and npm drifted apart. Rather
  than port main's surface onto develop, this release accepts develop as the source of truth and
  declares what that costs.

  BREAKING: 20 public exports and 4 export-map entry points are removed. Every one is declared in
  .api-removals.json with the reason beside it. Nineteen of the twenty never existed in develop;
  none of our three internal consumers import any of them. External consumers cannot be enumerated,
  which is precisely why this is a major and not a minor.

  Consumers must update their dependency explicitly: `^2.x` does not match 3.0.0.

  @grundtone/react-native is deliberately NOT included — it sits ten minor versions behind npm on
  develop, and publishing it here would ship a regression wrapped in a higher number. Its fate is a
  separate decision.

## 2.1.0 - 2026-03-21

### Minor Changes

- [`fe730ff`](https://github.com/grundtone/grundtone/commit/fe730ff700a9801f6985aa326d899fdb03e0f88f)
  Thanks [@allanasp](https://github.com/allanasp)! - feat: icon categories, configurable icon color,
  RN components (GTIcon, GTButton), Expo playground

  - Icon system: subdirectory-based categories, auto-generated registry with category metadata
  - Core config: add `iconColor` to `defineGrundtoneConfig` with three-layer resolution (prop →
    config → currentColor)
  - Design system: icon utility SCSS classes with prefix support (`{prefix}-icon`)
  - Vue Icon: add `color` prop with config fallback
  - React Native: GTIcon (react-native-svg) and GTButton (Pressable) components with full theme
    support
  - Expo playground: SDK 54, pnpm workspace, expo-router with Grundtone theme provider
  - Docs: web icon classes, RN icons, icon gallery component, nav restructure (Design System,
    Frameworks dropdown, Core Concepts dropdown)
  - Third-party: credit react-native-svg

## 2.0.0 - 2026-03-09

### Major Changes

- [`fda04b9`](https://github.com/grundtone/grundtone/commit/fda04b9badebeb214b0468b71fcc06c3c3a00a60)
  Thanks [@allanasp](https://github.com/allanasp)! - And it begins! The Ui library

  - design token
  - components in vue
  - types
  - composables/hooks

- [`fda04b9`](https://github.com/grundtone/grundtone/commit/fda04b9badebeb214b0468b71fcc06c3c3a00a60)
  Thanks [@allanasp](https://github.com/allanasp)! - Complete v1.0.0 release of Grundtone - a Vue 3
  design system with:

### Minor Changes

- [`bb8563f`](https://github.com/grundtone/grundtone/commit/bb8563f95d51f36804d2b5fce88c0632d8f89e26)
  Thanks [@allanasp](https://github.com/allanasp)! - Add branding system with logo variants and
  platform helpers.

  - `createBranding()` factory for centralised brand name, tagline, and logo paths
  - Six logo variants (primary 1080, pwa512, pwa192, appleTouchIcon 180, favicon32, favicon16)
  - Web: `brandingHeadTags()` generates favicon/apple-touch-icon `<link>` tags
  - React Native: `getLogoSource()` returns `ImageSourcePropType` for `<Image>`
  - Build script `scripts/generate-logo-variants.ts` to regenerate variants from source

- [`bb8563f`](https://github.com/grundtone/grundtone/commit/bb8563f95d51f36804d2b5fce88c0632d8f89e26)
  Thanks [@allanasp](https://github.com/allanasp)! - Consolidate color system with core as single
  source of truth.

  - Rename shade-based tokens: `primaryHover` → `primaryLight`, `primaryActive` → `primaryDark`,
    etc.
  - Expand from 26 to 37 semantic color tokens (add `backgroundAlt`, `surfaceRaised`,
    `surfaceOverlay`, `textInverse`, `textPlaceholder`, `textDisabled`, `borderMedium`,
    `borderInverse`, status `*Dark` variants)
  - Fix value drift in design-system (`success: #28a745` → `#198754`, `info: #17a2b8` → `#0dcaf0`)
  - Remove duplicate semantic maps from design-system `_color-palette.scss` (raw palette retained)
  - Remove duplicate `$color-primary-*` variables from `_variables.scss`
  - Add background utility classes: `.bg-alt`, `.bg-surface`, `.bg-surface-alt`,
    `.bg-surface-raised`, `.bg-overlay`
  - Delete obsolete `theme.d.ts`
  - Add Colors documentation page with swatches and migration table

- [`cd4c165`](https://github.com/grundtone/grundtone/commit/cd4c1659c34d925d5744502f01b8d8eb97d128c0)
  Thanks [@allanasp](https://github.com/allanasp)! - refactor: consolidate spacing system with
  single source of truth

  Core:

  - Spacing values in `theme-preset.ts` are now the single source of truth for the 8px base unit
    system
  - Added documentation comments to `defaultSpacing` for cross-platform use (web rem / RN numbers)
  - Changed `4xl` spacing from `5rem` (80px) to `6rem` (96px) to follow 8px grid multiples
  - Removed `ThemeConfig` type (replaced by the full `Theme` type from theme system)
  - Removed `DEFAULT_THEME` constant (replaced by `defaultTheme` / `createTheme`)
  - Removed `style.css`, `breakpoints.ts`, and `.d.ts` declaration files
  - Removed constants barrel re-export from package entry

  Design tokens:

  - Simplified `_spacing.scss`: removed granular `$spacers` numeric map and `:root` block
  - Replaced with semantic `$spacing-xs` through `$spacing-4xl` variables aligned with core
  - Removed duplicate `$space-*` variables from `_variables.scss`
  - Added `$spacing-4xl: 6rem` (96px) to match core

- [`6a885a9`](https://github.com/grundtone/grundtone/commit/6a885a9d0ac1a0ee15647529b9bc998db7b5863f)
  Thanks [@allanasp](https://github.com/allanasp)! - Remove duplicated token values from
  design-system SCSS — single source of truth is now @grundtone/core theme-preset.ts.

  - Export defaultSpacing, defaultRadius, defaultShadows, defaultTransitions, defaultTypography from
    core
  - Add defaultZIndex and ThemeZIndex interface to core
  - Unified codegen script (generate-token-defaults.ts) generates all \*-defaults.scss from core TS
  - Delete \_spacing.scss, \_z-index.scss, \_variables.scss (pure duplicates)
  - Refactor \_radius.scss, \_shadows.scss, \_typography.scss to import generated defaults
  - Remove 62.5% rem trick from typography, align all values with core TS
  - Replace hardcoded :root values in index.scss with loops over generated SCSS maps

- [`7ed86fa`](https://github.com/grundtone/grundtone/commit/7ed86facc17a308f5532ff235fad5d94a37b044c)
  Thanks [@allanasp](https://github.com/allanasp)! - feat(theme): support separate light and dark
  theme config in ThemeProvider

  - Add `ThemeConfig` type: `Partial<Theme>` or `{ light?: Partial<Theme>; dark?: Partial<Theme> }`
  - ThemeProvider now applies mode-specific overrides when theme has `light`/`dark` keys
  - Backward compatible: single theme object still applies to both modes
  - Update docs: theme-configuration, installation, ThemeProvider README

### Patch Changes

- [`8e5f24b`](https://github.com/grundtone/grundtone/commit/8e5f24b04c6bf8807069caa8ebc941584f165c31)
  Thanks [@allanasp](https://github.com/allanasp)! - Add comprehensive platform-specific
  documentation and 12-column grid system

  Major updates:

  - Added platform-specific usage examples (Web, iOS, Android, React Native) to all design token
    pages
  - Created new conceptual guide "Design Tokens vs Utilities" explaining cross-platform workflow
  - Added complete 12-column CSS Grid system with responsive utilities
  - Refactored spacing scale to industry-standard 0-6 system

  New features:

  - Grid utilities: .grid, .grid-cols-_, .col-span-_, .gap-\*, responsive variants
  - Standardized spacing utilities: .m-0 to .m-6, .p-0 to .p-6 with directional variants
  - Platform-specific code examples in Swift, Kotlin, and TypeScript

  Breaking changes:

  - Spacing scale simplified: removed non-standard sizes (305, 405, 505, etc.) - migrate to standard
    0-6 scale

## 1.0.0 - 2025-12-31

### Major Changes

- [`8174960`](https://github.com/allanasp/grundtone/commit/817496074311a1eee4da2f14603eb79e633636e5)
  Thanks [@allanasp](https://github.com/allanasp)! - Initial release of Grundtone design system with
  grid system, design tokens, Vue 3 components, and Nuxt module
