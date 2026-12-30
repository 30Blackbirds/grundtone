import { describe, expect, it } from 'vitest';
import {
  buildCollections,
  buildTextStyles,
  COLLECTION_NAMES,
  firstFontFamily,
  fontStyleName,
  parseColor,
  toKebab,
  toPixels,
} from './mapping';
import { grundtoneTokens } from './tokens';

describe('parseColor', () => {
  it('parses 6-digit hex', () => {
    expect(parseColor('#ff0000')).toEqual({ r: 1, g: 0, b: 0, a: 1 });
  });
  it('parses 3-digit hex', () => {
    expect(parseColor('#fff')).toEqual({ r: 1, g: 1, b: 1, a: 1 });
  });
  it('parses 8-digit hex alpha', () => {
    expect(parseColor('#00000080').a).toBeCloseTo(0.5, 2);
  });
  it('parses rgba with and without spaces', () => {
    expect(parseColor('rgba(255,255,255,0.95)')).toEqual({
      r: 1,
      g: 1,
      b: 1,
      a: 0.95,
    });
    expect(parseColor('rgb(0, 0, 255)')).toEqual({ r: 0, g: 0, b: 1, a: 1 });
  });
  it('throws on unsupported input', () => {
    expect(() => parseColor('hsl(0,0%,0%)')).toThrow(/Unsupported colour/);
  });
});

describe('toPixels', () => {
  it('converts rem, px and numbers', () => {
    expect(toPixels('0.25rem')).toBe(4);
    expect(toPixels('1.5rem')).toBe(24);
    expect(toPixels('12px')).toBe(12);
    expect(toPixels('0')).toBe(0);
    expect(toPixels(1.5)).toBe(1.5);
  });
  it('throws on unsupported input', () => {
    expect(() => toPixels('calc(1rem)')).toThrow(/Unsupported length/);
  });
});

describe('small helpers', () => {
  it('kebab-cases keys', () => {
    expect(toKebab('primaryLight')).toBe('primary-light');
    expect(toKebab('2xl')).toBe('2xl');
  });
  it('takes the first family of a font stack', () => {
    expect(firstFontFamily("'IBM Plex Sans', Arial, sans-serif")).toBe(
      'IBM Plex Sans',
    );
    expect(firstFontFamily('Inter')).toBe('Inter');
  });
  it('maps weights to Figma style names', () => {
    expect(fontStyleName(600)).toBe('SemiBold');
    expect(fontStyleName(123)).toBe('Regular');
  });
});

describe('buildCollections with the real Grundtone tokens', () => {
  const collections = buildCollections(grundtoneTokens);
  const byName = (n: string) => collections.find(c => c.name === n)!;

  it('creates the four collections', () => {
    expect(collections.map(c => c.name)).toEqual(
      Object.values(COLLECTION_NAMES),
    );
  });

  it('gives colours light and dark modes', () => {
    const color = byName(COLLECTION_NAMES.color);
    expect(color.modes).toEqual(['Light', 'Dark']);
    const primary = color.variables.find(v => v.name === 'color/primary')!;
    expect(primary.type).toBe('COLOR');
    expect(Object.keys(primary.values)).toEqual(['Light', 'Dark']);
    expect(primary.values.Light).not.toEqual(primary.values.Dark);
  });

  it('covers every semantic colour in both modes', () => {
    const color = byName(COLLECTION_NAMES.color);
    expect(color.variables).toHaveLength(
      Object.keys(grundtoneTokens.colorsLight).length,
    );
  });

  it('maps spacing and radius to pixels', () => {
    const md = byName(COLLECTION_NAMES.spacing).variables.find(
      v => v.name === 'spacing/md',
    )!;
    expect(md.values.Default).toBe(16);
    const full = byName(COLLECTION_NAMES.radius).variables.find(
      v => v.name === 'radius/full',
    )!;
    expect(full.values.Default).toBe(9999);
  });

  it('maps typography to string and float variables', () => {
    const t = byName(COLLECTION_NAMES.typography).variables;
    expect(t.find(v => v.name === 'font-family/base')).toMatchObject({
      type: 'STRING',
      values: { Default: 'IBM Plex Sans' },
    });
    expect(t.find(v => v.name === 'font-size/base')!.values.Default).toBe(16);
    expect(t.find(v => v.name === 'font-weight/bold')!.values.Default).toBe(
      700,
    );
    expect(t.find(v => v.name === 'line-height/normal')!.values.Default).toBe(
      1.5,
    );
  });

  it('has unique names within each collection', () => {
    for (const c of collections) {
      const names = c.variables.map(v => v.name);
      expect(new Set(names).size).toBe(names.length);
    }
  });

  it('throws when a colour has no dark value', () => {
    expect(() =>
      buildCollections({ ...grundtoneTokens, colorsDark: {} }),
    ).toThrow(/no dark value/);
  });
});

describe('buildTextStyles', () => {
  it('makes one style per font size', () => {
    const styles = buildTextStyles(grundtoneTokens.typography);
    expect(styles).toHaveLength(
      Object.keys(grundtoneTokens.typography.fontSize).length,
    );
    expect(styles[0]).toMatchObject({
      name: 'Grundtone/xs',
      fontSize: 12,
      fontWeight: 400,
    });
  });
});
