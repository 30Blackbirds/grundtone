export type SkeletonShape = 'text' | 'block' | 'circle';

export interface SkeletonProps {
  /** What it holds the place of: lines of text, a box, or an avatar */
  shape?: SkeletonShape;
  /** Number of text lines. The last of several is shorter */
  lines?: number;
  /** CSS width, e.g. `12rem`. Default the full width, for a circle `2.5rem` */
  width?: string;
  /** CSS height of a block. Default `6rem` */
  height?: string;
}
