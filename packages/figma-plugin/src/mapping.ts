/**
 * Pure token-to-variable mapping. No Figma API is touched here, so it can be
 * unit-tested without a Figma file. `sync.ts` applies the result.
 */

export interface Rgba {
  r: number;
  g: number;
  b: number;
  a: number;
}

export type VariableValue = number | string | Rgba;

export interface VariableSpec {
  /** Slash-separated Figma name, e.g. `color/primary-light`. */
  name: string;
  type: 'COLOR' | 'FLOAT' | 'STRING';
  /** One value per mode name of the owning collection. */
  values: Record<string, VariableValue>;
}

export interface CollectionSpec {
  name: string;
  modes: string[];
  variables: VariableSpec[];
}

export interface TokenInput {
  colorsLight: Record<string, string>;
  colorsDark: Record<string, string>;
  spacing: Record<string, string>;
  radius: Record<string, string>;
  typography: {
    fontFamily: Record<string, string>;
    fontSize: Record<string, string>;
    fontWeight: Record<string, number>;
    lineHeight: Record<string, number>;
  };
}

export const COLLECTION_NAMES = {
  color: 'Grundtone / Color',
  spacing: 'Grundtone / Spacing',
  radius: 'Grundtone / Radius',
  typography: 'Grundtone / Typography',
} as const;

export const LIGHT_MODE = 'Light';
export const DARK_MODE = 'Dark';
export const DEFAULT_MODE = 'Default';

/** 1rem = 16px, the same assumption the design system's 8px grid comments make. */
const REM_PX = 16;

/** `primaryLight` -> `primary-light`, `2xl` stays `2xl`. */
export function toKebab(key: string): string {
  return key.replace(/[A-Z]/g, m => `-${m.toLowerCase()}`);
}

/** Parses `#rgb`, `#rrggbb`, `#rrggbbaa`, `rgb()` and `rgba()` into 0..1 channels. */
export function parseColor(input: string): Rgba {
  const value = input.trim().toLowerCase();

  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(value);
  if (hex) {
    let h = hex[1];
    if (h.length === 3) h = h.replace(/./g, c => c + c);
    const n = (i: number) => parseInt(h.slice(i, i + 2), 16) / 255;
    return { r: n(0), g: n(2), b: n(4), a: h.length === 8 ? n(6) : 1 };
  }

  const fn =
    /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)$/.exec(
      value,
    );
  if (fn) {
    return {
      r: Number(fn[1]) / 255,
      g: Number(fn[2]) / 255,
      b: Number(fn[3]) / 255,
      a: fn[4] === undefined ? 1 : Number(fn[4]),
    };
  }

  throw new Error(`Unsupported colour value: "${input}"`);
}

/** Converts `0.25rem`, `16px`, `0` or a bare number to pixels. */
export function toPixels(input: string | number): number {
  if (typeof input === 'number') return input;
  const m = /^(-?[\d.]+)(rem|px)?$/.exec(input.trim());
  if (!m) throw new Error(`Unsupported length value: "${input}"`);
  const n = Number(m[1]);
  return m[2] === 'rem' ? n * REM_PX : n;
}

/** First family of a CSS font stack: `'IBM Plex Sans', Arial` -> `IBM Plex Sans`. */
export function firstFontFamily(stack: string): string {
  const first = stack.split(',')[0].trim();
  return first.replace(/^['"]|['"]$/g, '');
}

function colorCollection(
  light: Record<string, string>,
  dark: Record<string, string>,
): CollectionSpec {
  const variables = Object.keys(light).map<VariableSpec>(key => {
    if (!(key in dark)) throw new Error(`Colour "${key}" has no dark value`);
    return {
      name: `color/${toKebab(key)}`,
      type: 'COLOR',
      values: {
        [LIGHT_MODE]: parseColor(light[key]),
        [DARK_MODE]: parseColor(dark[key]),
      },
    };
  });
  return {
    name: COLLECTION_NAMES.color,
    modes: [LIGHT_MODE, DARK_MODE],
    variables,
  };
}

function floatCollection(
  name: string,
  group: string,
  entries: Record<string, string | number>,
): CollectionSpec {
  return {
    name,
    modes: [DEFAULT_MODE],
    variables: Object.entries(entries).map(([key, value]) => ({
      name: `${group}/${toKebab(key)}`,
      type: 'FLOAT' as const,
      values: { [DEFAULT_MODE]: toPixels(value) },
    })),
  };
}

function typographyCollection(t: TokenInput['typography']): CollectionSpec {
  const variables: VariableSpec[] = [];
  for (const [k, v] of Object.entries(t.fontFamily)) {
    variables.push({
      name: `font-family/${toKebab(k)}`,
      type: 'STRING',
      values: { [DEFAULT_MODE]: firstFontFamily(v) },
    });
  }
  for (const [k, v] of Object.entries(t.fontSize)) {
    variables.push({
      name: `font-size/${toKebab(k)}`,
      type: 'FLOAT',
      values: { [DEFAULT_MODE]: toPixels(v) },
    });
  }
  for (const [k, v] of Object.entries(t.fontWeight)) {
    variables.push({
      name: `font-weight/${toKebab(k)}`,
      type: 'FLOAT',
      values: { [DEFAULT_MODE]: v },
    });
  }
  for (const [k, v] of Object.entries(t.lineHeight)) {
    variables.push({
      name: `line-height/${toKebab(k)}`,
      type: 'FLOAT',
      values: { [DEFAULT_MODE]: v },
    });
  }
  return {
    name: COLLECTION_NAMES.typography,
    modes: [DEFAULT_MODE],
    variables,
  };
}

/** Maps Grundtone's tokens to four Figma variable collections. */
export function buildCollections(tokens: TokenInput): CollectionSpec[] {
  return [
    colorCollection(tokens.colorsLight, tokens.colorsDark),
    floatCollection(COLLECTION_NAMES.spacing, 'spacing', tokens.spacing),
    floatCollection(COLLECTION_NAMES.radius, 'radius', tokens.radius),
    typographyCollection(tokens.typography),
  ];
}

export interface TextStyleSpec {
  name: string;
  fontFamily: string;
  fontWeight: number;
  fontSize: number;
  /** Unitless multiplier, converted to a percentage when applied. */
  lineHeight: number;
}

/** One text style per font-size step, using the body weight and normal leading. */
export function buildTextStyles(t: TokenInput['typography']): TextStyleSpec[] {
  return Object.entries(t.fontSize).map(([key, size]) => ({
    name: `Grundtone/${toKebab(key)}`,
    fontFamily: firstFontFamily(t.fontFamily.base),
    fontWeight: t.fontWeight.normal,
    fontSize: toPixels(size),
    lineHeight: t.lineHeight.normal,
  }));
}

/** Weight number to the style name Figma fonts use. Unknown weights fall back to Regular. */
export function fontStyleName(weight: number): string {
  const names: Record<number, string> = {
    100: 'Thin',
    300: 'Light',
    400: 'Regular',
    500: 'Medium',
    600: 'SemiBold',
    700: 'Bold',
    800: 'ExtraBold',
  };
  return names[weight] ?? 'Regular';
}
