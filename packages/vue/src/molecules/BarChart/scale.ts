/**
 * Round values from zero to at least `max`, evenly spaced, for the lines behind
 * the bars. Whole numbers get whole steps: there is no half publish.
 */
export function niceTicks(max: number, whole: boolean): number[] {
  if (!(max > 0) || !Number.isFinite(max)) return [0];
  const raw = max / 3;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  let step =
    [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find(
      n => n * magnitude >= raw * 0.999,
    )! * magnitude;
  if (whole) step = Math.ceil(step);
  const count = Math.ceil((max / step) * 0.999999);
  // Multiplying leaves 0.30000000000000004, so the digits are cut.
  return Array.from({ length: count + 1 }, (_, i) =>
    Number((i * step).toPrecision(12)),
  );
}
