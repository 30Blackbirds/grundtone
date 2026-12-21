import { describe, expect, it } from 'vitest';
import { typeaheadIndex } from './typeahead';

const labels = ['Copy', 'Cut', 'Paste'];

describe('typeaheadIndex', () => {
  it.each([
    ['c', 0, 1],
    ['C', 1, 0],
    ['p', 0, 2],
    ['c', -1, 0],
    ['p', 2, 2],
    ['x', 0, -1],
    [' ', 0, -1],
    ['Enter', 0, -1],
  ])('%j from %i gives %i', (key, current, expected) => {
    expect(typeaheadIndex(labels, current, key)).toBe(expected);
  });

  it('finds nothing in an empty menu', () => {
    expect(typeaheadIndex([], 0, 'c')).toBe(-1);
  });
});
