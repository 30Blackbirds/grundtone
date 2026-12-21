# Theme mode

A theme has a mode: `'light'`, `'dark'` or `'auto'`, where `auto` follows the operating system. The
helpers in `@grundtone/utils` resolve the mode and keep it between visits. They work the same on web
and in React Native, and the browser ones are safe on the server.
`GrundtoneThemeProvider` (see [useTheme](/vue/use-theme)) uses them; use them directly when you build your own provider.

```ts
import {
  THEME_STORAGE_KEY,
  resolveThemeMode,
  getSystemIsDark,
  getSystemThemeMode,
  persistThemeMode,
  loadPersistedThemeMode,
  camelToKebab,
} from '@grundtone/utils';
```

The `ThemeMode` type is `'light' | 'dark' | 'auto'` and `ResolvedMode` is `'light' | 'dark'`.
`ThemeMode` is declared again in `@grundtone/utils` so that it does not depend on `@grundtone/core`;
the two are identical.

| Export                            | Does                                                                          |
| --------------------------------- | ----------------------------------------------------------------------------- |
| `THEME_STORAGE_KEY`               | The default `localStorage` key: `'grundtone-theme-mode'`                      |
| `resolveThemeMode(mode, systemIsDark)` | Turns a mode into `'light'` or `'dark'`; `auto` follows `systemIsDark`   |
| `getSystemIsDark()`               | `true` when the system prefers dark; `false` on the server                    |
| `getSystemThemeMode()`            | The same as `'light'` or `'dark'`; `'light'` on the server                    |
| `persistThemeMode(mode, key?)`    | Saves the mode in `localStorage`; does nothing on the server or when storage is blocked |
| `loadPersistedThemeMode(key?)`    | The saved mode, or `null` when none is saved, it is not a valid mode, or on the server |
| `camelToKebab(text)`              | Turns a theme key into a CSS variable name part                               |

```ts
THEME_STORAGE_KEY; // 'grundtone-theme-mode'

resolveThemeMode('auto', true); // 'dark'
resolveThemeMode('auto', false); // 'light'
resolveThemeMode('light', true); // 'light'

// On the server (no window):
getSystemIsDark(); // false
getSystemThemeMode(); // 'light'
loadPersistedThemeMode(); // null

// In the browser:
persistThemeMode('dark');
loadPersistedThemeMode(); // 'dark'

camelToKebab('primaryLight'); // 'primary-light'
camelToKebab('borderStrong'); // 'border-strong'
```

A typical start-up reads the saved mode, falls back to `'auto'`, and resolves it:

```ts
const mode = loadPersistedThemeMode() ?? 'auto';
const resolved = resolveThemeMode(mode, getSystemIsDark()); // 'light' or 'dark'
```

`camelToKebab` is how a theme key such as `primaryLight` becomes the custom property
`--color-primary-light`. See [Theme Configuration](/guide/theme-configuration) for how a theme is
built and applied, and [Theme and config](/core/core-api) for the rest of `@grundtone/core`.
