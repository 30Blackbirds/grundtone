export interface ScrollLock {
  lock(): void;
  unlock(): void;
}

// Shared by all locks: the page is unlocked when the last of them lets go, in
// whatever order the overlays close.
let held = 0;
let originalOverflow = '';
let originalPaddingRight = '';

/**
 * Locks body scroll with scrollbar width compensation to avoid layout shift.
 * Call lock() when showing an overlay, unlock() when hiding it. With several
 * overlays open the page stays locked until the last one is hidden.
 */
export function createScrollLock(): ScrollLock {
  let locked = false;

  function lock(): void {
    if (locked) return;
    locked = true;
    held += 1;
    if (held > 1) return;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    originalOverflow = document.body.style.overflow;
    originalPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
  }

  function unlock(): void {
    if (!locked) return;
    locked = false;
    held -= 1;
    if (held > 0) return;

    document.body.style.overflow = originalOverflow;
    document.body.style.paddingRight = originalPaddingRight;
  }

  return { lock, unlock };
}
