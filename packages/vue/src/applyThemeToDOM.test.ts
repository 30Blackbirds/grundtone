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
      '4px 4px 0 0 var(--color-border-strong)',
    );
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
