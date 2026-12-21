import type { LayoutGap } from '../Stack/types';

export type ClusterAlign = 'start' | 'center' | 'end' | 'baseline' | 'stretch';
export type ClusterJustify = 'start' | 'center' | 'end' | 'between';

/**
 * Horizontal layout that wraps: children in a row with an even gap, flowing
 * onto new lines when there is no room. For toolbars, tag lists and buttons.
 */
export interface ClusterProps {
  /** Space between children, from the spacing tokens */
  gap?: LayoutGap;
  /** Cross-axis alignment (`align-items`) */
  align?: ClusterAlign;
  /** Main-axis distribution (`justify-content`) */
  justify?: ClusterJustify;
  /** Element to render */
  as?: string;
}
