/**
 * Page heading with actions: a title (and optional description) on the left,
 * action buttons on the right. The actions wrap below the title on narrow
 * screens.
 */
export interface PageHeaderProps {
  /** Heading text (the `title` slot wins over it). Without a title or slot no heading is rendered */
  title?: string;
  /** Short text under the title (the `description` slot wins over it) */
  description?: string;
  /** Heading level, 1 to 6 */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}
