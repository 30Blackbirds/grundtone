import { describe, expect, it } from 'vitest';
import { dropIndex, moveItem } from './reorder';
import { bands } from '../../../../../fixtures/rockfaker';

const names = bands.map(band => band.name);

describe('moveItem', () => {
  it('moves an entry down and up without touching the input', () => {
    const [a, b, c] = names;
    expect(moveItem(names, 0, 2)).toEqual([b, c, a]);
    expect(moveItem(names, 2, 0)).toEqual([c, a, b]);
    expect(names).toEqual([a, b, c]);
  });

  it('returns an equal copy for a move to the same place', () => {
    const moved = moveItem(names, 1, 1);
    expect(moved).toEqual(names);
    expect(moved).not.toBe(names);
  });
});

describe('dropIndex', () => {
  // Three rows of 40 px from y = 0.
  const rects = [0, 40, 80].map(top => ({ top, height: 40 }));

  it('places the row before the first other row whose middle is below', () => {
    expect(dropIndex(10, rects, 1)).toBe(0);
    expect(dropIndex(50, rects, 0)).toBe(0);
    expect(dropIndex(61, rects, 0)).toBe(1);
    expect(dropIndex(101, rects, 0)).toBe(2);
    expect(dropIndex(500, rects, 2)).toBe(2);
  });

  it('ignores the dragged row itself', () => {
    expect(dropIndex(25, rects, 0)).toBe(0);
    expect(dropIndex(95, rects, 2)).toBe(2);
  });
});
