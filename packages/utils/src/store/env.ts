/**
 * True in a browser page. False on a server, in a worker and in React Native.
 *
 * @category store
 * @ssr safe
 * @rn yes
 *
 * @example
 * ```ts
 * if (isClient) document.title = 'Ready';
 * ```
 */
export const isClient: boolean =
  typeof window !== 'undefined' && typeof document !== 'undefined';

/**
 * True in a React Native app.
 *
 * @category store
 * @ssr safe
 * @rn yes
 *
 * @example
 * ```ts
 * const hitSize = isReactNative ? 44 : 24;
 * ```
 */
export const isReactNative: boolean =
  typeof navigator !== 'undefined' && navigator.product === 'ReactNative';

/** Neither a browser page nor React Native: stores stay inert here. */
export const isServer: boolean = !isClient && !isReactNative;
