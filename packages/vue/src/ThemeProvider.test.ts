import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import {
  createTheme,
  type ThemeConfig,
  type ThemeProviderContext,
} from '@grundtone/core';
import { GrundtoneThemeProvider, useTheme } from './index';

// The provider writes the active theme as CSS variables on <html>.
describe('GrundtoneThemeProvider', () => {
  beforeEach(() => {
    vi.stubGlobal('matchMedia', () => ({
      matches: false,
      addEventListener: () => {},
      removeEventListener: () => {},
    }));
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    document.documentElement.removeAttribute('style');
  });

  /** The variables that `theme` gives in a mode. */
  function variables(theme: ThemeConfig | undefined, mode: 'light' | 'dark') {
    let context!: ThemeProviderContext;
    const wrapper = mount(GrundtoneThemeProvider, {
      props: { theme, mode, persistMode: false },
      slots: {
        default: {
          setup() {
            context = useTheme();
            return () => null;
          },
        },
      },
    });
    const { style } = document.documentElement;
    const read = (name: string) => style.getPropertyValue(`--${name}`);
    const result = { read, theme: context.theme.value };
    wrapper.unmount();
    return result;
  }

  const groups = {
    radius: { lg: '0' },
    spacing: { md: '20px' },
    typography: { fontFamily: { base: 'Chicago' }, fontSize: { sm: '13px' } },
    borderWidth: { medium: '3px' },
    transitions: { duration: { fast: '0ms' } },
    shadowHard: { x: '6px' },
    zIndex: { toast: 5000 },
  } satisfies ThemeConfig;
  const expected = {
    'radius-lg': '0',
    'space-md': '20px',
    'font-family-base': 'Chicago',
    'font-size-sm': '13px',
    'border-width-medium': '3px',
    'duration-fast': '0ms',
    'shadow-hard-x': '6px',
    'z-toast': '5000',
  };
  const readAll = (read: (name: string) => string) =>
    Object.fromEntries(Object.keys(expected).map(name => [name, read(name)]));

  it.each(['light', 'dark'] as const)('writes every group in %s', mode => {
    const { read, theme } = variables({ [mode]: groups }, mode);
    expect(readAll(read)).toEqual(expected);
    // What is left out keeps its default, and useTheme() says the same.
    expect(read('radius-md')).toBe(createTheme({}).light.radius.md);
    expect(theme.radius.lg).toBe('0');
    expect(theme.zIndex.modal).toBe(createTheme({}).light.zIndex.modal);
  });

  it('keeps the groups of one mode out of the other', () => {
    const { read } = variables({ dark: groups }, 'light');
    expect(read('radius-lg')).toBe(createTheme({}).light.radius.lg);
  });

  it('takes what createTheme() returns', () => {
    const made = createTheme({
      light: groups,
      dark: { radius: { lg: '9px' } },
    });
    expect(readAll(variables(made, 'light').read)).toEqual(expected);
    expect(variables(made, 'dark').read('radius-lg')).toBe('9px');
  });

  it('uses a single theme in both modes, but its colours in light only', () => {
    const single = { ...groups, colors: { background: '#fffbe6' } };
    const light = variables(single, 'light');
    expect(readAll(light.read)).toEqual(expected);
    expect(light.read('color-background')).toBe('#fffbe6');
    const dark = variables(single, 'dark');
    expect(readAll(dark.read)).toEqual(expected);
    expect(dark.read('color-background')).toBe(
      createTheme({}).dark.colors.background,
    );
  });

  it('writes nothing but defaults for what is not a group', () => {
    const { read, theme } = variables({ light: { mode: 'light' } }, 'light');
    expect(theme.colors).toEqual(createTheme({}).light.colors);
    expect(read('color-mode')).toBe('');
    expect(variables(undefined, 'dark').theme).toEqual(createTheme({}).dark);
  });
});
