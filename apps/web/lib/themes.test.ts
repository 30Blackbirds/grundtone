import { createTheme } from '@grundtone/core';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  contrast,
  cssVariables,
  customTheme,
  customThemeCode,
  showTheme,
  themes,
  tokenChanges,
} from './themes';
import type { SiteTheme } from './themes';

/** Stands in for the page's root element and keeps what is set on it. */
const root = new Map<string, string>();
beforeEach(() => {
  root.clear();
  vi.stubGlobal('document', {
    documentElement: {
      style: {
        setProperty: (name: string, value: string) => root.set(name, value),
        removeProperty: (name: string) => root.delete(name),
      },
    },
  });
});
afterEach(() => vi.unstubAllGlobals());

const names = (entry: SiteTheme) =>
  tokenChanges(entry).flatMap(group => group.changes.map(c => c.name));

describe('tokenChanges', () => {
  it('finds nothing to show for grundtone light', () => {
    expect(tokenChanges(themes.light)).toEqual([]);
  });

  it('shows the value before and after', () => {
    const [colors] = tokenChanges(themes.resotone);
    expect(colors.colors).toBe(true);
    expect(colors.changes).toContainEqual({
      name: '--color-primary',
      from: themes.light.theme.colors.primary,
      to: '#1b1a2e',
    });
  });

  it('groups the Resotone changes, and leaves out what stays the same', () => {
    const groups = tokenChanges(themes.resotone);
    expect(groups.map(g => g.label)).toEqual([
      'Colours',
      'Fonts',
      'Shape and pattern',
    ]);
    expect(names(themes.resotone)).toEqual(
      expect.arrayContaining([
        '--shadow-hard-color',
        '--font-family-heading',
        '--radius-md',
        '--desk-dot-gap',
      ]),
    );
    expect(names(themes.resotone)).not.toContain('--space-md');
  });

  it.each(['dark', 'blog', 'resotone'] as const)(
    'accounts for every difference between grundtone light and %s',
    key => {
      const base = cssVariables(themes.light);
      const own = cssVariables(themes[key]);
      const changed = Object.keys(own).filter(
        name => name.startsWith('--') && own[name] !== base[name],
      );
      expect(names(themes[key]).sort()).toEqual(changed.sort());
    },
  );
});

describe('showTheme', () => {
  it('puts the listed values on the page', () => {
    showTheme(themes.resotone);
    expect(Object.fromEntries(root)).toEqual(cssVariables(themes.resotone));
  });

  it('leaves nothing of a theme behind when another is chosen', () => {
    showTheme(themes.resotone);
    showTheme(themes.light, themes.resotone);
    expect(Object.fromEntries(root)).toEqual(cssVariables(themes.light));
  });
});

describe('customTheme', () => {
  it('changes the chosen colour and corners, and nothing that was not asked', () => {
    const changed = names(customTheme({ primary: '#1f6f4a', radius: 20 }));
    expect(changed).toEqual(
      expect.arrayContaining(['--color-primary', '--radius-md']),
    );
    expect(changed).not.toContain('--color-background');
  });

  it.each(['#ffe14d', '#0b1f3a', '#e94560', '#808080'])(
    'keeps the text on a %s button readable',
    primary => {
      const { colors } = customTheme({ primary, radius: 8 }).theme;
      expect(contrast(primary, colors.onPrimary!)).toBeGreaterThanOrEqual(4.5);
    },
  );
});

describe('customThemeCode', () => {
  it('is code that makes the same theme', () => {
    const choice = { primary: '#1f6f4a', radius: 20 };
    const applied: unknown[] = [];
    const body = customThemeCode(choice).replace(/^import .*$/gm, '');
    new Function('createTheme', 'applyThemeToDOM', body)(
      createTheme,
      (theme: unknown) => applied.push(theme),
    );
    expect(applied).toEqual([customTheme(choice).theme]);
  });
});

describe('contrast', () => {
  it('gives the ratios WCAG defines, in either order', () => {
    expect(contrast('#000000', '#ffffff')).toBeCloseTo(21);
    expect(contrast('#ffffff', '#767676')).toBeCloseTo(4.54, 2);
    expect(contrast('#123456', '#123456')).toBe(1);
  });
});
