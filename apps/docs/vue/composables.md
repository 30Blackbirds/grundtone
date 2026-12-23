# Composables

Vue composables for the Grundtone design system.

All composables and validators are available from `@grundtone/vue`. In Nuxt, composables are auto-imported.

| Composable | Description |
|------------|-------------|
| [useTheme](/vue/use-theme) | Access theme context |
| [useField](/vue/use-field) | Field state with validation |
| [useDateField](/vue/use-date-field) | Date field state with validation (for GTDateInput) |
| [useFormValidation](/vue/use-form-validation) | Form-level validation aggregator |
| [useDebouncedRef](#usedebouncedref) | A copy of a ref that follows it after a pause |
| [useDownload](/vue/use-download) | Save a Blob as a file (SSR-safe) |
| [useStore](/core/utils-store#in-vue) | Follow a framework-agnostic store as a ref |

## useDebouncedRef

`useDebouncedRef(source, ms)` returns a read-only ref that takes the value of `source` (a ref or a
getter) `ms` milliseconds after its last change. Built on `debounce` from `@grundtone/utils`; with
`ms <= 0` it follows at once.

A pending update is cancelled when the component (or effect scope) is disposed.

```ts
import { ref, watch } from 'vue';
import { useDebouncedRef } from '@grundtone/vue';

const query = ref('');
const settled = useDebouncedRef(query, 300);
watch(settled, q => search(q));
```

