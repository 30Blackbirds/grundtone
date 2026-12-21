# @grundtone/utils

## 3.7.0 - 2026-12-21

### Minor Changes

- [#406](https://github.com/30Blackbirds/grundtone/pull/406)
  [`785c03d`](https://github.com/30Blackbirds/grundtone/commit/785c03df6cfa6ad96777b07a591dfa70182f2ea5)
  Thanks [@allanasp](https://github.com/allanasp)! - Fix `isValidEmail` and `formatDate`, and add
  `toIsoDate`.

  - `isValidEmail` is now a deliberately loose client-side check. It accepts `+` tags, apostrophes
    and internationalised domains (`kim+band@example.org`, `o'neil@example.org`, `kim@blåbær.dk`)
    and still rejects whitespace, multiple `@`, empty domain labels and one-letter TLDs. The
    `email()` validator delegates to it.
  - `formatDate` formats a bare `YYYY-MM-DD` string as that calendar day in any time zone (it used
    to show the previous day west of UTC). It takes an optional `{ timeZone }` for `Date` instances
    and full ISO timestamps, defaulting to `Europe/Copenhagen`; output for those inputs no longer
    depends on the process time zone.
  - New `toIsoDate({ day, month, year })` returns `YYYY-MM-DD` for a valid date, otherwise `null`.
    `useDateField` exposes it as `isoValue`.

## 3.6.0 - 2026-12-19

### Patch Changes

- Updated dependencies
  [[`9f15bc6`](https://github.com/30Blackbirds/grundtone/commit/9f15bc622b9ff3cf602804bdf51ce15fb09e6157)]:
  - @grundtone/core@3.6.0

## 3.5.0 - 2026-12-19

### Patch Changes

- [#351](https://github.com/30Blackbirds/grundtone/pull/351)
  [`6fe38d5`](https://github.com/30Blackbirds/grundtone/commit/6fe38d5363164102ba61e91ca46aba290c02f29f)
  Thanks [@allanasp](https://github.com/allanasp)! - Update the documentation links in the package
  READMEs to the new site URL.

- [#354](https://github.com/30Blackbirds/grundtone/pull/354)
  [`82b8601`](https://github.com/30Blackbirds/grundtone/commit/82b860153b6ab6f8b2e08fe589d0f8df9eb942c5)
  Thanks [@allanasp](https://github.com/allanasp)! - Point the repository URLs and the licence
  copyright line at the new project name.
- Updated dependencies
  [[`a94d29e`](https://github.com/30Blackbirds/grundtone/commit/a94d29ed36b8ae4e1ccc87055ea9bf40d0f19583),
  [`6fe38d5`](https://github.com/30Blackbirds/grundtone/commit/6fe38d5363164102ba61e91ca46aba290c02f29f),
  [`82b8601`](https://github.com/30Blackbirds/grundtone/commit/82b860153b6ab6f8b2e08fe589d0f8df9eb942c5)]:
  - @grundtone/core@3.5.0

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

- Updated dependencies
  [[`14e10ed`](https://github.com/KlangHaus/grundtone/commit/14e10ed26e95996f1f2d3e2c06b5cf5947b36412)]:
  - @grundtone/core@3.3.0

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

- Updated dependencies
  [[`137bf22`](https://github.com/KlangHaus/grundtone/commit/137bf223f9b49a69c82c04e7e6c43103d7999595)]:
  - @grundtone/core@3.2.3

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

- Updated dependencies
  [[`8930bbe`](https://github.com/KlangHaus/grundtone/commit/8930bbef4f321511d54e2c10de0fc28ec9e23b53)]:
  - @grundtone/core@3.2.2

## 3.2.0 - 2026-09-19

### Patch Changes

- Updated dependencies
  [[`90bc07d`](https://github.com/KlangHaus/grundtone/commit/90bc07df2e7cdff7368a692fdd60f354da5445d2)]:
  - @grundtone/core@3.2.0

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

### Patch Changes

- Updated dependencies
  [[`e4ae9d6`](https://github.com/KlangHaus/grundtone/commit/e4ae9d6947bd21716476c776fdea80b2f51d307c)]:
  - @grundtone/core@3.0.0

## 2.12.0 - 2026-03-22

### Minor Changes

- [`fc456bf`](https://github.com/grundtone/grundtone/commit/fc456bfc25e1263f3fc19140f8108698072c269d)
  Thanks [@allanasp](https://github.com/allanasp)! - Add FileUpload, PasswordInput, OtpInput,
  Fieldset, and password/OTP validators

  - **design-system**: Add `_file-upload.scss` (modern drop zone), `_password-input.scss` (show/hide
    toggle), `_otp-input.scss` (single-digit fields), `_fieldset.scss` (form grouping). Web docs for
    all four with CodePreview.
  - **vue**: Add `GTFileUpload` (drag-and-drop, file validation, 12 tests), `GTPasswordInput`
    (eye/eye-off icon toggle, spellcheck=false, 12 tests), `GTOtpInput` (auto-advance, paste, filled
    state, 12 tests)
  - **utils**: Add `isStrongPassword`, `getPasswordStrength`, `isValidOtp` validation functions +
    `password()`, `passwordStrength()`, `otp()` validator factories
  - **icons**: Add eye, eye-off, upload, file SVG icons (17 total)

## 2.8.0 - 2026-03-21

### Minor Changes

- [`ccb6a4e`](https://github.com/grundtone/grundtone/commit/ccb6a4e5833b18115cf520ef625c802ed55c42ba)
  Thanks [@allanasp](https://github.com/allanasp)! - Add DateInput component for day/month/year date
  entry

  - **design-system**: Add `_date-input.scss` with flex layout, field widths
    (`box-sizing: content-box` for correct sizing across all input sizes), and sub-labels
  - **vue**: Add `GTDateInput` component with auto-advance, numeric filtering, accessible markup
    (`role="group"`, `aria-labelledby`, per-field labels, `inputmode="numeric"`)
  - **vue**: Add `useDateField` composable — reactive date validation with
    `UseFieldReturn`-compatible interface for `useFormValidation` integration
  - **utils**: Add `isValidDate`, `isDateInPast`, `isDateInFuture` validation functions and
    `date()`, `datePast()`, `dateFuture()` validators

- [`9cf5217`](https://github.com/grundtone/grundtone/commit/9cf52174c298cab51259a2ca948523eef26a1516)
  Thanks [@allanasp](https://github.com/allanasp)! - Add SkipLink, Spinner, and Modal components
  with shared animations and utilities

  - **design-system**: Add `_animations.scss` (shared keyframes: fade, scale, slide-up/down/right,
    spin), `_modal.scss` (BEM + 6 transition modes), `_spinner.scss`, Modal vanilla JS behavior
    (focus trap, scroll lock, open/close events)
  - **vue**: Add `GTSkipLink` (keyboard-only skip-to-content link), `GTSpinner` (sm/lg, light/dark,
    text, backdrop), `GTModal` (Teleport, Vue Transition, persistent variant, 6 animation modes)
  - **react-native**: Add `GTSpinner` (Animated.View rotation) and `GTModal` (RN Modal wrapper with
    theme tokens)
  - **utils**: Add `createFocusTrap()` and `createScrollLock()` (framework-agnostic DOM utilities)
  - Fix Dart Sass deprecations (nth→list.nth, slash division→interpolated strings)
  - Fix Accordion test, docs changelog frontmatter, docs missing dependencies
  - Add CLAUDE.md files for AI-assisted development context
  - Add blog, shop, login, signup pages to Vue playground

## 2.1.0 - 2026-03-21

### Minor Changes

- [`36758db`](https://github.com/grundtone/grundtone/commit/36758db0b2b3823e5a71e5bc7b14ed80b7ee4a25)
  Thanks [@allanasp](https://github.com/allanasp)! - Add GTInput component with label, help text,
  error state, and accessibility support across all platforms. Includes generateId utility, SCSS
  element reset and component classes, Vue SFC with 27 tests, React Native component, docs for
  Vue/web/RN, demos, and playground examples.

### Patch Changes

- Updated dependencies
  [[`fe730ff`](https://github.com/grundtone/grundtone/commit/fe730ff700a9801f6985aa326d899fdb03e0f88f)]:
  - @grundtone/core@2.1.0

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

- Updated dependencies
  [[`bb8563f`](https://github.com/grundtone/grundtone/commit/bb8563f95d51f36804d2b5fce88c0632d8f89e26),
  [`bb8563f`](https://github.com/grundtone/grundtone/commit/bb8563f95d51f36804d2b5fce88c0632d8f89e26),
  [`cd4c165`](https://github.com/grundtone/grundtone/commit/cd4c1659c34d925d5744502f01b8d8eb97d128c0),
  [`6a885a9`](https://github.com/grundtone/grundtone/commit/6a885a9d0ac1a0ee15647529b9bc998db7b5863f),
  [`fda04b9`](https://github.com/grundtone/grundtone/commit/fda04b9badebeb214b0468b71fcc06c3c3a00a60),
  [`fda04b9`](https://github.com/grundtone/grundtone/commit/fda04b9badebeb214b0468b71fcc06c3c3a00a60),
  [`8e5f24b`](https://github.com/grundtone/grundtone/commit/8e5f24b04c6bf8807069caa8ebc941584f165c31),
  [`7ed86fa`](https://github.com/grundtone/grundtone/commit/7ed86facc17a308f5532ff235fad5d94a37b044c)]:
  - @grundtone/core@2.0.0

## 1.0.0 - 2025-12-31

### Major Changes

- [`8174960`](https://github.com/allanasp/grundtone/commit/817496074311a1eee4da2f14603eb79e633636e5)
  Thanks [@allanasp](https://github.com/allanasp)! - Initial release of Grundtone design system with
  grid system, design tokens, Vue 3 components, and Nuxt module

### Patch Changes

- Updated dependencies
  [[`8174960`](https://github.com/allanasp/grundtone/commit/817496074311a1eee4da2f14603eb79e633636e5)]:
  - @grundtone/core@1.0.0
