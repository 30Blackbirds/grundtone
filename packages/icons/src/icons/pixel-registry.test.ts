import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { collectSvgs } from '../../scripts/svg-source';
import {
  collectPixelIcons,
  parsePixels,
  pixelBody,
} from '../../scripts/pixel-source';
import { iconRegistry, pixelIconRegistry } from './index';

const row = (pixels: string) => pixels.padEnd(16, '.');
const grid = (...rows: string[]) =>
  [...rows.map(row), ...Array(16 - rows.length).fill(row(''))].join('\n');

describe('pixel set', () => {
  it('has the same names and categories as the line set', () => {
    const shape = (set: Record<string, { category?: string }>) =>
      Object.entries(set).map(([name, icon]) => [name, icon.category]);
    expect(shape(pixelIconRegistry)).toEqual(shape(iconRegistry));
  });

  it('matches its source files', () => {
    const sources = collectPixelIcons(
      join(__dirname, 'pixel'),
      collectSvgs(join(__dirname, 'svg')),
    );
    expect(
      Object.entries(pixelIconRegistry).map(([name, icon]) => ({
        name,
        ...icon,
      })),
      'run `pnpm generate:icons` and commit the result',
    ).toEqual(sources.map(source => ({ ...source })));
  });

  it('gives every icon its own drawing', () => {
    const bodies = Object.values(pixelIconRegistry).map(icon => icon.body);
    expect(new Set(bodies).size).toBe(bodies.length);
  });

  it('leaves the colour to the icon component', () => {
    for (const [name, icon] of Object.entries(pixelIconRegistry)) {
      expect(icon.body, name).not.toMatch(/\s(stroke|fill)=/);
      expect(icon.viewBox, name).toBe('0 0 16 16');
    }
  });
});

describe('pixel source', () => {
  it('draws one stroke per run of pixels', () => {
    expect(pixelBody(parsePixels(grid('##.#', '', '..###'), 'x'))).toContain(
      'd="M0 0.5h2M3 0.5h1M2 2.5h3"',
    );
  });

  it.each([
    ['too few lines', '################'],
    ['a short line', grid('').replace('.', '')],
    ['another character', grid('x')],
  ])('refuses %s', (_, raw) => {
    expect(() => parsePixels(raw, 'broken')).toThrow(/"broken" must be 16/);
  });

  it('refuses an icon without a drawing and a drawing without an icon', () => {
    const icons = collectSvgs(join(__dirname, 'svg'));
    const extra = { ...icons[0]!, name: 'no-drawing' };
    expect(() =>
      collectPixelIcons(join(__dirname, 'pixel'), [...icons.slice(1), extra]),
    ).toThrow(/Missing: no-drawing\. Without a line icon: /);
  });
});
