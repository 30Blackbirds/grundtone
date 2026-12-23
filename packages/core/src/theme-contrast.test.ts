import { describe, expect, it } from 'vitest';
import {
  defaultColorPreset,
  defaultColorPresetDark,
  type ColorPreset,
} from './theme-preset';

type Rgb = [number, number, number];

/** `#rrggbb` or `rgba(r,g,b,a)` as it looks painted on `background`. */
function paint(color: string, background: Rgb = [0, 0, 0]): Rgb {
  if (color.startsWith('#'))
    return [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16)) as Rgb;
  const [r, g, b, a] = color.match(/[\d.]+/g)!.map(Number);
  return [r!, g!, b!].map((c, i) => c * a! + background[i]! * (1 - a!)) as Rgb;
}

function luminance(rgb: Rgb): number {
  const [r, g, b] = rgb.map(c => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

function contrast(color: string, on: string): number {
  const background = paint(on);
  const [hi, lo] = [
    luminance(paint(color, background)),
    luminance(background),
  ].sort((a, b) => b - a);
  return (hi! + 0.05) / (lo! + 0.05);
}

const BACKGROUNDS = [
  'background',
  'backgroundAlt',
  'surface',
  'surfaceAlt',
  'surfaceRaised',
] as const;

/** WCAG 2.2: 1.4.3 for text, 1.4.11 for control borders and focus rings. */
const MINIMUM: Array<[keyof ColorPreset, number]> = [
  ['text', 4.5],
  ['textSecondary', 4.5],
  ['textPlaceholder', 4.5],
  ['error', 4.5],
  ['borderMedium', 3],
  ['borderStrong', 3],
  ['focus', 3],
  ['focusRing', 3],
];

describe.each([
  ['light', defaultColorPreset],
  ['dark', defaultColorPresetDark],
])('contrast in the default %s theme', (_mode, colors) => {
  it.each(MINIMUM)('%s is at least %s:1 on every surface', (token, minimum) => {
    const failing = BACKGROUNDS.map(b => ({
      on: b,
      ratio: contrast(colors[token], colors[b]),
    })).filter(({ ratio }) => ratio < minimum);
    expect(failing).toEqual([]);
  });

  it('borderStrong stands out more than borderMedium', () => {
    expect(contrast(colors.borderStrong, colors.background)).toBeGreaterThan(
      contrast(colors.borderMedium, colors.background),
    );
  });
});

it('the measure itself: known ratios', () => {
  expect(contrast('#000000', '#ffffff')).toBeCloseTo(21, 5);
  expect(contrast('rgba(0,89,179,0.25)', '#ffffff')).toBeLessThan(3);
});
