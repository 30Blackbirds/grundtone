import { describe, it, expect } from 'vitest';
import { createTheme } from '@grundtone/core';
import type { Theme } from '@grundtone/core';
import { applyThemeToDOM } from './applyThemeToDOM';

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
