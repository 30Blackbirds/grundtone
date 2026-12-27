# MCP server for agents

`@grundtone/mcp` is a [Model Context Protocol](https://modelcontextprotocol.io) server. It gives an AI
coding agent exact knowledge of the Grundtone design system: which components exist, their props,
slots and events, the design-token values, the icon names, the CSS classes, the SCSS mixins, the helper
functions and composables, and what changed lately. With it the agent reuses what exists instead of
inventing it, and passes real names instead of guessing.

The server reads a catalog that is generated from the Grundtone source when the package is
built. Props, slots, events and descriptions come from the code itself, so the answers match the version you
have installed. The server only reads: it changes nothing on your machine and makes no network calls.

## Install

The server talks over standard input and output. A client starts it with `npx`, so there is nothing to
install by hand; Node.js 18 or newer is needed.

::: code-group

```sh [Claude Code]
claude mcp add grundtone -- npx -y @grundtone/mcp@latest
```

```json [Claude Desktop]
// claude_desktop_config.json
{
  "mcpServers": {
    "grundtone": { "command": "npx", "args": ["-y", "@grundtone/mcp@latest"] }
  }
}
```

```json [Cursor]
// .cursor/mcp.json (project) or ~/.cursor/mcp.json (all projects)
{
  "mcpServers": {
    "grundtone": { "command": "npx", "args": ["-y", "@grundtone/mcp@latest"] }
  }
}
```

```json [VS Code]
// .vscode/mcp.json
{
  "servers": {
    "grundtone": { "command": "npx", "args": ["-y", "@grundtone/mcp@latest"] }
  }
}
```

:::

Any other client that can start a stdio server takes the same command: `npx -y @grundtone/mcp@latest`.
Restart the client afterwards, then ask it to list the Grundtone components to check that it works.

`@latest` makes `npx` look for a new version at every start. Without it, `npx` may keep starting an old
copy from its cache, and new components are missing. To lock it, name a version instead:
`npx -y @grundtone/mcp@<version>`.

## Configuration

There is nothing to configure for normal use. One environment variable exists for working inside the
Grundtone monorepo:

| Variable         | Meaning                                                                                      |
| ---------------- | -------------------------------------------------------------------------------------------- |
| `GRUNDTONE_ROOT` | Path to a Grundtone checkout. Used only when the package has no bundled `catalog.json`; the catalog is then built live from that checkout. Defaults to the repository root that holds `packages/mcp`. |

In a checkout, `pnpm --filter @grundtone/mcp dev` starts the server from source, and
`pnpm --filter @grundtone/mcp build` compiles it and regenerates `catalog.json`.

## Tools

Nine tools, all read-only. Every answer is text for the agent to read, and also comes as structured
data. Text longer than 25,000 characters is cut with a note.

| Tool                          | Arguments                          | Use it to                                                       |
| ----------------------------- | ---------------------------------- | --------------------------------------------------------------- |
| `grundtone_list_components`   | none                               | See every component with its kind and one-line summary          |
| `grundtone_get_component`     | `name` (string, required)          | Get the props, slots, events, CSS properties and docs page of one component |
| `grundtone_search_components` | `query` (string, at least 2 characters, required) | Find a component by keyword                      |
| `grundtone_list_tokens`       | `category` (string, optional)      | Read design-token values, light and dark                        |
| `grundtone_search_icons`      | `query` (string, optional), `category` (string, optional) | Find an icon name, or list them all |
| `grundtone_search_css`        | `query` (string, optional), `group` (string, optional) | Find a CSS class, or list the classes of one group |
| `grundtone_search_scss`       | `query` (string, optional)         | Find an SCSS mixin or function, or list them all                |
| `grundtone_search_exports`    | `query` (string, optional), `package` (`core`, `utils` or `vue`), `kind` (`function`, `constant`, `class` or `type`) | Find a helper function, composable, constant or type |
| `grundtone_whats_new`         | none                               | See changes that are not released yet                           |

The examples below are real answers from the server, shortened where noted.

### `grundtone_list_components`

Lists the `@grundtone/vue` components (atoms, molecules and the theme provider) with the package version and the count. A
summary is shown when the component has one.

```text
# Grundtone components (@grundtone/vue 3.10.0) — 77

- **GrundtoneThemeProvider** (provider)
- **GTAccordion** (molecule)
- **GTAccordionItem** (molecule)
- **GTAddressInput** (molecule)
- **GTAvatar** (atom) — A person, organisation or place shown as a photo or as initials. Falls back to initials when the photo fails to load.
...
```

Structured data: `{ vueVersion, count, components: [{ name, kind, summary }] }`.

### `grundtone_get_component`

Returns the API of one component, and only of that one: `GTTabs` and `GTTabPanel` each have their own
answer although they share a page. The name is case-insensitive, and the `GT` prefix is optional:
`GTButton`, `button` and `Button` all find the same component. A name that matches nothing gets a
hint, either close names or a pointer to `grundtone_list_components`.

Arguments: `{ "name": "GTMenuBar" }`

```text
# GTMenuBar (molecule)

Application menu bar (File, Edit, View …) following the WAI-ARIA menubar pattern.

`import { GTMenuBar } from '@grundtone/vue'`
Docs: https://docs.grundtone.dev/vue/menu-bar.html

## Props
- **menus**: `MenuBarMenu[]` — The menus, from left to right
- **ariaLabel**?: `string` = `'Menulinje'` — Accessible name of the menu bar

## Slots
- `start` — Before the menus, outside the menubar role, e.g. a logo
- `label`: `MenuBarLabelSlotProps` = `{ menu: MenuBarMenu; open: boolean }` — Replaces the text of a top-level item; the item stays the trigger
- `end` — After the menus, outside the menubar role, e.g. a status lamp

## Events
- `select`: `(item: MenuBarItem, menu: MenuBarMenu)`
```

How to read it:

- **Props**: a `?` after the name means the prop is optional, and `=` gives the default. No `=` means
  the component states none.
- **Slots**: the type after the colon is the slot scope. `{ from, to, total }` without types means the
  component binds these keys but does not declare their types. `cell-*` is a slot whose name you
  complete, such as `cell-price`.
- **Events**: the parentheses hold the payload.
- **Exposed on a template ref**: members you can reach through a `ref`. Shown only when there are any.
- **CSS custom properties**: the `--gt-*` properties of the component with their defaults. Shown only
  when there are any.

Structured data: `{ name, kind, importPath, folder, docsUrl, summary, props: [{ name, type, optional,
description, default }], slots: [{ name, scope, scopeProps, description }], events: [{ name, payload,
description }], exposed, cssVars: [{ name, default }] }`. `docsUrl`, `default`, `scope` and
`scopeProps` are left out when there is nothing to say.

Arguments: `{ "name": "nope" }`

```text
No component named "nope". Use grundtone_list_components to see all.
```

### `grundtone_search_components`

Finds components whose name, summary or prop names contain a keyword. Several words are tried one by
one and the results are ranked by how many words hit, so more words widen the search.

Arguments: `{ "query": "modal overlay" }`

```text
# Matches for "modal overlay" — 2

- **GTDrawer** (molecule)
- **GTModal** (molecule)
```

When nothing matches, the answer says so and points to `grundtone_list_components`. Structured data:
`{ query, count, components: [{ name, kind, summary }] }`.

### `grundtone_list_tokens`

Returns the token values, with the CSS variable to use for each one. A colour with another value in dark
mode shows both: `primary`: #0059b3, dark #4dabf7. Without
`category` it returns every category. The categories are `colors`, `space`, `radius`, `shadow`,
`z-index`, `duration`, `easing`, `font-family`, `font-size`, `font-weight`, `line-height` and
`border-width`. The match is exact: `color` finds nothing, `colors` does.

Arguments: `{ "category": "space" }`

```text
## space
- `xs`: 0.25rem (→ `var(--space-xs)`)
- `sm`: 0.5rem (→ `var(--space-sm)`)
- `md`: 1rem (→ `var(--space-md)`)
- `lg`: 1.5rem (→ `var(--space-lg)`)
- `xl`: 2rem (→ `var(--space-xl)`)
- `2xl`: 3rem (→ `var(--space-2xl)`)
- `3xl`: 4rem (→ `var(--space-3xl)`)
- `4xl`: 6rem (→ `var(--space-4xl)`)
```

An unknown category lists the available ones: `No token category "nope". Available: colors, space, ...`.
Structured data: `{ categories, tokens: [{ category, cssVarPrefix, tokens, dark }] }`, where `dark` holds only
the colours that change. The same tokens are
explained on [Colors](/web/colors) and [Theme Configuration](/guide/theme-configuration).

### `grundtone_search_icons`

Searches the icon names in `@grundtone/icons`. Words are matched one by one against name and category,
and the icon hit by most words comes first. `category` keeps one category and must match exactly.
Without arguments it lists every icon by category.

Arguments: `{ "query": "arrow left" }`

```text
# Icons in @grundtone/icons — 5 of 112

Use: `<GTIcon name="…" />`. Every name exists in both looks: provide `iconRegistry` (lines, the default) or `pixelIconRegistry` (pixels) as the registry.

- **navigation**: arrow-left, arrow-down, arrow-right, arrow-up, chevron-left
```

When nothing matches, the answer names the categories. Structured data: `{ count, categories, icons:
[{ name, category }] }`. How to use and add icons is on [Icons](/icons/).

### `grundtone_search_css`

Finds the CSS classes of `@grundtone/design-system`: utilities, component classes for plain HTML and
element classes. `@grundtone/vue` ships the same stylesheet. The words of `query` are matched one by one
against the class name, its description and its declarations, and the 40 best matches are shown.

Arguments: `{ "query": "shadow hard" }`

```text
# CSS classes for "shadow hard" — 12

- `.shadow-hard` `{ box-shadow: var(--shadow-hard) }` (also `sm:`, `md:`, `lg:`, `xl:`, `2xl:`) · shadow
...
```

`also` names the prefixes the class exists with, such as `md:shadow-hard`. `cq-md:` follows the width of
the container instead of the window, and `hover:` applies on hover. The last word is the group.

`group` lists every class of one group, with the custom properties you may set. The name must match
exactly.

Arguments: `{ "group": "window" }`

```text
# window (utility classes) — 2

- `.desk` — Dot-pattern background for the area windows sit on.
- `.window-striped` — Stripes the title bar of every window inside (card and modal windows read the custom properties this sets). Put it on the window or any ancestor.

## Optional custom properties
- `--desk-dot-size`: `var(--border-width-thin)`
...
```

Without arguments the answer is the list of groups with their number of classes. Structured data:
`{ count, classes: [{ name, group, description, css, variants }] }` for a search, `{ count, groups: [{
name, kind, docsUrl, cssVars, classes }] }` for a group, and `{ count: 0, groups: [{ name, kind, count
}] }` for the list of groups. `css` is left out when the rule is long or is not for the class alone.

### `grundtone_search_scss`

Finds the mixins and functions of `@grundtone/design-system/scss/lib`, with parameters, defaults and
description. Without `query` it lists all of them.

Arguments: `{ "query": "raised" }`

```text
# SCSS mixins and functions — 2 of 76

Use: `@use '@grundtone/design-system/scss/lib' as gt;`, then `@include gt.<mixin>` or `gt.<function>()`.

## Mixins
- `button-raised($line: 'border-strong')` — Raised button: a thin outline and a thicker bottom edge. ...
- `button-raised-plain($text: 'text')` — Fill of a raised button that is not filled with its own colour: ...
```

Structured data: `{ count, scss: [{ name, kind, signature, description }] }`. More on
[Mixins](/web/mixins) and [Functions](/web/functions).

### `grundtone_search_exports`

Finds what `@grundtone/utils`, `@grundtone/core` and `@grundtone/vue` export besides components: helper
functions, stores, composables, constants, and every type with its definition. Use it also for a type
that a prop or an event names. The words are matched one by one against name and description, an exact
name comes first, and the 15 best matches are shown.

Arguments: `{ "query": "createFocusTrap" }`

````text
# Exports for "createFocusTrap" — 1

## createFocusTrap (function)
Creates a focus trap that cycles Tab/Shift+Tab within a container. Call activate() when the container is visible, deactivate() when hidden.
`import { createFocusTrap } from '@grundtone/utils'`
```ts
createFocusTrap(container: HTMLElement, options?: FocusTrapOptions): FocusTrap
```
````

`package` and `kind` narrow the search. Without `query` the answer lists the names only. Structured data:
`{ count, exports: [{ name, kind, importPath, signature, description }] }`; the list of names leaves out
`signature` and `description`. An export that `@grundtone/vue` passes on from another package is listed
once, with the package that defines it.

### `grundtone_whats_new`

Returns the pending changesets of the repository the catalog was built from: new components, features
and breaking changes that are not in a release yet. One entry per change, with the packages it touches,
the version bump and the summary.

```text
# Pending changes

- **@grundtone/vue, @grundtone/design-system** (patch): Menu bar, status lamp, ...
```

With no pending changes the answer is `No pending changesets.` Structured data:
`{ count, entries: [{ packages, bump, summary }] }`. Released changes are on the
[Changelog](/changelog).

## How the catalog is built

When the package is built, `catalog.ts` reads:

- `packages/vue/src/{atoms,molecules}/*/index.ts` and `packages/vue/src/index.ts`: which components are
  exported, and from which `.vue` file.
- each of those `.vue` files, using the TypeScript compiler: `defineProps` with its interface and
  defaults, `defineEmits`, `defineSlots`, `defineModel`, `defineExpose`, and the `<slot>` tags of the
  template. A declaration it cannot follow stops the build, so nothing goes missing without notice.
- the component's folder: `--gt-*` custom properties named after the component, with the fallback in
  `var()` or the first value the styles declare.
- `apps/docs/vue/*.md`: the docs page of the component's folder.
- `packages/icons/src/icons/registry.generated.ts`: the icon names and categories.
- the generated `*-defaults.scss` files in `packages/design-system/src/core/`: the token values for light and dark, the same ones that become the CSS custom properties.
- `packages/design-system/src/index.scss`: compiled with Sass into the stylesheet the package ships. Every
  class in it is listed under the source file that writes it, with the comment above its rule.
- `packages/design-system/src/lib.scss`: Sass names the mixins and functions it gives, and their
  parameters and comments are read from the source.
- `packages/{core,utils,vue}/src/index.ts`: the TypeScript compiler names the exports, their signatures
  and their JSDoc.
- `.changeset/*.md`: the pending changes.

A component with no doc comment on its props or no summary shows up with less detail, so the quality of
the answers follows the quality of the JSDoc in the source. A test compares the same catalog with the
component pages and fails when a component has no page, or when a page leaves out a prop, event or slot. Other tests compare the catalog with the published
stylesheet, the SCSS library and the exports of the packages, and fail when one class, mixin, function or
export is missing, or when a mixin, function or constant has no description.

Not in the catalog: `@grundtone/react-native`, `@grundtone/email`, `@grundtone/nuxt` and the scripts for
plain HTML in `@grundtone/design-system/behaviors`.
