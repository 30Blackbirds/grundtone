/** A page number, or a gap in the list. */
export type PaginationItem = number | 'ellipsis';

/**
 * Page numbers to show: the first and last page, the current page with
 * `siblings` on each side, and an ellipsis where pages are skipped. A gap of a
 * single page is shown as that page rather than an ellipsis.
 */
export function paginationItems(
  page: number,
  pageCount: number,
  siblings = 1,
): PaginationItem[] {
  if (pageCount < 1) return [];
  const keep = new Set<number>([1, pageCount]);
  for (let i = page - siblings; i <= page + siblings; i++) {
    if (i >= 1 && i <= pageCount) keep.add(i);
  }
  const sorted = [...keep].sort((a, b) => a - b);
  const items: PaginationItem[] = [];
  let previous = 0;
  for (const n of sorted) {
    if (n - previous === 2) items.push(previous + 1);
    else if (n - previous > 2) items.push('ellipsis');
    items.push(n);
    previous = n;
  }
  return items;
}
