import type { FocusPointValue } from './types';

const clamp01 = (n: number) =>
  Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : 0.5;

/** Drops float noise: four decimals are enough for any image. */
const round4 = (n: number) => Math.round(n * 10000) / 10000;

/**
 * CSS `object-position` (or `background-position`) for a focal point, e.g.
 * `'50% 30%'`. Without a point it returns `'50% 50%'`, the browser default.
 *
 * @example
 * <img :style="{ objectFit: 'cover', objectPosition: focusToObjectPosition(point) }">
 */
export function focusToObjectPosition(
  point: FocusPointValue | null | undefined,
): string {
  if (!point) return '50% 50%';
  const pct = (n: number) => `${round4(clamp01(n) * 100)}%`;
  return `${pct(point.x)} ${pct(point.y)}`;
}

/**
 * The relative point (0..1, clamped) of a pointer event inside a rectangle,
 * usually the image's getBoundingClientRect(). A rectangle without size gives
 * the centre.
 */
export function pointFromEvent(
  event: Pick<MouseEvent, 'clientX' | 'clientY'>,
  rect: Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>,
): FocusPointValue {
  if (!rect.width || !rect.height) return { x: 0.5, y: 0.5 };
  return {
    x: round4(clamp01((event.clientX - rect.left) / rect.width)),
    y: round4(clamp01((event.clientY - rect.top) / rect.height)),
  };
}
