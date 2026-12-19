import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const applyThemeToDOM = vi.hoisted(() => vi.fn());
const getSystemThemeMode = vi.hoisted(() => vi.fn());
const runtimeConfig = vi.hoisted(() => ({ public: {} as Record<string, any> }));

vi.mock('#app', () => ({
  defineNuxtPlugin: (fn: (app: unknown) => void) => fn,
  useRuntimeConfig: () => runtimeConfig,
}));
vi.mock('@grundtone/vue', () => ({ applyThemeToDOM, getSystemThemeMode }));

import plugin from './plugin';

const light = { mode: 'light' };
const dark = { mode: 'dark' };

describe('theme runtime plugin', () => {
  let listener: (() => void) | undefined;

  beforeEach(() => {
    vi.clearAllMocks();
    listener = undefined;
    vi.stubGlobal('window', {
      matchMedia: () => ({
        addEventListener: (_: string, cb: () => void) => {
          listener = cb;
        },
      }),
    });
  });
  afterEach(() => vi.unstubAllGlobals());

  const run = () => (plugin as unknown as (app: unknown) => void)({});

  it('applies the theme for the current system mode and follows changes', () => {
    runtimeConfig.public.grundtone = { theme: { light, dark } };
    getSystemThemeMode.mockReturnValue('light');
    run();
    expect(applyThemeToDOM).toHaveBeenLastCalledWith(light);

    getSystemThemeMode.mockReturnValue('dark');
    listener!();
    expect(applyThemeToDOM).toHaveBeenLastCalledWith(dark);
  });

  it('does nothing without a theme', () => {
    runtimeConfig.public.grundtone = {};
    run();
    expect(applyThemeToDOM).not.toHaveBeenCalled();
    expect(listener).toBeUndefined();
  });
});
