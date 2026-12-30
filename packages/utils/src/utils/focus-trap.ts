const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export interface FocusTrap {
  activate(): void;
  deactivate(): void;
}

export interface FocusTrapOptions {
  /**
   * Elements outside the container that Tab also goes through, after the
   * container, e.g. toasts. Asked for on every Tab, so they can come and go.
   */
  also?: () => Iterable<HTMLElement>;
  /** Leave focus where it is when something in the container already has it. */
  keepFocus?: boolean;
}

/**
 * The elements in `container` that take focus, in document order. Hidden ones
 * are left out.
 */
export function getFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    el => el.offsetParent !== null,
  );
}

const edge = (items: HTMLElement[], last: boolean) =>
  items[last ? items.length - 1 : 0]!;

/** The active traps with `also`. Only the last one shares what is outside it. */
const sharing: symbol[] = [];

/**
 * Creates a focus trap that cycles Tab/Shift+Tab within a container.
 * Call activate() when the container is visible, deactivate() when hidden.
 *
 * Give the container `tabindex="-1"`. A click on text inside it, or on a button
 * in Safari, then leaves focus on the container and not on the page behind it.
 */
export function createFocusTrap(
  container: HTMLElement,
  options: FocusTrapOptions = {},
): FocusTrap {
  const { also, keepFocus = false } = options;
  const id = Symbol('focus-trap');
  let handler: ((e: KeyboardEvent) => void) | null = null;

  /** The container and the elements in `also` that have something to focus. */
  function getStops() {
    return [container, ...(also?.() ?? [])]
      .map(root => ({ root, focusable: getFocusable(root) }))
      .filter(stop => stop.focusable.length > 0);
  }

  function onDocumentKeydown(e: KeyboardEvent) {
    if (!handler || sharing[sharing.length - 1] !== id) return;
    const target = e.target as Node;
    if ([...also!()].some(root => root.contains(target))) handler(e);
  }

  function activate(): void {
    if (handler) return;

    handler = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      const stops = getStops();
      if (stops.length === 0) {
        e.preventDefault();
        return;
      }

      const active = document.activeElement;
      const index = stops.findIndex(stop => stop.root.contains(active));
      const step = e.shiftKey ? -1 : 1;
      // Nothing to focus in the container it is in: start with the first stop.
      const next =
        index < 0
          ? stops[0]!
          : stops[(index + step + stops.length) % stops.length]!;
      const target = edge(next.focusable, e.shiftKey);
      const atEdge =
        index < 0 ||
        active === edge(stops[index]!.focusable, !e.shiftKey) ||
        (e.shiftKey && active === container);

      if (atEdge) {
        e.preventDefault();
        target.focus();
        return;
      }

      // Safari passes over buttons and links by default, so Tab can leave from
      // an element that is not at the edge. Bring focus back when it has.
      const { root } = stops[index]!;
      setTimeout(() => {
        if (handler && !root.contains(document.activeElement)) {
          target.focus();
        }
      });
    };

    container.addEventListener('keydown', handler);
    if (also) {
      sharing.push(id);
      document.addEventListener('keydown', onDocumentKeydown);
    }

    const active = document.activeElement;
    if (keepFocus && active !== container && container.contains(active)) return;
    // The container itself when there is nothing in it to focus
    (getFocusable(container)[0] ?? container).focus();
  }

  function deactivate(): void {
    if (!handler) return;
    container.removeEventListener('keydown', handler);
    handler = null;
    if (also) {
      sharing.splice(sharing.indexOf(id), 1);
      document.removeEventListener('keydown', onDocumentKeydown);
    }
  }

  return { activate, deactivate };
}
