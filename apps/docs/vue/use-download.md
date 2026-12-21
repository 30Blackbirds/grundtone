# useDownload

Save a `Blob` as a file. A thin wrapper over `downloadBlob` from `@grundtone/utils`: it creates an
object URL, clicks a temporary `<a download>` and revokes the URL afterwards. On the server it does
nothing.

```ts
import { useDownload } from '@grundtone/vue';

const { download } = useDownload();

download(new Blob([csv], { type: 'text/csv' }), 'events.csv'); // → true
```

| Member | Type | Description |
| --- | --- | --- |
| `download(blob, filename)` | `(Blob, string) => boolean` | `true` when a download was started, `false` without a DOM (SSR) |

Outside Vue, use `downloadBlob(blob, filename)` from `@grundtone/utils` directly.
