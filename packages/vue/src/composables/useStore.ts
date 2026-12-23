import { getCurrentInstance, onMounted, shallowRef, watch } from 'vue';
import type { ShallowRef } from 'vue';
import { isClient } from '@grundtone/utils';
import type { Store } from '@grundtone/utils';

/** Options of `useStore`. */
export interface UseStoreOptions<T> {
  /**
   * Value on the server and until the component is mounted. Set it when the
   * browser may have another value than the server, so hydration matches.
   */
  ssrValue?: T;
}

/**
 * Follows a store from `@grundtone/utils` as a read-only ref.
 *
 * Pass a store to follow one that lives elsewhere: it is only unsubscribed when
 * the component or effect scope ends. Pass a function to let the composable own
 * the store: it is disposed at the end, and rebuilt when a ref the function
 * reads changes.
 *
 * On the server it reads the value once and subscribes to nothing.
 *
 * @param source - A store, or a function that creates one
 * @param options - `ssrValue` for hydration
 * @returns A ref with the current value
 * @category store
 * @ssr safe
 *
 * @example
 * ```ts
 * const count = createStore(0); // shared, module level
 * const value = useStore(count);
 *
 * const step = ref(1);
 * const total = useStore(() => derive([count], n => n * step.value));
 * ```
 */
export function useStore<T>(
  source: Store<T> | (() => Store<T>),
  { ssrValue }: UseStoreOptions<T> = {},
): Readonly<ShallowRef<T>> {
  const state = shallowRef(ssrValue) as ShallowRef<T>;
  const resolve = () => (typeof source === 'function' ? source() : source);

  const follow = (store: Store<T>) => {
    const stop = store.subscribe(value => {
      state.value = value;
    });
    state.value = store.get();
    return () => {
      stop();
      if (typeof source === 'function') store.dispose();
    };
  };

  // `watch` ties the subscription to the current scope, and reruns `resolve`
  // when a ref it reads changes.
  const connect = () =>
    watch(resolve, (store, _previous, onCleanup) => onCleanup(follow(store)), {
      immediate: true,
      flush: 'sync',
    });

  if (!isClient) {
    if (ssrValue === undefined) state.value = resolve().get();
  } else if (ssrValue !== undefined && getCurrentInstance()) {
    onMounted(connect);
  } else {
    connect();
  }

  return state;
}
