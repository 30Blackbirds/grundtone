/** A length in rem as a number of points, with 16 to a rem. */
export function rem(value: string): number {
  return parseFloat(value) * 16;
}

/** A `#rrggbb` colour with transparency. */
export function hexAlpha(hex: string, alpha: number): string {
  const [r, g, b] = [1, 3, 5].map(at => parseInt(hex.slice(at, at + 2), 16));
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
