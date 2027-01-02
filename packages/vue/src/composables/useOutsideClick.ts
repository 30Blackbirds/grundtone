import { onBeforeUnmount } from 'vue';

/**
 * Closes something that is open when one clicks outside it.
 *
 * @param inside What a click may hit: the panel, and its trigger.
 * @param close Focus goes back to the trigger unless the click moved it, e.g.
 * into a text field.
 */
export function useOutsideClick(
  inside: () => Array<HTMLElement | null | undefined>,
  close: (restoreFocus: boolean) => void,
) {
  const has = (node: Node | null) => inside().some(el => el?.contains(node));

  function onClick(event: Event) {
    if (has(event.target as Node)) return;
    const active = document.activeElement;
    close(!active || active === document.body || has(active));
  }

  // Capture: a click handler that opens the panel has already passed the
  // capture phase, so the opening click itself is not taken for an outside one.
  const listen = () => document.addEventListener('click', onClick, true);
  const stop = () => document.removeEventListener('click', onClick, true);
  onBeforeUnmount(stop);

  return { listen, stop };
}
