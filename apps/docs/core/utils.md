# Utilities

`@grundtone/utils` is a small set of pure helpers with no framework dependency. Everything is
exported from the package root, tree-shakable, and safe to import on the server: helpers that need
the browser check for it and do nothing, or return a fallback, when there is none.

```ts
import { formatCurrency, slugify, debounce } from '@grundtone/utils';
```

`@grundtone/vue` and `@grundtone/react-native` use these helpers internally. The package is grouped
over several pages:

| Group                                          | Page                                      |
| ---------------------------------------------- | ----------------------------------------- |
| Validation (`isValidEmail`, `required`, ...)    | [Validation](/core/utils-validation)      |
| Dates and calendar (`formatDate`, `parseDate`)  | [Dates and calendar](/core/utils-dates)   |
| Theme mode (`resolveThemeMode`, ...)            | [Theme mode](/core/theme-mode)            |
| Keyboard shortcuts (`parseKeys`, `matchesKeys`) | [Keyboard helpers](/core/keyboard)        |
| Stores (`createStore`, `derive`)                | [Stores](/core/utils-store)               |
| Formatting, text, ids, files, timing, DOM       | This page                                 |

The examples show the real output of each call.

## Imports

The package root has everything. Each area is also a subpath, which loads only that area:

```ts
import { formatDate } from '@grundtone/utils/format';
```

| Subpath                       | Has                                                               |
| ----------------------------- | ----------------------------------------------------------------- |
| `@grundtone/utils/browser`    | Files, downloads and theme mode                                   |
| `@grundtone/utils/date`       | Calendar helpers                                                  |
| `@grundtone/utils/dom`        | `listen`, focus trap and scroll lock                              |
| `@grundtone/utils/format`     | Money, dates, phone numbers and file sizes                        |
| `@grundtone/utils/keyboard`   | Keyboard shortcuts                                                |
| `@grundtone/utils/store`      | [Stores](/core/utils-store), `isClient` and `isReactNative`       |
| `@grundtone/utils/text`       | `slugify` and `generateId`                                        |
| `@grundtone/utils/timing`     | `sleep` and `debounce`                                            |
| `@grundtone/utils/validation` | Checks and validator factories                                    |

Subpaths need a tool that reads `exports` in `package.json`: Node, any current bundler, and
TypeScript with `moduleResolution` set to `bundler`, `node16` or `nodenext`. Import from the root
where that is not the case, such as with Metro before React Native 0.79.

## Formatting

### `formatCurrency(amount, currency?)`

Formats a number as money in Danish number style. `currency` is an ISO 4217 code and defaults to
`'DKK'`.

```ts
formatCurrency(1234.5); // '1.234,50 kr.'
formatCurrency(1234.5, 'EUR'); // '1.234,50 €'
formatCurrency(-99); // '-99,00 kr.'
```

### `formatPhoneNumber(phone)`

Groups an eight-digit Danish phone number in pairs. Anything else is returned as it was given.

```ts
formatPhoneNumber('12345678'); // '12 34 56 78'
formatPhoneNumber('+45 12345678'); // '+45 12345678'
formatPhoneNumber('123'); // '123'
```

### `formatBytes(bytes, locale?)`

Formats a byte count with 1024-based units (`B`, `KB`, `MB`, `GB`). Below 10 in a unit it keeps one
decimal, from 10 up it rounds to whole numbers. Zero, negative and non-finite values give `'0 B'`.
`locale` defaults to `'da-DK'`, so the decimal separator is a comma. There is no unit above `GB`.

```ts
formatBytes(512); // '512 B'
formatBytes(1536); // '1,5 KB'
formatBytes(1536, 'en-GB'); // '1.5 KB'
formatBytes(42 * 1024 * 1024); // '42 MB'
formatBytes(0); // '0 B'
formatBytes(1024 ** 4 * 3); // '3072 GB'
```

Dates are formatted with [`formatDate`](/core/utils-dates#formatdate-date-options) and
[`toIsoDate`](/core/utils-dates#toisodate-value).

## Text and ids

### `slugify(label, sep?)`

Turns a label into a URL- and file-name-safe slug. Danish letters are spelled out (`æ` becomes `ae`,
`ø` becomes `oe`, `å` becomes `aa`), as are other letters Unicode does not split into a base letter
and a mark (`ß`, `ł`, `đ`, `œ`, `ı`, `þ`, `ð` and a few more). Other diacritics are removed,
everything that is not a Latin letter or digit becomes the separator (`sep`, default `'-'`), and
repeated or leading and trailing separators are dropped. Letters outside Latin, such as Japanese,
are dropped as well, so a label with only such letters gives an empty string.

```ts
slugify('Neon Sølv'); // 'neon-soelv'
slugify('Ulve Bølger & Co.'); // 'ulve-boelger-co'
slugify('Øvelokaleforeningen Rav', '_'); // 'oevelokaleforeningen_rav'
slugify('Straße Café'); // 'strasse-cafe'
slugify('日本'); // ''
```

### `generateId(prefix?)`

Returns a new id for tying a label to a form control, such as `gt-1`. The counter lives in the
module, so ids are unique within one JavaScript context. They are not random and not stable between
the server and the browser, so do not use them as keys that must survive a page load. `prefix`
defaults to `'gt'`.

```ts
generateId(); // 'gt-1'
generateId(); // 'gt-2'
generateId('input'); // 'input-3'
```

## Files

### `fileMatchesAccept(file, accept?)`

Tells whether a file matches an `accept` string as `<input type="file">` reads it: a comma-separated
list of extensions (`.pdf`), exact MIME types (`image/png`) and wildcards (`image/*`). Matching is
case-insensitive. An empty, `null` or missing `accept` matches every file. `file` only needs `name`
and `type` (the `AcceptableFile` type).

```ts
fileMatchesAccept({ name: 'cover.JPG', type: 'image/jpeg' }, 'image/*,.pdf'); // true
fileMatchesAccept({ name: 'notes.txt', type: 'text/plain' }, 'image/*,.pdf'); // false
fileMatchesAccept({ name: 'x.bin', type: '' }, ''); // true
```

### `formatAccept(accept?, wildcardNames?)`

Turns an `accept` string into text for people, such as the hint under a file upload. Known types
get their common name (`image/jpeg` and `.jpg` both read `JPEG`), other types are written in
capitals, and each name appears once. Wildcards read `Images`, `Video`, `Audio`, `Text` and
`All files` by default; pass `wildcardNames` (the `AcceptWildcardNames` type) for other words.
An empty or missing `accept` gives an empty string.

```ts
formatAccept('image/png,image/jpeg,.jpg,.pdf'); // 'PNG, JPEG, PDF'
formatAccept('image/*,.pdf'); // 'Images, PDF'
formatAccept('image/*,.pdf', { image: 'Billeder' }); // 'Billeder, PDF'
```

### `downloadBlob(blob, filename)`

Saves a `Blob` as a file through a temporary link click. Returns `true` when a download was started
and `false` where there is no DOM (server rendering). In Vue, [`useDownload`](/vue/use-download) wraps
it.

```ts
const started = downloadBlob(new Blob(['Neon Sølv']), 'band.txt');
// true in a browser, false on the server
```

## Timing

### `sleep(ms)`

Returns a promise that resolves after `ms` milliseconds.

```ts
await sleep(50); // resolves after about 50 ms
```

### `debounce(fn, delay)`

Delays `fn` until `delay` milliseconds have passed since the last call. Only the last call's
arguments are used. The returned function has `cancel()`, which drops a pending call; call it when a
component unmounts. The `DebouncedFunction` type describes the result.

```ts
const save = debounce((id: number) => console.log('saved', id), 20);
save(1);
save(2);
save(3); // logs 'saved 3' once, 20 ms after the last call

const never = debounce(() => console.log('never'), 20);
never();
never.cancel(); // nothing is logged
```

## Events

### `listen(target, type, handler, options?)`

Adds an event listener and returns the function that removes it. The event type follows from the
target and the name. `options` are those of `addEventListener`, so `signal` works too. Without a
target it does nothing, so it needs no check on the server.

```ts
const stop = listen(isClient ? window : null, 'resize', () => console.log('resized'));
stop();
```

## Focus and scroll

These helpers need the DOM. Create them in the browser (for example in `onMounted`), not while
rendering on the server.

### `getFocusable(container)`

Returns the elements in `container` that take focus, in document order: links with `href`, enabled
buttons, inputs, selects and textareas, and anything with a `tabindex` other than `-1`. Hidden elements
are left out.

```ts
getFocusable(panelElement)[0]?.focus();
```

### `createFocusTrap(container, options?)`

Keeps `Tab` and `Shift+Tab` inside `container`, for dialogs and drawers. It returns a `FocusTrap`
with two methods:

| Method         | Does                                                                                                   |
| -------------- | ------------------------------------------------------------------------------------------------------ |
| `activate()`   | Starts cycling focus and moves focus to the first focusable element. Calling it twice has no effect.  |
| `deactivate()` | Stops cycling. Does not move focus back; that is up to the caller.                                     |

Focusable elements are those that `getFocusable` finds.

Give the container `tabindex="-1"`. A click on text inside it, or on a button in Safari, then leaves
focus on the container and not on the page behind it, so `Tab` and `Escape` keep working. It also gets
the focus when there is nothing else in it to focus.

`options.also` returns elements outside the container that `Tab` goes through too, after the container.
It is called on every `Tab`, so they can come and go. With several traps active, only the last one with
`also` shares them:

```ts
createFocusTrap(dialogElement, {
  also: () => document.querySelectorAll<HTMLElement>('.toasts'),
});
```

```ts
const trap = createFocusTrap(dialogElement);
trap.activate(); // when the dialog opens
trap.deactivate(); // when it closes
```

### `createScrollLock()`

Stops the page from scrolling behind an overlay. The scrollbar width is added as right padding so the
page does not jump sideways. It returns a `ScrollLock`:

| Method     | Does                                                                          |
| ---------- | ----------------------------------------------------------------------------- |
| `lock()`   | Sets `overflow: hidden` on `<body>`. Calling it again has no effect.          |
| `unlock()` | Restores the `overflow` and `padding-right` values that were there before.    |

```ts
const scrollLock = createScrollLock();
scrollLock.lock(); // when the overlay opens
scrollLock.unlock(); // when it closes
```

## Keyboard

`parseKeys`, `normaliseKey`, `matchesKeys`, `describeKey`, `keyLabel`, `isApplePlatform`,
`isTypingTarget` and `DEFAULT_KEY_NAMES` have their own page: [Keyboard helpers](/core/keyboard).

## Types

| Type                | Describes                                                          |
| ------------------- | ------------------------------------------------------------------ |
| `AcceptableFile`    | `{ name, type }`, the part of a `File` that `fileMatchesAccept` reads |
| `Currency`          | `'DKK' \| 'EUR' \| 'USD'`                                          |
| `DateFormat`        | `'short' \| 'medium' \| 'long'`                                    |
| `DateParts`         | `{ day, month, year }` as strings, as typed in a date input        |
| `DebouncedFunction` | The function `debounce` returns, with `cancel()`                   |
| `FocusTrap`         | `{ activate, deactivate }`                                         |
| `ScrollLock`        | `{ lock, unlock }`                                                 |
| `ValidationResult`  | `{ isValid, message? }`, see [Validation](/core/utils-validation)  |
| `Validator`         | `(value: string) => ValidationResult`                              |

`Currency` and `DateFormat` are exported for use in your own code; none of the functions above takes
them.
