# @grundtone/utils

Formatting and validation utilities for the [Grundtone](https://grundtone.dev) design system.

## Installation

```bash
npm install @grundtone/utils
```

## Usage

```typescript
import { formatCurrency, formatDate, isValidCPR } from '@grundtone/utils';

formatCurrency(1234.56); // '1.234,56 kr.'
formatDate('2027-06-30'); // '30. juni 2027'
isValidCPR('123456-7890'); // true
```

The root has everything. Each area is also a subpath that loads only that area: `browser`, `date`,
`dom`, `format`, `keyboard`, `store`, `text`, `timing` and `validation`.

```typescript
import { formatDate } from '@grundtone/utils/format';
```

## API

### Stores

A value that changes over time, for plain TypeScript, Vue (`useStore` in `@grundtone/vue`) and React
Native (`useStore` in `@grundtone/react-native`):

- `createStore(initial, start?, options?)` - `{ get, set, subscribe, dispose }`. `start` connects to
  a source while there are subscribers
- `derive(sources, compute, options?)` - A read-only store computed from others
- `isClient`, `isReactNative` - Where the code runs
- `listen(target, type, handler, options?)` - `addEventListener` that returns its own removal

### Formatting

- `formatCurrency(amount, currency?)` - Format as Danish currency
- `formatRelativeTime(date, options?)` - `3 days ago`, `in 2 hours`, `now`; the date from seven days
  away. English unless `locale` says otherwise; `dateStyle: 'medium'` writes that date shorter
- `formatDate(date, options?)` - Format a date in long format (`30. juni 2027`). A bare `YYYY-MM-DD`
  string is a calendar day and is never time-zone shifted. `Date` instances and full ISO timestamps
  are read in `options.timeZone` (default: the zone of the browser or server it runs in). `locale`
  picks the language (default `da-DK`) and `time: true` adds the time of day
  (`30. juni 2027 kl. 14.30`). Throws a `RangeError` for a date that cannot be parsed
- `toIsoDate({ day, month, year })` - Convert date parts to `YYYY-MM-DD`, or `null` if not a valid
  date
- `formatPhoneNumber(phone)` - Format Danish phone number
- `slugify(label, sep = '-')` - URL- and filename-safe slug: lowercase, Danish letters spelled out
  (`æ` → `ae`, `ø` → `oe`, `å` → `aa`) and letters Unicode does not decompose too (`ß` → `ss`, `ł` →
  `l`, `đ` → `d`, `œ` → `oe`, `ı` → `i`, `þ` → `th`, `ð` → `d`), other diacritics stripped, runs of
  other characters become `sep`
- `debounce(fn, delay)` - Delay `fn` until `delay` ms after the last call; the returned function has
  `cancel()` to drop a pending call (call it on unmount)
- `formatBytes(bytes, locale?)` - File size with 1024-based units (B, KB, MB, GB), one decimal below
  10, Danish decimal comma by default (`1,5 MB`)

### Files

- `downloadBlob(blob, filename)` - Save a Blob as a file (object URL, temporary anchor click, URL
  revoked afterwards). Returns `false` and does nothing without a DOM (SSR)
- `fileMatchesAccept(file, accept)` - True when `{ name, type }` matches a file input's `accept`
  list (`.pdf`, `image/png`, `image/*`); an empty `accept` matches everything
- `formatAccept(accept, wildcardNames?)` - An `accept` list as text: `PNG, JPEG, PDF`. `image/*` and
  the like get a word, English by default

### Keyboard

- `parseKeys`, `normaliseKey`, `describeKey`, `keyLabel`, `matchesKeys(event, keys, apple)`,
  `isApplePlatform()` - Key combinations (`'mod+k'`) and platform labels
- `isTypingTarget(target)` - True for text inputs, textarea, select, contenteditable and
  `role="textbox"` / `"combobox"` targets

### Validation

- `isValidCPR(cpr)` - Validate Danish CPR number
- `isValidEmail(email)` - Loose client-side email check (one `@`, dotted domain, Unicode domains
  allowed); the server decides
- `isValidPhoneNumber(phone)` - Validate Danish phone number
- `isValidCVR(cvr)` - Validate Danish CVR number (modulus 11)
- `isValidURL(url)` - Validate HTTP(S) URL
- `isValidDate(day, month, year)` - Validate a date exists (e.g. rejects 31 February)
- `isDateInPast(day, month, year)` - Check if date is before today
- `isDateInFuture(day, month, year)` - Check if date is after today

### Validator factories

Composable validators for use with `useField` / `useDateField`:

```typescript
import { required, email, date, datePast, composeValidators } from '@grundtone/utils';

const v = composeValidators(required('Required'), email('Invalid email'));
v('test@example.com'); // { isValid: true }
```

`required`, `email`, `phone`, `cpr`, `cvr`, `date`, `datePast`, `dateFuture`, `minLength`,
`maxLength`, `pattern`, `url`, `composeValidators`

## Documentation

See [grundtone.dev](https://grundtone.dev) for full documentation.

## License

MIT
