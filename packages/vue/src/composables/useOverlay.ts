import { nextTick, onBeforeUnmount, onMounted, watch } from 'vue';
import type { Ref } from 'vue';
import { createFocusTrap, createScrollLock } from '@grundtone/utils';
import type { FocusTrap } from '@grundtone/utils';
import { useDoubleClickGuard } from '../molecules/Modal/doubleClick';
import { toastElements } from '../molecules/Toast/elements';

export interface OverlayOptions {
  isOpen: () => boolean;
  /** The dialog or panel itself; it takes focus. */
  element: Ref<HTMLElement | null>;
  /** Whether it owns the page: no scrolling, and focus stays inside. */
  isModal?: () => boolean;
  /** Selector of what takes focus instead of the first control. */
  initialFocus?: () => string | undefined;
  onEscape: () => void;
}

/**
 * What GTModal and GTDrawer do alike while they are open: hold the page still,
 * keep focus inside, give it back on close, and close on Escape.
 *
 * @returns the handlers for the element around the dialog: `onKeydown`, and
 * `onClick` for the capture phase.
 */
export function useOverlay(options: OverlayOptions) {
  const { isOpen, element, isModal = () => true, initialFocus } = options;
  const scrollLock = createScrollLock();
  let focusTrap: FocusTrap | null = null;
  // Whatever had focus, so that focus returns there on close.
  let previousFocus: HTMLElement | null = null;

  const onClick = useDoubleClickGuard(isOpen);

  // Escape belongs to the topmost layer. Stopping it here means a modal opened
  // from another modal (or from a drawer, or inside anything that listens on
  // the document) closes alone, one layer per press. A persistent modal keeps
  // it too, so Escape never reaches a layer underneath it.
  function onKeydown(e: Event) {
    if ((e as { key?: string }).key !== 'Escape') return;
    e.stopPropagation();
    options.onEscape();
  }

  function trapFocus() {
    if (!element.value) return;
    focusTrap = createFocusTrap(element.value, { also: toastElements });
    focusTrap.activate();
    const first = initialFocus?.();
    if (first) element.value.querySelector<HTMLElement>(first)?.focus();
  }

  function letGo() {
    focusTrap?.deactivate();
    focusTrap = null;
    scrollLock.unlock();
  }

  function onOpenChange(open: boolean) {
    if (!open) {
      letGo();
      previousFocus?.focus();
      return;
    }
    previousFocus = document.activeElement as HTMLElement | null;
    // The element itself as soon as it is there, so that Escape is heard from
    // the start. Not a button in it yet: the key press that opened it may
    // still be under way and would click it.
    void nextTick(() => element.value?.focus());
    if (!isModal()) return;
    scrollLock.lock();
    window.requestAnimationFrame(trapFocus);
  }

  watch(isOpen, onOpenChange);

  // Already open when it mounts, e.g. under a `v-if`. Not in setup, so the
  // server never touches the document.
  onMounted(() => {
    if (isOpen()) onOpenChange(true);
  });

  onBeforeUnmount(letGo);

  return { onKeydown, onClick };
}
