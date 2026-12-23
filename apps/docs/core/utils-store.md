# Stores

A store is a value that changes over time, with no framework attached. `@grundtone/utils` has one
small contract for it, so the same store works in plain TypeScript, Vue and React Native.

```ts
interface Store<T> {
  get: () => T; // the current value
  subscribe: (listener: (value: T) => void) => Stop; // called on every change
  dispose: () => void; // ends every subscription and freezes the value
}
```

```ts
import { createStore, derive } from '@grundtone/utils/store';
```

Everything is also exported from the package root.

## The rules

- **Changes only.** A subscriber is not called with the current value; read that with `get()`. It is
  called when the new value differs from the old one (`Object.is`).
- **Lazy.** A store connects to its source, such as an event listener, when the first subscriber
  arrives, and disconnects when the last one leaves.
- **Three ways to stop.** Call the function `subscribe` returned, call `dispose()`, or abort the
  `signal` the store was created with.
- **No `this`.** The methods can be passed around on their own.
- **Safe on the server.** Importing and creating a store never touches `window`. On a server the
  source is never read, and the value is `ssrValue` or the first value.

## `createStore(initial, start?, options?)`

Creates a store you can also write to with `set(value)` or `set(previous => value)`.

```ts
const count = createStore(0);
const stop = count.subscribe(value => console.log(value));

count.set(1); // logs 1
count.set(1); // logs nothing
count.set(n => n + 1); // logs 2
stop();
```

`start` connects the store to a source. It gets a `set` function, and returns what disconnects it.

```ts
const query = '(orientation: portrait)';

const isPortrait = createStore(
  false,
  set => {
    const list = window.matchMedia(query);
    return listen(list, 'change', event => set(event.matches));
  },
  { read: () => window.matchMedia(query).matches, ssrValue: true },
);
```

| Option     | Does                                                                                                                                                 |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `read`     | Reads the value from the source, so `get()` is right even while nothing subscribes. It must return the same reference until the value changes.       |
| `signal`   | An `AbortSignal` that disposes the store.                                                                                                            |
| `ssrValue` | The value on a server, where `start` and `read` never run.                                                                                           |

## `derive(sources, compute, options?)`

Creates a read-only store computed from other stores. It computes again only when a source value
changed, and subscribers hear about it only when the result did. Disposing it leaves the sources
alone.

```ts
const price = createStore(100);
const seats = createStore(2);
const total = derive([price, seats], (each, count) => each * count);

total.get(); // 200
seats.set(3);
total.get(); // 300
```

## In Vue

`useStore` from `@grundtone/vue` returns a read-only ref. In Nuxt it is auto-imported.

```vue
<script setup lang="ts">
  import { ref } from 'vue';
  import { useStore } from '@grundtone/vue';
  import { derive } from '@grundtone/utils/store';
  import { price } from './stores';

  const amount = useStore(price);

  const seats = ref(2);
  const total = useStore(() => derive([price], each => each * seats.value));
</script>
```

Who creates a store also disposes it:

- **Pass a store**, and `useStore` unsubscribes when the component unmounts. Other users of the
  store are not affected.
- **Pass a function**, and `useStore` owns the store. It disposes it on unmount, and builds a new
  one when a ref the function reads changes.

If the browser can have another value than the server, pass `{ ssrValue }`. The ref then has that
value on the server and until the component is mounted, so hydration matches.

## In React Native

`useStore` from `@grundtone/react-native` returns the value. It follows the same rule: pass a store
to follow it, or a function and its dependencies to own it.

```tsx
import { Text } from 'react-native';
import { useStore } from '@grundtone/react-native';
import { derive } from '@grundtone/utils';
import { price } from './stores';

function Total({ seats }: { seats: number }) {
  const total = useStore(() => derive([price], each => each * seats), [seats]);
  return <Text>{total}</Text>;
}
```

React may run the function more than once, so it should only create the store. For web rendering on a
server, the third argument is the value to hydrate with.

In React without React Native, a store fits `useSyncExternalStore` as it is:

```tsx
const amount = useSyncExternalStore(price.subscribe, price.get, price.get);
```

## Environment

`isClient` is `true` in a browser page. `isReactNative` is `true` in a React Native app. Both are
`false` on a server.

```ts
if (isClient) document.title = 'Ready';

const hitSize = isReactNative ? 44 : 24;
```

`listen` adds an event listener and returns the function that removes it. See
[Events](/core/utils#events).

## Types

| Type                 | Describes                                                 |
| -------------------- | --------------------------------------------------------- |
| `Store`              | `{ get, subscribe, dispose }`                             |
| `WritableStore`      | A `Store` with `set`                                      |
| `StoreOptions`       | `{ signal, ssrValue }`, shared by functions that create stores |
| `CreateStoreOptions` | `StoreOptions` with `read`                                |
| `StartStore`         | The `start` function of `createStore`                     |
| `Stop`               | `() => void`, ends a subscription or listener             |
