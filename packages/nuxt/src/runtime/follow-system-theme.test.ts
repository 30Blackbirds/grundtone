import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const applyThemeToDOM = vi.hoisted(() => vi.fn());
const getSystemThemeMode = vi.hoisted(() => vi.fn());

vi.mock('@grundtone/vue', () => ({ applyThemeToDOM, getSystemThemeMode }));

import { followSystemTheme } from './follow-system-theme';

const light = { mode: 'light' } as never;
const dark = { mode: 'dark' } as never;

describe('followSystemTheme', () => {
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

  it('applies the theme for the current system mode and follows changes', () => {
    getSystemThemeMode.mockReturnValue('light');
    followSystemTheme({ light, dark });
    expect(applyThemeToDOM).toHaveBeenLastCalledWith(light);

    getSystemThemeMode.mockReturnValue('dark');
    listener!();
    expect(applyThemeToDOM).toHaveBeenLastCalledWith(dark);
  });

  it('does nothing without both themes', () => {
    followSystemTheme(undefined);
    followSystemTheme({ light });
    expect(applyThemeToDOM).not.toHaveBeenCalled();
    expect(listener).toBeUndefined();
  });
});
