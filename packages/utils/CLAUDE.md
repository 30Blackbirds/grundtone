# @grundtone/utils

Shared validation, formatting, and utility functions for the Grundtone design system. Used by both
`@grundtone/vue` and `@grundtone/react-native`.

## Layout

No runtime dependencies. One folder per area in `src/`, each a subpath (`@grundtone/utils/store`)
and part of the root. A new area needs an entry in `tsup.config.ts` and in `exports`;
`src/package-exports.test.ts` fails otherwise. `src/utils/` and `src/helpers/` hold older files that
the areas re-export. `src/test/` has fakes and `testStoreContract` and is never published.

## Stores

```typescript
import { createStore, derive, isClient, listen } from '@grundtone/utils';

const width = createStore(0, set => listen(window, 'resize', () => set(window.innerWidth)), {
  read: () => window.innerWidth, // get() is right while nothing subscribes
  ssrValue: 1024, // on a server, where start and read never run
  signal, // disposes the store when aborted
});
const isWide = derive([width], w => w > 800);
```

`subscribe` reports changes only (`Object.is`), not the current value. `start` runs on the first
subscriber, its return value on the last unsubscribe. Every function that creates a store must pass
`testStoreContract` (see `src/store/create-store.test.ts`), and nothing may touch `window` while a
module loads. Adapters: `useStore` in `@grundtone/vue` and `@grundtone/react-native`.

## Validation Functions

```typescript
import { isValidCPR, isValidEmail, isValidDate } from '@grundtone/utils';
```

| Function                           | Args                            | Returns                                    |
| ---------------------------------- | ------------------------------- | ------------------------------------------ |
| `isValidCPR(cpr)`                  | string (with or without hyphen) | boolean — Danish CPR with modulus 11 check |
| `isValidEmail(email)`              | string                          | boolean — loose client-side check          |
| `isValidPhoneNumber(phone)`        | string                          | boolean — Danish 8-digit                   |
| `isValidCVR(cvr)`                  | string                          | boolean — Danish CVR with modulus 11       |
| `isValidURL(url)`                  | string                          | boolean — HTTP(S) only                     |
| `isValidDate(day, month, year)`    | 3 strings                       | boolean — validates date exists            |
| `isDateInPast(day, month, year)`   | 3 strings                       | boolean — before today                     |
| `isDateInFuture(day, month, year)` | 3 strings                       | boolean — after today                      |
| `isRequired(value)`                | string                          | boolean — non-empty after trim             |
| `isMinLength(value, min)`          | string, number                  | boolean                                    |
| `isMaxLength(value, max)`          | string, number                  | boolean                                    |
| `isPattern(value, regex)`          | string, RegExp                  | boolean                                    |

## Validator Factories

For use with `useField` / `useDateField` composables. All return
`(value: string) => { isValid: boolean; message?: string }`.

```typescript
import { required, email, date, composeValidators } from '@grundtone/utils';

const v = composeValidators(required('Required'), email());
v(''); // { isValid: false, message: 'Required' }
v('bad'); // { isValid: false, message: 'Invalid email address' }
v('ok@example.com'); // { isValid: true }
```

| Factory                   | Default Message                 |
| ------------------------- | ------------------------------- |
| `required(msg?)`          | 'This field is required'        |
| `email(msg?)`             | 'Invalid email address'         |
| `phone(msg?)`             | 'Invalid phone number'          |
| `cpr(msg?)`               | 'Invalid CPR number'            |
| `cvr(msg?)`               | 'Invalid CVR number'            |
| `date(msg?)`              | 'Invalid date'                  |
| `datePast(msg?)`          | 'Date must be in the past'      |
| `dateFuture(msg?)`        | 'Date must be in the future'    |
| `minLength(n, msg?)`      | 'Must be at least N characters' |
| `maxLength(n, msg?)`      | 'Must be at most N characters'  |
| `pattern(regex, msg?)`    | 'Invalid format'                |
| `url(msg?)`               | 'Invalid URL'                   |
| `composeValidators(...v)` | First failing message           |

All (except `required`) pass on empty string — they are optional by default.

Date validators expect `"DD-MM-YYYY"` hyphen-separated format.

## Debounce

```typescript
import { debounce } from '@grundtone/utils';

const save = debounce(value => api.save(value), 300);
save('a');
save.cancel(); // drops the pending call, e.g. in onBeforeUnmount
```

## Slugs and downloads

```typescript
import { slugify, downloadBlob } from '@grundtone/utils';

slugify('Blå Bjørn & Co.'); // → 'blaa-bjoern-co'
slugify('Café Müller', '_'); // → 'cafe_muller'
slugify('Straße'); // → 'strasse' (ß, ł, đ, œ, ı, þ, ð … are spelled out like æ ø å)
downloadBlob(new Blob([csv], { type: 'text/csv' }), 'events.csv'); // → true (false on the server)
```

## Keyboard

```typescript
import { matchesKeys, isApplePlatform, isTypingTarget } from '@grundtone/utils';

if (!isTypingTarget(e.target) && matchesKeys(e, 'mod+k', isApplePlatform())) open();
```

## Other Utilities

```typescript
import { generateId, getSystemThemeMode } from '@grundtone/utils';

generateId('input'); // → 'input-1', then 'input-2' (unique on the page)
getSystemThemeMode(); // → 'light' | 'dark' (from prefers-color-scheme)
```

## Default language

Texts are English by default: validator messages, `formatAccept` words, key names
(`DEFAULT_KEY_NAMES`), `getMonthNames` / `getWeekdayNames` (`en`, or `da`). `formatDate`,
`formatCurrency` and `formatBytes` format as `da-DK` unless told otherwise.

## Formatting

```typescript
import { formatDate, formatRelativeTime, toIsoDate, formatPhoneNumber } from '@grundtone/utils';

formatRelativeTime('2027-06-27T12:00:00Z', { now }); // → '3 days ago' (English by default)
formatDate('2027-06-30'); // → '30. juni 2027' (calendar day, no time-zone shift)
formatDate('2027-03-01T23:30:00Z', { timeZone: 'Europe/Copenhagen' }); // → '2. marts 2027'
formatDate(new Date('2027-03-01T23:30:00Z'), { timeZone: 'UTC' }); // → '1. marts 2027'
formatDate('2027-06-30T12:30:00Z', { time: true }); // → '30. juni 2027 kl. 14.30' in Denmark
formatDate('2027-06-30T12:30:00Z', { time: true, locale: 'en-GB' }); // → '30 June 2027 at 14:30' in Denmark
toIsoDate({ day: '5', month: '3', year: '1990' }); // → '1990-03-05' (null if invalid)
formatPhoneNumber('12345678'); // → '12 34 56 78'
formatBytes(1536); // → '1,5 KB' (1024-based, one decimal below 10)
fileMatchesAccept({ name: 'a.pdf', type: '' }, 'image/*,.pdf'); // → true
formatAccept('image/png,.pdf'); // → 'PNG, PDF' (image/* → 'Billeder'; pass { image: 'Images' })
```

`formatDate` reads `Date` instances and full ISO timestamps in `options.timeZone` (default: the zone
of the browser or server it runs in; pass it when a server renders the date). A bare `'YYYY-MM-DD'`
string is a calendar day and ignores it, and `time` too. An invalid date throws a `RangeError`.
