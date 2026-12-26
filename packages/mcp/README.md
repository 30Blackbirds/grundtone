# @grundtone/mcp

MCP server that gives agents direct, version-locked knowledge of the Grundtone design system:
component APIs (props, slots, events, CSS custom properties), design tokens for light and dark,
icons, CSS classes, SCSS mixins and functions, helper functions, composables and types, and recent
changes. The catalog is generated from the source when the package is built.

Tools: `grundtone_list_components`, `grundtone_get_component`, `grundtone_search_components`,
`grundtone_list_tokens`, `grundtone_search_icons`, `grundtone_search_css`, `grundtone_search_scss`,
`grundtone_search_exports` and `grundtone_whats_new`.

## Use it

Add it to your MCP client, for example Claude Code:

```sh
claude mcp add grundtone -- npx -y @grundtone/mcp@latest
```

Other clients take the same command (`npx -y @grundtone/mcp@latest`) in their MCP config.

## Documentation

Install steps for more clients, every tool with arguments and example answers, and how the catalog
is built are in the [MCP server page](https://docs.grundtone.dev/core/mcp.html) of the
documentation.

## Build

```sh
pnpm --filter @grundtone/mcp build   # tsc to dist/, then generates catalog.json
pnpm --filter @grundtone/mcp dev     # run from source; set GRUNDTONE_ROOT to a checkout
```
