import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';
import {
  SEMANTIC_COLOR_KEYS,
  createTheme,
  defaultBorderWidth,
  defaultColorPreset,
  defaultColorPresetDark,
  defaultRadius,
  defaultShadowDefinitions,
  defaultShadows,
  defaultShadowHard,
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
    // Built from the parts; the parts default to exactly the old value.
    expect(defaultShadows.hard).toBe(
      'var(--shadow-hard-x) var(--shadow-hard-y) 0 0 var(--shadow-hard-color)',
    );
    expect(defaultShadowHard).toEqual({
      x: '4px',
      y: '4px',
      color: 'var(--color-border-strong)',
    });
    expect(shadowLayersToCSS(defaultShadowDefinitions.hard!)).toBe(
      `${defaultShadowHard.x} ${defaultShadowHard.y} 0 0 ${defaultShadowHard.color}`,
    );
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

describe('hard shadow per mode', () => {
  const ink = (opacity: number, colorToken?: 'text') => [
    {
      x: 4,
      y: 4,
      blur: 0,
      spread: 0,
      color: '#000000',
      opacity,
      ...(colorToken ? { colorToken } : {}),
    },
  ];

  it('lets light and dark draw the hard shadow in different colours', () => {
    const { light, dark } = createTheme({
      light: { shadowDefinitions: { hard: ink(0.14, 'text') } },
      dark: { shadowDefinitions: { hard: ink(0.5) } },
    });
    expect(light.shadows.hard).toBe(
      '4px 4px 0 0 color-mix(in srgb, var(--color-text) 14%, transparent)',
    );
    expect(dark.shadows.hard).toBe('4px 4px 0 0 rgba(0, 0, 0, 0.5)');
  });

  it('keeps the default hard shadow when nothing is set', () => {
    const { light, dark } = createTheme({});
    expect(light.shadows.hard).toBe(defaultShadows.hard);
    expect(dark.shadows.hard).toBe(defaultShadows.hard);
  });
});

describe('desk and title bar stripe colours', () => {
  it('are semantic colour keys with a light and a dark default', () => {
    for (const key of ['desk', 'deskDot', 'titlebarStripe'] as const) {
      expect(SEMANTIC_COLOR_KEYS).toContain(key);
      expect(defaultColorPreset[key]).toMatch(/^#[0-9a-f]{6}$/);
      expect(defaultColorPresetDark[key]).toMatch(/^#[0-9a-f]{6}$/);
      expect(defaultColorPresetDark[key]).not.toBe(defaultColorPreset[key]);
    }
  });

  it('can be overridden per mode like any other colour', () => {
    const { light, dark } = createTheme({
      light: { desk: '#ffffff' },
      dark: { colors: { deskDot: '#111111' } },
    });
    expect(light.colors.desk).toBe('#ffffff');
    expect(light.colors.deskDot).toBe(defaultColorPreset.deskDot);
    expect(dark.colors.deskDot).toBe('#111111');
  });

  it('keeps the colour presets in step with the semantic key list', () => {
    expect(Object.keys(defaultColorPreset).sort()).toEqual(
      [...SEMANTIC_COLOR_KEYS].sort(),
    );
    expect(Object.keys(defaultColorPresetDark).sort()).toEqual(
      [...SEMANTIC_COLOR_KEYS].sort(),
    );
  });
});

describe('old-style colour sets', () => {
  it('compile without desk, deskDot and titlebarStripe', () => {
    const pkg = resolve(__dirname, '..');
    const tsc = resolve(pkg, '../../node_modules/typescript/bin/tsc');
    const run = spawnSync(
      process.execPath,
      [
        tsc,
        '--noEmit',
        '--strict',
        '--skipLibCheck',
        '--target',
        'es2022',
        '--module',
        'esnext',
        '--moduleResolution',
        'bundler',
        '--pretty',
        'false',
        'test-types/old-theme-colors.typecheck.ts',
      ],
      { cwd: pkg, encoding: 'utf8' },
    );
    const own = `${run.stdout}${run.stderr}`
      .split('\n')
      .filter(line => line.startsWith('test-types/'));
    expect(own).toEqual([]);
  }, 120_000);

  it('get the default desk colours from createTheme', () => {
    const { light, dark } = createTheme({ light: { primary: '#123456' } });
    expect(light.colors.desk).toBe(defaultColorPreset.desk);
    expect(dark.colors.titlebarStripe).toBe(
      defaultColorPresetDark.titlebarStripe,
    );
  });
});

describe('hard shadow tokens', () => {
  it('has default parts in both modes', () => {
    const { light, dark } = createTheme({});
    expect(light.shadowHard).toEqual(defaultShadowHard);
    expect(dark.shadowHard).toEqual(defaultShadowHard);
  });

  it('lets a mode set only the colour', () => {
    const { light, dark } = createTheme({
      light: { shadowHard: { color: 'rgba(28,32,36,0.14)' } },
      dark: { shadowHard: { color: 'rgba(0,0,0,0.5)' } },
    });
    expect(light.shadowHard).toEqual({
      x: '4px',
      y: '4px',
      color: 'rgba(28,32,36,0.14)',
    });
    expect(dark.shadowHard?.color).toBe('rgba(0,0,0,0.5)');
    expect(light.shadows.hard).toBe(defaultShadows.hard);
  });

  it('keeps an explicit shadowDefinitions.hard as written', () => {
    const { light } = createTheme({
      light: {
        shadowDefinitions: {
          hard: [
            { x: 6, y: 6, blur: 0, spread: 0, color: '#ff00ff', opacity: 1 },
          ],
        },
      },
    });
    expect(light.shadows.hard).toBe('6px 6px 0 0 rgba(255, 0, 255, 1)');
  });
});
