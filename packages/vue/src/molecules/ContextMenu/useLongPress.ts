import { onBeforeUnmount } from 'vue';

/** In ms. Longer than that of Android, whose own event then comes first. */
const DELAY = 700;
/** How far a finger may slip, in px. More is a scroll. */
const SLIP = 10;

/**
 * A long press with a finger. iOS has no `contextmenu` event for it.
 *
 * @returns handlers for pointerdown and pointermove, and `cancel` for what
 * ends the press early.
 */
export function useLongPress(onPress: (event: PointerEvent) => void) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let start: PointerEvent | undefined;
  let swallowing: AbortController | undefined;

  function cancel() {
    clearTimeout(timer);
    start = undefined;
  }

  /** Lifting the finger may click what is under it, which it did not mean. */
  function swallowClick() {
    swallowing = new AbortController();
    document.addEventListener(
      'click',
      event => {
        event.preventDefault();
        event.stopImmediatePropagation();
        swallowing?.abort();
      },
      { capture: true, signal: swallowing.signal },
    );
    // The next touch is a new one.
    document.addEventListener('pointerdown', () => swallowing?.abort(), {
      capture: true,
      signal: swallowing.signal,
    });
  }

  function onPointerdown(event: PointerEvent) {
    cancel();
    if (event.pointerType !== 'touch' || !event.isPrimary) return;
    start = event;
    timer = setTimeout(() => {
      swallowClick();
      onPress(event);
    }, DELAY);
  }

  function onPointermove(event: PointerEvent) {
    if (!start) return;
    const slip = Math.hypot(
      event.clientX - start.clientX,
      event.clientY - start.clientY,
    );
    if (slip > SLIP) cancel();
  }

  onBeforeUnmount(() => {
    cancel();
    swallowing?.abort();
  });

  return { onPointerdown, onPointermove, cancel };
}
