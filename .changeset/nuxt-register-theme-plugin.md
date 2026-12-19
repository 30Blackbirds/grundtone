---
'@grundtone/nuxt': patch
---

Register the runtime theme plugin. The module never called `addPlugin`, so the `grundtone.theme`
option in `nuxt.config` had no effect. The plugin now runs client-only when a theme is configured,
applies the light or dark theme for the system mode, and follows system mode changes. The server
render keeps the static design-system defaults until hydration.
