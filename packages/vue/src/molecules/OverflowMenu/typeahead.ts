/**
 * Type-ahead for menus (WAI-ARIA APG): the index of the next label after
 * `current` that starts with `key`, wrapping around, or -1. Keys that are not a
 * single printable character, and Space (which activates), never match.
 */
export function typeaheadIndex(
  labels: readonly string[],
  current: number,
  key: string,
): number {
  if (key.length !== 1 || key === ' ') return -1;
  const char = key.toLowerCase();
  for (let step = 1; step <= labels.length; step++) {
    const i = (Math.max(current, -1) + step) % labels.length;
    if (labels[i]!.trim().toLowerCase().startsWith(char)) return i;
  }
  return -1;
}
