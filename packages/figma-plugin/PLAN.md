# Grundtone Figma plugin: plan

Status: prototype. Not published, not tested inside a real Figma file yet (see "What is verified").

## What exists today (measured)

- Tokens are TypeScript constants in `packages/core/src/theme-preset.ts`: `defaultColorPreset`,
  `defaultColorPresetDark`, `defaultSpacing`, `defaultRadius`, `defaultTypography`,
  `defaultShadows`, `defaultTransitions`, `defaultZIndex`. Types are in
  `packages/core/src/theme.ts`; `createTheme()` merges overrides over them.
- That file is the single source of truth. Two generators read it:
  `packages/design-tokens/scripts/generate-token-defaults.ts` writes SCSS maps, and the Rust crate
  `packages/tokens-rust` has a generated `generated.rs` (CI fails on drift).
- `packages/mcp` serves a token catalogue to agents (`grundtone_list_tokens`, light theme only).
- There is **no machine-readable token export** (no W3C design tokens JSON, no Style Dictionary
  file). The values are 39 colours in two themes (light and dark), 8 spacing steps, 9 radii, and
  typography (3 families, 9 sizes, 7 weights, 6 line heights).

## v1: what the plugin does

One button, "Sync tokens". It creates or updates, in the open file:

| Collection               | Modes       | Variables                                                                         |
| ------------------------ | ----------- | --------------------------------------------------------------------------------- |
| `Grundtone / Color`      | Light, Dark | `color/<token>` (COLOR, e.g. `color/primary-light`)                               |
| `Grundtone / Spacing`    | Default     | `spacing/<step>` (FLOAT, px)                                                      |
| `Grundtone / Radius`     | Default     | `radius/<step>` (FLOAT, px)                                                       |
| `Grundtone / Typography` | Default     | `font-family/*` (STRING), `font-size/*`, `font-weight/*`, `line-height/*` (FLOAT) |

Plus local styles: one colour style per colour variable (bound to the variable, so it follows the
mode) and one text style per font-size step (`Grundtone/<size>`, bound to the size variable).

Idempotent: collections, variables and styles are matched by name. A re-run updates changed values
and creates nothing that already exists. Extra variables or modes a designer added are left alone.

Conversions: `rem` to px at 16px per rem; `rgba()` and hex to Figma's 0..1 RGBA; a font stack to its
first family. If the brand font (IBM Plex Sans) is not installed, text styles fall back to Inter and
the result says so.

Works on every Figma plan: it only uses the free plugin API (local variables). No REST API, no
tokens, no network access (`networkAccess` is `none`).

## How tokens get into the plugin

**Chosen for v1: bundled from `@grundtone/core` at build time** (tsup inlines it into one
`code.js`). It needs no new export format, cannot drift from the source, and the build runs in the
existing workspace.

Alternative, for v2: add a W3C design tokens JSON export (generated next to the SCSS and Rust
generators, drift-checked in CI like the Rust file). That would also serve Style Dictionary, Tokens
Studio and the MCP server, and would let the plugin load a customer's own theme (a JSON file picked
in the UI) instead of only Grundtone's defaults. It is a small addition but a new public artefact,
so it is Allan's call.

## v2 candidates (not built)

1. **Check**: scan the selection or page and flag fills, strokes, corner radii and spacing that are
   not bound to a Grundtone variable, with "bind to nearest token" as a fix.
2. **Custom themes**: load a `createTheme()` result or the JSON export above.
3. **Shadows**: Figma effect styles from `defaultShadowDefinitions` (variables cannot hold shadows).
4. **Component library**: a published Figma library file with Grundtone components that use these
   variables. Needs a Figma file and an owner; plugin code is not the hard part.
5. **Code Connect**: maps Figma components to Vue components. Needs a paid Figma Organization or
   Enterprise plan. Not planned unless the plan changes.
6. **Reverse direction**: read variables from Figma and diff against `@grundtone/core`.
7. **Publish to Figma Community**: needs a Figma account and a review; out of scope here.

## What is verified

- Mapping (colour parsing, rem to px, naming, modes, text styles) is unit-tested with vitest.
- The sync is unit-tested against an in-memory fake of the Figma API: first run, second run (nothing
  created or changed), changed value (updated in place), missing font (fallback).
- Typecheck against `@figma/plugin-typings` passes and the bundle builds.
- **Not verified**: a run inside real Figma. The fake follows the documented API, but only a real
  import will show API differences (for example variable binding on text styles).

## Load it in Figma desktop

```bash
pnpm install
pnpm --filter @grundtone/figma-plugin build
```

Then in Figma desktop: Plugins, Development, Import plugin from manifest, and pick
`packages/figma-plugin/manifest.json`. Run it from Plugins, Development, Grundtone Tokens. The
manifest `id` is a placeholder; Figma assigns a real one when a plugin is published.

## Open questions for Allan

1. Add a W3C design tokens JSON export to the repo (v2 route), or keep bundling from `core`?
2. Should the plugin live in this public repo long term, and be published to Figma Community, or
   stay an internal tool? Publishing needs a Figma account.
3. Variable names: are `color/primary-light` and collections `Grundtone / Color` the naming you want
   designers to see? Renaming later breaks bindings in existing files.
4. Do you want Light/Dark only, or also a mode per customer brand (via `createTheme`)?
5. Is brand-font fallback to Inter acceptable, or should the sync fail if IBM Plex Sans is missing?
6. Is a Figma Organization plan on the table? It decides whether Code Connect is worth planning.
7. PR bookkeeping: this repo asks for an issue or riff id in the PR body and branch name. See the
   PR.
