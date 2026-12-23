/**
 * Pager for a list or table: "1–25 of 240" and previous / next buttons, with
 * an optional list of page numbers. Pages are 1-based.
 */
export interface PaginationProps {
  /** Current page, 1-based (v-model) */
  page: number;
  /** Rows per page */
  pageSize: number;
  /** Total number of rows */
  total: number;
  /** Show the page-number list with ellipses */
  showPages?: boolean;
  /** Page numbers shown on each side of the current page */
  siblings?: number;
  /** Accessible name of the nav element. Default 'Pagination' */
  ariaLabel?: string;
  /** Word between the range and the total ("1–25 of 240"). Default 'of' */
  ofLabel?: string;
  /** Text of the previous button. Default 'Previous' */
  previousLabel?: string;
  /** Text of the next button. Default 'Next' */
  nextLabel?: string;
  /** Accessible name of a page button; `{page}` is replaced by the number. Default 'Page {page}' */
  pageAriaLabel?: string;
}
