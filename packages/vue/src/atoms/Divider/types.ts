export type DividerSpacing =
  'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';

/**
 * Horizontal rule, optionally with a centred label such as "or". Without a
 * label it is an `<hr>`; with one the label is read and the lines are not.
 */
export interface DividerProps {
  /** Centred label text (the default slot wins over it) */
  label?: string;
  /** Vertical margin, from the spacing tokens */
  spacing?: DividerSpacing;
}
