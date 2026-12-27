export interface BreadcrumbItem {
  /** Visible label */
  label: string;
  /** URL for navigation link (omit for current page) */
  href?: string;
  /** Vue Router destination (alternative to href for SPA) */
  to?: string | Record<string, unknown>;
  /**
   * Makes the item a button that emits `select`, for a path that chooses
   * something on the same page. `href` and `to` come first.
   */
  value?: string | number;
}

export interface BreadcrumbProps {
  /** Breadcrumb items — last item is treated as current page */
  items: BreadcrumbItem[];
  /** Separator character between items */
  separator?: string;
  /** Accessible label for the nav element. Default 'Breadcrumb' */
  ariaLabel?: string;
}
