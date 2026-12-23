import {
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useSyncExternalStore,
} from 'react';
import type { DependencyList } from 'react';
import type { Store } from '@grundtone/utils';

/**
 * Follows a store from `@grundtone/utils` and re-renders when it changes.
 *
 * Pass a store to follow one that lives elsewhere: it is only unsubscribed on
 * unmount. Pass a function to let the hook own the store: it is disposed on
 * unmount, and rebuilt when `deps` change.
 *
 * @param source - A store, or a function that creates one
 * @param deps - What the function reads, as in `useMemo`
 * @param ssrValue - Value for server rendering and hydration on the web
 * @returns The current value
 * @category store
 * @ssr safe
 * @rn yes
 *
 * @example
 * ```tsx
 * const count = createStore(0); // shared, module level
 *
 * function Total({ step }: { step: number }) {
 *   const total = useStore(() => derive([count], n => n * step), [step]);
 *   return <Text>{total}</Text>;
 * }
 * ```
 */
export function useStore<T>(
  source: Store<T> | (() => Store<T>),
  deps: DependencyList = [],
  ssrValue?: T,
): T {
  const isOwner = typeof source === 'function';
  const [generation, rebuild] = useReducer((count: number) => count + 1, 0);
  const disposed = useRef<Store<T> | null>(null);

  const store = useMemo(
    () => (typeof source === 'function' ? source() : source),
    [isOwner ? null : source, generation, ...deps],
  );

  useEffect(() => {
    if (!isOwner) return undefined;
    // React can run the cleanup and then this effect again on a component that
    // stays (StrictMode, a hidden screen shown again). The store is dead then.
    if (disposed.current === store) {
      rebuild();
      return undefined;
    }
    return () => {
      disposed.current = store;
      store.dispose();
    };
  }, [store, isOwner]);

  return useSyncExternalStore(store.subscribe, store.get, () =>
    ssrValue === undefined ? store.get() : ssrValue,
  );
}
