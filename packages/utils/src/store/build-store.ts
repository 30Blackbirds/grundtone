import type { Stop, WritableStore } from './types';

/**
 * Connects a store to its source. Returns what disconnects it again.
 *
 * @category store
 */
export type StartStore<T> = (set: (value: T) => void) => Stop | void;

interface BuildOptions<T> {
  start?: StartStore<T>;
  read?: () => T;
  signal?: AbortSignal;
}

/** The store itself, with no check of the environment it runs in. */
export function buildStore<T>(
  initial: T,
  { start, read, signal }: BuildOptions<T>,
): WritableStore<T> {
  const listeners = new Set<(value: T) => void>();
  let value = initial;
  let changes = 0;
  let disposed = false;
  let disconnect: Stop | void;

  // Does not store what it reads: `value` is what listeners were last told, so
  // a read just before the change event must not make that event look like old
  // news.
  const get = () => (read && !disposed ? read() : value);

  const set: WritableStore<T>['set'] = next => {
    if (disposed) return;
    const resolved =
      typeof next === 'function' ? (next as (previous: T) => T)(get()) : next;
    if (Object.is(resolved, value)) return;

    value = resolved;
    changes += 1;
    const change = changes;
    for (const listener of [...listeners]) {
      // A listener called `set` or `dispose`: everyone has newer news already.
      if (change !== changes || disposed) return;
      if (listeners.has(listener)) listener(resolved);
    }
  };

  const stopSource = () => {
    const stop = disconnect;
    disconnect = undefined;
    stop?.();
  };

  const subscribe: WritableStore<T>['subscribe'] = listener => {
    if (disposed) return () => {};
    // A wrapper of its own, so one function can subscribe twice.
    const entry = (next: T) => listener(next);
    const isFirst = listeners.size === 0;
    if (isFirst) value = get();
    listeners.add(entry);
    if (isFirst) disconnect = start?.(set);

    return () => {
      if (listeners.delete(entry) && listeners.size === 0) stopSource();
    };
  };

  const dispose = () => {
    if (disposed) return;
    value = get();
    disposed = true;
    listeners.clear();
    stopSource();
    signal?.removeEventListener('abort', dispose);
  };

  if (signal?.aborted) dispose();
  else signal?.addEventListener('abort', dispose);

  return { get, set, subscribe, dispose };
}
