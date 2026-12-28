import { onBeforeUnmount, watch } from 'vue';

/** The longest pause within a double-click; systems use 500 ms by default. */
const DOUBLE_CLICK_MS = 500;
/** Room for the hand to move between the two clicks. */
const SIZE = 24;

/**
 * Keeps a double-click on a button that closes a dialog away from the page.
 * A dialog lets clicks through as soon as it closes, so the second click would
 * land on what lies under the button. The spot of the last click is covered for
 * as long as a double-click takes; clicks anywhere else go through.
 *
 * The time runs from the closing, not from that click: a button that is disabled
 * while it works gives no clicks, so later ones on it are not known here.
 *
 * It covers the spot rather than stops the event: a click on a frame in the
 * page never reaches this document.
 *
 * @returns the handler for every click in the dialog, in the capture phase.
 */
export function useDoubleClickGuard(isOpen: () => boolean) {
  let last: { x: number; y: number } | null = null;

  function onClick(e: MouseEvent) {
    // The keyboard and scripts click without a count, and at no spot.
    if (e.detail) last = { x: e.clientX, y: e.clientY };
  }

  function cover() {
    if (!last) return;
    const { x, y } = last;
    last = null;

    const spot = document.createElement('div');
    spot.setAttribute('aria-hidden', 'true');
    Object.assign(spot.style, {
      position: 'fixed',
      left: `${x - SIZE / 2}px`,
      top: `${y - SIZE / 2}px`,
      width: `${SIZE}px`,
      height: `${SIZE}px`,
      // Also over a dialog under this one, or one that this click opened.
      zIndex: 'var(--z-modal)',
    });
    // A press on it leaves focus where the dialog put it back.
    spot.addEventListener('mousedown', press => press.preventDefault());
    // Nor is it a click outside a menu, or anything else on the page.
    spot.addEventListener('click', click => click.stopPropagation());
    document.body.append(spot);
    setTimeout(() => spot.remove(), DOUBLE_CLICK_MS);
  }

  watch(isOpen, open => {
    if (!open) cover();
  });
  // Removed while open, e.g. under a `v-if`.
  onBeforeUnmount(() => {
    if (isOpen()) cover();
  });

  return onClick;
}
