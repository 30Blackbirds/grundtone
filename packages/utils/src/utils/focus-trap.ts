const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export interface FocusTrap {
  activate(): void;
  deactivate(): void;
}

/**
 * Creates a focus trap that cycles Tab/Shift+Tab within a container.
 * Call activate() when the container is visible, deactivate() when hidden.
 *
 * Give the container `tabindex="-1"`. A click on text inside it, or on a button
 * in Safari, then leaves focus on the container and not on the page behind it.
 */
export function createFocusTrap(container: HTMLElement): FocusTrap {
  let handler: ((e: KeyboardEvent) => void) | null = null;

  function getFocusable(): HTMLElement[] {
    return Array.from(
      container.querySelectorAll<HTMLElement>(FOCUSABLE),
    ).filter(el => el.offsetParent !== null);
  }

  function activate(): void {
    if (handler) return;

    handler = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      const focusable = getFocusable();
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const target = e.shiftKey ? last : first;
      const active = document.activeElement;
      const atEdge = e.shiftKey
        ? active === first || active === container
        : active === last;

      if (atEdge) {
        e.preventDefault();
        target.focus();
        return;
      }

      // Safari passes over buttons and links by default, so Tab can leave from
      // an element that is not at the edge. Bring focus back when it has.
      setTimeout(() => {
        if (handler && !container.contains(document.activeElement)) {
          target.focus();
        }
      });
    };

    container.addEventListener('keydown', handler);

    // The container itself when there is nothing in it to focus
    (getFocusable()[0] ?? container).focus();
  }

  function deactivate(): void {
    if (handler) {
      container.removeEventListener('keydown', handler);
      handler = null;
    }
  }

  return { activate, deactivate };
}
