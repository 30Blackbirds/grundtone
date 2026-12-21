import { ref, watch, toValue } from 'vue';
import type { MaybeRefOrGetter, Ref } from 'vue';
import { debounce } from '@grundtone/utils';

/**
 * A read-only copy of `source` that follows it `ms` milliseconds after the
 * last change. Use it to run a search or a request only once typing pauses,
 * while the input itself stays bound to the live value.
 *
 * Built on `debounce` from `@grundtone/utils`. With `ms <= 0` it follows the
 * source at once. Timers only start on changes, so it is SSR safe.
 *
 * @param source - A ref or getter to follow
 * @param ms - Delay in milliseconds after the last change
 * @returns A ref that holds the settled value
 *
 * @example
 * ```ts
 * const query = ref('');
 * const settled = useDebouncedRef(query, 300);
 * watch(settled, q => fetchResults(q));
 * ```
 */
export function useDebouncedRef<T>(
  source: MaybeRefOrGetter<T>,
  ms: number,
): Readonly<Ref<T>> {
  const settled = ref(toValue(source)) as Ref<T>;
  const update = debounce((value: T) => {
    settled.value = value;
  }, ms);

  watch(
    () => toValue(source),
    value => {
      if (ms > 0) update(value);
      else settled.value = value;
    },
  );

  return settled;
}
