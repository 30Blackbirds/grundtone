import { buildStore } from './build-store';
import type { Store } from './types';

type ValuesOf<Sources extends readonly Store<unknown>[]> = {
  [Index in keyof Sources]: Sources[Index] extends Store<infer Value>
    ? Value
    : never;
};

/**
 * Creates a read-only store computed from other stores.
 *
 * It subscribes to its sources only while it has subscribers itself, and calls
 * `compute` only when a source value changed. Disposing it leaves the sources
 * alone.
 *
 * @param sources - The stores to read
 * @param compute - Gets their values in the same order
 * @param options - `signal` disposes the derived store when aborted
 * @category store
 * @ssr safe - computed from the values the sources have on the server
 * @rn yes
 *
 * @example
 * ```ts
 * const price = createStore(100);
 * const seats = createStore(2);
 * const total = derive([price, seats], (each, count) => each * count);
 * total.get(); // 200
 * ```
 */
export function derive<Sources extends readonly Store<unknown>[], T>(
  sources: readonly [...Sources],
  compute: (...values: ValuesOf<Sources>) => T,
  options: { signal?: AbortSignal } = {},
): Store<T> {
  let inputs = sources.map(source => source.get());
  let output = compute(...(inputs as ValuesOf<Sources>));

  const read = () => {
    const next = sources.map(source => source.get());
    if (next.some((value, index) => !Object.is(value, inputs[index]))) {
      inputs = next;
      output = compute(...(next as ValuesOf<Sources>));
    }
    return output;
  };

  const { get, subscribe, dispose } = buildStore(output, {
    read,
    signal: options.signal,
    start: set => {
      const stops = sources.map(source => source.subscribe(() => set(read())));
      return () => stops.forEach(stop => stop());
    },
  });
  return { get, subscribe, dispose };
}
