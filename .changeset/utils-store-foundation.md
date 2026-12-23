---
'@grundtone/utils': minor
'@grundtone/vue': minor
'@grundtone/react-native': minor
'@grundtone/nuxt': minor
---

Stores that work in any framework, and one import path per area of `@grundtone/utils`:

- `createStore` and `derive`: a value with `get`, `subscribe` and `dispose` (and `set`). A store
  listens to its source only while it has subscribers, and is safe on the server.
- `listen`, `isClient` and `isReactNative`.
- Subpaths such as `@grundtone/utils/format`. The package root still has everything. The package now
  has an `exports` map, so files inside `dist` can no longer be imported directly.
- `@grundtone/utils` no longer depends on `@grundtone/core`, which it did not use.
- `useStore` in `@grundtone/vue` and `@grundtone/react-native` follows a store. Pass a function to
  let it create and dispose the store. Nuxt auto-imports it.
