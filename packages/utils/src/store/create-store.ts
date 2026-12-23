import { buildStore } from './build-store';
import type { StartStore } from './build-store';
import { isServer } from './env';
import type { CreateStoreOptions, WritableStore } from './types';

/**
 * Creates a store: a value with `get`, `set`, `subscribe` and `dispose`.
 *
 * `start` connects the store to a source, such as an event listener. It runs
 * when the first subscriber arrives, and the function it returns runs when the
 * last one leaves. Subscribers hear about changes only (`Object.is`).
 *
 * @param initial - The first value
 * @param start - Connects to the source and returns what disconnects it
 * @param options - `read`, `signal` and `ssrValue`
 * @category store
 * @ssr inert - `start` and `read` never run; the value is `ssrValue` or `initial`
 * @rn yes
 *
 * @example
 * ```ts
 * const count = createStore(0);
 * const stop = count.subscribe(value => console.log(value));
 * count.set(1); // logs 1
 * count.set(1); // logs nothing
 * stop();
 * ```
 */
export function createStore<T>(
  initial: T,
  start?: StartStore<T>,
  { signal, ssrValue, read }: CreateStoreOptions<T> = {},
): WritableStore<T> {
  if (!isServer) return buildStore(initial, { start, read, signal });
  return buildStore(ssrValue === undefined ? initial : ssrValue, { signal });
}
