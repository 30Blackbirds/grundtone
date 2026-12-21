export type LayoutGap =
  'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';

/**
 * Vertical layout: children in a column with an even gap from the spacing
 * tokens. Use it instead of margins between siblings.
 */
export interface StackProps {
  /** Space between children, from the spacing tokens */
  gap?: LayoutGap;
  /** Element to render */
  as?: string;
}
