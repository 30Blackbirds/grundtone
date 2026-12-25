/** Resolves after `ms` milliseconds. */
export const sleep = (ms: number): Promise<void> =>
  new Promise(resolve => setTimeout(resolve, ms));

/** A debounced function: call it like the original, or `cancel()` a pending call. */
export type DebouncedFunction<T extends (...args: any[]) => any> = ((
  ...args: Parameters<T>
) => void) & {
  /** Drops the pending call, if any. Safe to call when nothing is pending. */
  cancel: () => void;
};

/**
 * Delays `fn` until `delay` ms have passed since the last call. The returned
 * function has `cancel()` to drop a pending call, e.g. when a component unmounts.
 */
export const debounce = <T extends (...args: any[]) => any>(
  fn: T,
  delay: number,
): DebouncedFunction<T> => {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  const debounced = (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      timeoutId = undefined;
      fn(...args);
    }, delay);
  };
  debounced.cancel = () => {
    clearTimeout(timeoutId);
    timeoutId = undefined;
  };
  return debounced;
};
