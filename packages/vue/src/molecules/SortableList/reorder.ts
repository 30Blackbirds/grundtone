/** A copy of `items` with the entry at `from` moved to `to`. */
export function moveItem<T>(
  items: readonly T[],
  from: number,
  to: number,
): T[] {
  const next = [...items];
  const [moved] = next.splice(from, 1);
  if (moved !== undefined) next.splice(to, 0, moved);
  return next;
}

/**
 * Index the dragged row belongs at, from the pointer's y and the rows' boxes
 * (the dragged row's own box included). The row goes before the first other
 * row whose middle is below the pointer.
 */
export function dropIndex(
  y: number,
  rects: readonly Pick<DOMRect, 'top' | 'height'>[],
  from: number,
): number {
  let index = 0;
  rects.forEach((rect, i) => {
    if (i !== from && y > rect.top + rect.height / 2) index++;
  });
  return index;
}
