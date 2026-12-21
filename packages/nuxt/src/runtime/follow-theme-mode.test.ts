import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const applyThemeToDOM = vi.hoisted(() => vi.fn());
const getSystemThemeMode = vi.hoisted(() => vi.fn());

vi.mock('@grundtone/vue', () => ({ applyThemeToDOM, getSystemThemeMode }));

import { nextTick, ref } from 'vue';

import { followThemeMode } from './follow-theme-mode';
import type { ThemeModeSetting } from './theme-mode';

const light = { mode: 'light' } as never;
const dark = { mode: 'dark' } as never;

describe('followThemeMode', () => {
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
    followThemeMode({ light, dark }, ref('system'));
    expect(applyThemeToDOM).toHaveBeenLastCalledWith(light);

    getSystemThemeMode.mockReturnValue('dark');
    listener!();
    expect(applyThemeToDOM).toHaveBeenLastCalledWith(dark);
  });

  it('applies the chosen mode instead of the system one, and follows it', async () => {
    getSystemThemeMode.mockReturnValue('light');
    const mode = ref<ThemeModeSetting>('dark');
    followThemeMode({ light, dark }, mode);
    expect(applyThemeToDOM).toHaveBeenLastCalledWith(dark);

    listener!();
    expect(applyThemeToDOM).toHaveBeenLastCalledWith(dark);

    mode.value = 'system';
    await nextTick();
    expect(applyThemeToDOM).toHaveBeenLastCalledWith(light);
  });

  it('starts from the initial mode while the state still has the old one', () => {
    followThemeMode({ light, dark }, ref('light'), 'dark');
    expect(applyThemeToDOM).toHaveBeenLastCalledWith(dark);
  });

  it('does nothing without both themes', () => {
    followThemeMode(undefined, ref('dark'));
    followThemeMode({ light }, ref('dark'));
    expect(applyThemeToDOM).not.toHaveBeenCalled();
    expect(listener).toBeUndefined();
  });
});
