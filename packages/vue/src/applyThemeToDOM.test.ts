import { describe, it, expect } from 'vitest';
import { createTheme } from '@grundtone/core';
import type { Theme } from '@grundtone/core';
import { applyThemeToDOM, applyThemeTokens } from './applyThemeToDOM';

describe('applyThemeToDOM — border widths and hard shadow', () => {
  it('sets the border width scale as CSS custom properties', () => {
    const el = document.createElement('div');
    const { light } = createTheme({
      light: { borderWidth: { medium: '3px' } },
    });
    applyThemeToDOM(light, el);
    expect([
      el.style.getPropertyValue('--border-width-thin'),
      el.style.getPropertyValue('--border-width-medium'),
      el.style.getPropertyValue('--border-width-thick'),
    ]).toEqual(['1px', '3px', '4px']);
  });

  it('falls back to the default scale for a theme without one', () => {
    const el = document.createElement('div');
    const { light } = createTheme({});
    const legacy: Theme = { ...light };
    delete legacy.borderWidth;
    applyThemeToDOM(legacy, el);
    expect(el.style.getPropertyValue('--border-width-medium')).toBe('2px');
  });

  it('sets the hard shadow, drawn in a colour token by default', () => {
    const el = document.createElement('div');
    applyThemeToDOM(createTheme({}).light, el);
    expect(el.style.getPropertyValue('--shadow-hard')).toBe(
      'var(--shadow-hard-x) var(--shadow-hard-y) 0 0 var(--shadow-hard-color)',
    );
    expect(
      ['x', 'y', 'color'].map(k =>
        el.style.getPropertyValue(`--shadow-hard-${k}`),
      ),
    ).toEqual(['4px', '4px', 'var(--color-border-strong)']);
  });

  it('lets each mode set only the hard shadow colour', () => {
    const light = document.createElement('div');
    const dark = document.createElement('div');
    const t = createTheme({
      light: { shadowHard: { color: 'rgba(28,32,36,0.14)' } },
      dark: { shadowHard: { color: 'rgba(0,0,0,0.5)' } },
    });
    applyThemeToDOM(t.light, light);
    applyThemeToDOM(t.dark, dark);
    expect(light.style.getPropertyValue('--shadow-hard-color')).toBe(
      'rgba(28,32,36,0.14)',
    );
    expect(dark.style.getPropertyValue('--shadow-hard-color')).toBe(
      'rgba(0,0,0,0.5)',
    );
    expect(light.style.getPropertyValue('--shadow-hard-x')).toBe('4px');
    expect(light.style.getPropertyValue('--shadow-hard')).toContain(
      'var(--shadow-hard-color)',
    );
  });

  it('applyThemeTokens writes only the parts it is given', () => {
    const el = document.createElement('div');
    applyThemeTokens({ shadowHard: { x: '6px' } }, el);
    expect(el.style.getPropertyValue('--shadow-hard-x')).toBe('6px');
    expect(el.style.getPropertyValue('--shadow-hard-y')).toBe('');
  });

  it('applies a hard shadow override', () => {
    const el = document.createElement('div');
    const { dark } = createTheme({
      dark: {
        shadowDefinitions: {
          hard: [
            {
              x: 6,
              y: 6,
              blur: 0,
              spread: 0,
              color: '#000000',
              opacity: 1,
              colorToken: 'text',
            },
          ],
        },
      },
    });
    applyThemeToDOM(dark, el);
    expect(el.style.getPropertyValue('--shadow-hard')).toBe(
      '6px 6px 0 0 var(--color-text)',
    );
  });
});

describe('applyThemeTokens — partial apply', () => {
  it('writes only the tokens given', () => {
    const el = document.createElement('div');
    applyThemeTokens(
      {
        colors: { primary: '#123456' },
        radius: { md: '9px' },
        typography: { fontFamily: { sans: 'Inter' } },
      },
      el,
    );
    expect(el.style.getPropertyValue('--color-primary')).toBe('#123456');
    expect(el.style.getPropertyValue('--radius-md')).toBe('9px');
    expect(el.style.getPropertyValue('--font-family-sans')).toBe('Inter');
    expect(el.style.length).toBe(3);
  });

  it('does not write color-scheme, defaults or shadow-none', () => {
    const el = document.createElement('div');
    applyThemeTokens({ colors: { primary: '#fff' } }, el);
    expect(el.style.getPropertyValue('color-scheme')).toBe('');
    expect(el.style.getPropertyValue('--border-width-medium')).toBe('');
    expect(el.style.getPropertyValue('--shadow-none')).toBe('');
  });

  it('writes color-scheme only when mode is given', () => {
    const el = document.createElement('div');
    applyThemeTokens({ mode: 'dark' }, el);
    expect(el.style.getPropertyValue('color-scheme')).toBe('dark');
    expect(el.style.length).toBe(1);
  });

  it('leaves existing variables alone and skips undefined values', () => {
    const el = document.createElement('div');
    el.style.setProperty('--color-surface', 'red');
    applyThemeTokens({ colors: { primary: undefined } }, el);
    expect(el.style.getPropertyValue('--color-surface')).toBe('red');
    expect(el.style.getPropertyValue('--color-primary')).toBe('');
  });

  it('applies a whole theme the same as applyThemeToDOM except shadow-none', () => {
    const a = document.createElement('div');
    const b = document.createElement('div');
    const { light } = createTheme({});
    applyThemeToDOM(light, a);
    applyThemeTokens(light, b);
    expect(a.style.getPropertyValue('--shadow-none')).toBe('none');
    a.style.removeProperty('--shadow-none');
    a.style.removeProperty('color-scheme');
    b.style.removeProperty('color-scheme');
    expect(b.style.cssText).toBe(a.style.cssText);
  });
});
