/** Heading level of the empty-state title. */
export type EmptyStateHeadingLevel = 2 | 3 | 4 | 5 | 6;

/**
 * "Nothing here yet": a title, an optional explanation and an optional action
 * (default slot), for a list, table or page section without content.
 */
export interface EmptyStateProps {
  /** What is empty, e.g. "Ingen bookinger endnu" */
  title: string;
  /** Optional explanation or next step */
  text?: string;
  /** Optional GTIcon name, shown above the title (decorative) */
  icon?: string;
  /** Heading level of the title, to fit the page outline */
  headingLevel?: EmptyStateHeadingLevel;
  /**
   * Announce the empty state to screen readers with `role="status"`. Off by
   * default: turn it on only where the state appears after a user action (a
   * filter or a search that returned nothing), never for content that is
   * empty on page load.
   */
  live?: boolean;
}
