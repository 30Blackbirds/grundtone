import type { Stop } from '../store/types';

/** The event map of a target, for typed event names. */
type EventMapOf<Target> = Target extends Window
  ? WindowEventMap
  : Target extends Document
    ? DocumentEventMap
    : Target extends HTMLElement
      ? HTMLElementEventMap
      : Target extends MediaQueryList
        ? MediaQueryListEventMap
        : Record<string, Event>;

/**
 * `addEventListener` that returns the matching `removeEventListener` call.
 * Does nothing without a target, so no check is needed on the server.
 *
 * @param target - Where to listen, or nothing
 * @param type - Event name
 * @param handler - Called with the event
 * @param options - Listener options; `signal` removes the listener when aborted
 * @returns Removes the listener. Safe to call more than once.
 * @category dom
 * @ssr inert
 * @rn no - there are no event targets, so it does nothing
 *
 * @example
 * ```ts
 * const stop = listen(isClient ? window : null, 'resize', () => layout());
 * stop();
 * ```
 */
export function listen<
  Target extends EventTarget,
  Type extends keyof EventMapOf<Target> & string,
>(
  target: Target | null | undefined,
  type: Type,
  handler: (event: EventMapOf<Target>[Type]) => void,
  options?: AddEventListenerOptions,
): Stop {
  if (!target) return () => {};
  const listener = handler as EventListener;
  target.addEventListener(type, listener, options);
  return () => target.removeEventListener(type, listener, options);
}
