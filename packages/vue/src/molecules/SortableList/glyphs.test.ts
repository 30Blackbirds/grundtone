import { describe, expect, it } from 'vitest';
import { iconRegistry } from '@grundtone/icons';
import { sortableGlyphs } from './glyphs';

describe('sortable list glyphs', () => {
  it.each([
    ['grip', 'grip-vertical'],
    ['up', 'chevron-up'],
    ['down', 'chevron-down'],
  ] as const)('%s is the set icon %s', (glyph, name) => {
    const { body, viewBox } = iconRegistry[name];
    expect(sortableGlyphs[glyph]).toEqual({ body, viewBox });
  });
});
