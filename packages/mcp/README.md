# @grundtone/mcp

MCP server that gives agents direct, version-locked knowledge of the Grundtone design system:
component APIs, design tokens and recent changes. The catalog is generated from the `@grundtone/vue`
source when the package is built.

Tools: `grundtone_list_components`, `grundtone_get_component`, `grundtone_search_components`,
`grundtone_list_tokens` and `grundtone_whats_new`.

## Use it

Add it to your MCP client, for example Claude Code:

```sh
claude mcp add grundtone -- npx -y @grundtone/mcp
```

Other clients take the same command (`npx -y @grundtone/mcp`) in their MCP config.

## Documentation

Install steps for more clients, every tool with arguments and example answers, and how the catalog
is built are in the [MCP server page](https://grundtone.dev/core/mcp) of the documentation.

## Build

```sh
pnpm --filter @grundtone/mcp build   # tsc to dist/, then generates catalog.json
pnpm --filter @grundtone/mcp dev     # run from source; set GRUNDTONE_ROOT to a checkout
```
