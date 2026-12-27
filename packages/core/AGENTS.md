# @grundtone/core

The definitions every other package builds on: the theme and its defaults, the project config,
branding, toggle sizes and shared types. No runtime dependencies and no CSS: importing it has no
side effects. The CSS variables are in `@grundtone/design-system`.

```typescript
import { createTheme, defaultTheme, THEME_INJECTION_KEY, type Theme } from '@grundtone/core';

const { light, dark } = createTheme({
  light: { colors: { primary: '#0a7d5a' } },
  dark: { colors: { primary: '#4dabf7' } },
});
```

Every export, with defaults and types, is described in `apps/docs/core/core-api.md`. Keep that page
as the one reference and do not repeat it here.

## Where things are

| File                  | Holds                                                      |
| --------------------- | ---------------------------------------------------------- |
| `src/theme.ts`        | Theme types and `THEME_INJECTION_KEY`                      |
| `src/theme-preset.ts` | Defaults, `createTheme`, `defaultTheme` and shadow helpers |
| `src/config.ts`       | `defineGrundtoneConfig`, `getClassPrefix`, `getIconColor`  |
| `src/branding.ts`     | `createBranding`, `defaultBranding` and logo sizes         |
| `src/toggle.ts`       | `TOGGLE_SIZES`                                             |
| `src/types/index.ts`  | `ComponentProps`, `Size`, `Variant` and icon types         |

`packages/design-system/scripts/generate-token-defaults.ts` writes the CSS defaults from
`theme-preset.ts`. The colour contrast is checked in `src/theme-contrast.test.ts`.
