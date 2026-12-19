import { describe, it, expect } from 'vitest';
import {
  createTheme,
  defaultBorderWidth,
  defaultRadius,
  defaultShadowDefinitions,
  defaultShadows,
  defaultSpacing,
  defaultTypography,
  shadowLayersToCSS,
} from './theme-preset';

// createTheme accepts two forms per mode (riff qw9kcvy4x7whhmzcur84km4s):
//
// - a bare colour preset: { light: { primary } }
// - an override object: { light: { colors, typography, radius, spacing, transitions } }
//
// 2.22.0 accepted both. 3.0.0 dropped the override form without declaring it:
// every value in such an object silently resolved to the defaults, and the
// group objects were spread into the colour map. Consumers passing published
// tenant tokens (Studio's SDK among them) would ship the default brand.

describe('createTheme — override object form', () => {
  const overrides = {
    colors: { primary: '#123456', background: '#fafafa' },
    typography: { fontFamily: { mono: "'Contract Mono', monospace" } },
    radius: { md: '9px' },
    spacing: { md: '13px' },
    transitions: { duration: { fast: '75ms' } },
  };

  it('applies colours, radius, spacing, typography and transitions in light mode', () => {
    const { light } = createTheme({ light: overrides });
    expect({
      mode: light.mode,
      primary: light.colors.primary,
      background: light.colors.background,
      radius: light.radius.md,
      spacing: light.spacing.md,
      mono: light.typography.fontFamily.mono,
      fast: light.transitions.duration.fast,
    }).toEqual({
      mode: 'light',
      primary: '#123456',
      background: '#fafafa',
      radius: '9px',
      spacing: '13px',
      mono: "'Contract Mono', monospace",
      fast: '75ms',
    });
  });

  it('applies the same override form in dark mode', () => {
    const { dark } = createTheme({ dark: overrides });
    expect([
      dark.mode,
      dark.colors.primary,
      dark.radius.md,
      dark.spacing.md,
    ]).toEqual(['dark', '#123456', '9px', '13px']);
  });

  it('merges partial groups with the defaults instead of replacing them', () => {
    const { light } = createTheme({ light: overrides });
    expect(light.typography.fontFamily.base).toBe(
      defaultTypography.fontFamily.base,
    );
    expect(light.typography.fontSize).toEqual(defaultTypography.fontSize);
    expect(light.radius.sm).toBe(defaultRadius.sm);
    expect(light.spacing.lg).toBe(defaultSpacing.lg);
  });

  it('never spreads a token group into the colour map', () => {
    const { light, dark } = createTheme({ light: overrides, dark: overrides });
    for (const theme of [light, dark]) {
      for (const group of [
        'colors',
        'typography',
        'radius',
        'spacing',
        'transitions',
      ]) {
        expect(Object.keys(theme.colors)).not.toContain(group);
      }
    }
  });

  it('accepts an override object with only one group', () => {
    const { light } = createTheme({ light: { radius: { md: '2px' } } });
    expect(light.radius.md).toBe('2px');
    expect(light.colors.primary).toBe(createTheme({}).light.colors.primary);
  });
});

describe('createTheme — bare colour preset form (unchanged)', () => {
  it('applies colours per mode', () => {
    const { light, dark } = createTheme({
      light: { primary: '#0a0a0a' },
      dark: { primary: '#f5f5f5' },
    });
    expect([light.colors.primary, dark.colors.primary]).toEqual([
      '#0a0a0a',
      '#f5f5f5',
    ]);
  });

  it('uses the defaults for everything else', () => {
    const { light } = createTheme({ light: { primary: '#0a0a0a' } });
    expect(light.radius).toEqual(defaultRadius);
    expect(light.spacing).toEqual(defaultSpacing);
  });

  it('accepts an empty call', () => {
    const { light, dark } = createTheme({});
    expect([light.mode, dark.mode]).toEqual(['light', 'dark']);
  });
});

describe('border width scale', () => {
  it('defaults to thin, medium and thick', () => {
    expect(defaultBorderWidth).toEqual({
      thin: '1px',
      medium: '2px',
      thick: '4px',
    });
    const { light, dark } = createTheme({});
    expect([light.borderWidth, dark.borderWidth]).toEqual([
      defaultBorderWidth,
      defaultBorderWidth,
    ]);
  });

  it('merges a partial override per mode', () => {
    const { light, dark } = createTheme({
      light: { borderWidth: { medium: '3px' } },
    });
    expect(light.borderWidth).toEqual({ ...defaultBorderWidth, medium: '3px' });
    expect(dark.borderWidth).toEqual(defaultBorderWidth);
  });
});

describe('hard shadow', () => {
  it('is an offset shadow with no blur and no spread', () => {
    const [layer] = defaultShadowDefinitions.hard!;
    expect(defaultShadowDefinitions.hard).toHaveLength(1);
    expect(layer).toMatchObject({ x: 4, y: 4, blur: 0, spread: 0 });
  });

  it('is drawn in a colour token, so it follows light and dark', () => {
    expect(defaultShadows.hard).toBe('4px 4px 0 0 var(--color-border-strong)');
  });

  it('mixes a token colour with transparency when opacity is below 1', () => {
    expect(
      shadowLayersToCSS([
        {
          x: 2,
          y: 2,
          blur: 0,
          spread: 0,
          color: '#000000',
          opacity: 0.5,
          colorToken: 'text',
        },
      ]),
    ).toBe(
      '2px 2px 0 0 color-mix(in srgb, var(--color-text) 50%, transparent)',
    );
  });

  it('keeps rgba() for layers without a colour token', () => {
    expect(defaultShadows.xs).toBe('0 1px 2px 0 rgba(0, 0, 0, 0.05)');
  });
});

describe('shadow overrides', () => {
  const hard = [
    { x: 6, y: 6, blur: 0, spread: 0, color: '#ff00ff', opacity: 1 },
  ];

  it('replaces one shadow and keeps the rest', () => {
    const { light } = createTheme({ light: { shadowDefinitions: { hard } } });
    expect(light.shadowDefinitions.hard).toEqual(hard);
    expect(light.shadowDefinitions.md).toEqual(defaultShadowDefinitions.md);
  });

  it('derives the CSS shadow strings from the merged definitions', () => {
    const { light, dark } = createTheme({
      light: { shadowDefinitions: { hard } },
    });
    expect(light.shadows.hard).toBe('6px 6px 0 0 rgba(255, 0, 255, 1)');
    expect(light.shadows.md).toBe(defaultShadows.md);
    expect(dark.shadows.hard).toBe(defaultShadows.hard);
  });

  it('never spreads borderWidth or shadowDefinitions into the colour map', () => {
    const { light } = createTheme({
      light: { borderWidth: { thin: '2px' }, shadowDefinitions: { hard } },
    });
    expect(Object.keys(light.colors)).not.toContain('borderWidth');
    expect(Object.keys(light.colors)).not.toContain('shadowDefinitions');
  });
});
