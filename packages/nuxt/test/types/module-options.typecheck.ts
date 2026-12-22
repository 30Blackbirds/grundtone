import { createTheme } from '@grundtone/core';
import type { ModuleOptions } from '../../src/module';

// Checked by `pnpm typecheck` (tsconfig.typecheck.json), never run.
// `theme` takes what createTheme() returns, with no cast.
export const fromCreateTheme: ModuleOptions = {
  theme: createTheme({ light: { colors: { primary: '#123456' } } }),
};

// And it is a real Theme, not an open record.
export const notATheme: ModuleOptions = {
  // @ts-expect-error `light` must be a Theme
  theme: { light: { nope: 1 } },
};

export const withDialogDefaults: ModuleOptions = {
  dialogDefaults: {
    variant: 'window',
    closePosition: 'start',
    closeIcon: 'box',
  },
};

export const notADialogDefault: ModuleOptions = {
  // @ts-expect-error unknown variant
  dialogDefaults: { variant: 'nope' },
};

export const withThemeMode: ModuleOptions = {
  themeMode: { default: 'dark', cookieName: 'theme', inlineScript: true },
};

export const notAThemeMode: ModuleOptions = {
  // @ts-expect-error the setting that follows the device is `system`
  themeMode: { default: 'auto' },
};
