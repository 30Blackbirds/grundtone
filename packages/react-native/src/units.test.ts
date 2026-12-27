import { describe, expect, it } from 'vitest';
import { hexAlpha, rem } from './units';

describe('units', () => {
  it('turns rem into points', () => {
    expect(rem('1rem')).toBe(16);
    expect(rem('0.875rem')).toBe(14);
  });

  it('adds transparency to a colour', () => {
    expect(hexAlpha('#1a2b3c', 0.5)).toBe('rgba(26, 43, 60, 0.5)');
  });
});
