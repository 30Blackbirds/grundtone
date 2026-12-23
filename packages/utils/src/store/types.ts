/**
 * Ends a subscription or listener. Safe to call more than once.
 *
 * @category store
 */
export type Stop = () => void;

/**
 * A value that changes over time, readable from any framework.
 *
 * The methods do not use `this`, so they can be passed around on their own,
 * e.g. to React's `useSyncExternalStore(store.subscribe, store.get)`.
 *
 * @category store
 */
export interface Store<T> {
  /** The current value. The same reference until the value changes. */
  get: () => T;
  /** Calls `listener` on every change, not with the current value. */
  subscribe: (listener: (value: T) => void) => Stop;
  /** Ends every subscription and freezes the value. Safe to call twice. */
  dispose: () => void;
}

/**
 * A store you can also write to.
 *
 * @category store
 */
export interface WritableStore<T> extends Store<T> {
  /** Sets the value, or computes it from the previous one. */
  set: (next: T | ((previous: T) => T)) => void;
}

/**
 * Options shared by every function that creates a store.
 *
 * @category store
 */
export interface StoreOptions<T> {
  /** Disposes the store when aborted. */
  signal?: AbortSignal;
  /** Value while rendering on a server, where the source is never read. */
  ssrValue?: T;
}

/**
 * Options of `createStore`.
 *
 * @category store
 */
export interface CreateStoreOptions<T> extends StoreOptions<T> {
  /**
   * Reads the value from its source, such as `matchMedia(query).matches`. With
   * it `get()` is right even while nothing listens to the source. It must
   * return the same reference until the value changes.
   */
  read?: () => T;
}
