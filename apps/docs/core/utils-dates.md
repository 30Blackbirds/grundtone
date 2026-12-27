# Dates and calendar

Date helpers in `@grundtone/utils`. They have no dependencies and use only the standard `Date` and
`Intl` APIs. The calendar helpers behind [`GTDatePicker`](/vue/date-picker) start the week on Monday,
as is usual in Denmark.

```ts
import { formatDate, formatRelativeTime, parseDate, toIsoDate } from '@grundtone/utils';
```

Checks on dates held as day, month and year strings (`isValidDate`, `isDateInPast`,
`isDateInFuture`) are on [Validation](/core/utils-validation).

## Formatting

### `formatDate(date, options?)`

Formats a date, in long format and in Danish unless `options` say otherwise. `options` is a `FormatDateOptions` object:

| Option     | Type     | Default              | Meaning                                                       |
| ---------- | -------- | -------------------- | ------------------------------------------------------------- |
| `timeZone` | `string` | the reader's | IANA time zone used to read the calendar day of an instant    |
| `locale` | `string` | `'da-DK'` | BCP 47 locale the date is written in |
| `dateStyle` | `'full' \| 'long' \| 'medium' \| 'short'` | `'long'` | How much is written: `30. juni 2027` or `30. jun. 2027` |
| `time` | `boolean` | `false` | Add hours and minutes; ignored for a bare `'YYYY-MM-DD'` |

- A bare `'YYYY-MM-DD'` string is a calendar day. It is formatted as it is, whatever the time zone
  of the process or `timeZone` is.
- A `Date`, or any other date string such as a full ISO timestamp, is an instant. The calendar day is
  read in `timeZone`.
- Without `timeZone` the runtime's own zone is used: the reader's in a browser, the server's on a
  server. Pass it on a page a server renders, or the two can write different dates and times. Pass it
  too when a time belongs to a place, such as when a concert starts.

```ts
formatDate('2027-06-30'); // '30. juni 2027'
formatDate('2027-03-01T23:30:00Z', { timeZone: 'Europe/Copenhagen' }); // '2. marts 2027'
formatDate(new Date('2027-03-01T23:30:00Z'), { timeZone: 'UTC' }); // '1. marts 2027'
formatDate('2027-06-30', { locale: 'en-GB' }); // '30 June 2027'
formatDate('2027-06-30', { dateStyle: 'medium' }); // '30. jun. 2027'
formatDate('2027-06-30T12:30:00Z', { time: true }); // '30. juni 2027 kl. 14.30' for a reader in Denmark
```

### `formatRelativeTime(date, options?)`

Says how long ago, or how far ahead, a moment is. Within a minute it says "now", and from seven days
away it writes the date with `formatDate`. `options` is a `FormatRelativeTimeOptions` object:

| Option | Type | Default | Meaning |
| --- | --- | --- | --- |
| `now` | `Date \| string` | the current time | The moment to count from |
| `locale` | `string` | `'en'` | BCP 47 locale of the text and the date |
| `style` | `'long' \| 'short' \| 'narrow'` | `'long'` | `3 minutes ago`, `3 min. ago` or `3m ago` |
| `dateAfterDays` | `number` | `7` | From this many days away the date is written; `Infinity` for never |
| `dateStyle` | `'full' \| 'long' \| 'medium' \| 'short'` | `'long'` | How that date is written |
| `timeZone` | `string` | the reader's | Time zone of that date |

```ts
const now = '2027-06-30T12:00:00Z';
formatRelativeTime('2027-06-30T11:59:30Z', { now }); // 'now'
formatRelativeTime('2027-06-27T12:00:00Z', { now }); // '3 days ago'
formatRelativeTime('2027-06-30T14:00:00Z', { now }); // 'in 2 hours'
formatRelativeTime('2027-06-27T12:00:00Z', { now, locale: 'da-DK' }); // 'for 3 dage siden'
formatRelativeTime('2027-05-01T12:00:00Z', { now }); // 'May 1, 2027'
formatRelativeTime('2027-01-01T12:00:00Z', { now, dateStyle: 'medium' }); // 'Jan 1, 2027'
```

- It counts whole units that have passed, not calendar days: 47 hours ago is "1 day ago".
- The words come from the runtime (`Intl.RelativeTimeFormat`), so every locale works without texts
  of your own. Where the runtime does not have it, the date is written.
- The text does not update by itself. On a page rendered on a server, pass the same `now` on both
  sides, or the texts can differ.
- Put it in a `<time>` element with the exact moment, so that it can be found:
  `<time :datetime="iso" :title="formatDate(iso, { time: true })">`.

### `toIsoDate(value)`

Converts day, month and year strings (a `DateParts` object, as a date input holds them) to an ISO
calendar date `'YYYY-MM-DD'`. It returns `null` when a part is empty or not plain digits, the date
does not exist, or the year has more than four digits.

```ts
toIsoDate({ day: '5', month: '3', year: '1990' }); // '1990-03-05'
toIsoDate({ day: '31', month: '02', year: '1990' }); // null
toIsoDate({ day: '', month: '02', year: '1990' }); // null
```

### `formatCalendarDate(date, format?)`

Formats a `Date` from a pattern made of `DD`, `MM` and `YYYY` (default `'DD/MM/YYYY'`). Each token is
replaced once, with zero padding. It uses the local time zone of the process.

```ts
formatCalendarDate(new Date(2027, 5, 30)); // '30/06/2027'
formatCalendarDate(new Date(2027, 5, 30), 'YYYY-MM-DD'); // '2027-06-30'
formatCalendarDate(new Date(2027, 5, 5), 'DD.MM.YYYY'); // '05.06.2027'
```

## Parsing

### `parseDate(value)`

Reads a date typed by a person. It accepts `YYYY-MM-DD` and `DD/MM/YYYY`, `DD-MM-YYYY` and
`DD.MM.YYYY`, with one or two digits for day and month. It returns a `Date` at local midnight, or
`null` for an empty value, a format it does not know, or a date that does not exist.

```ts
parseDate('2027-06-30'); // Date for 30 June 2027
parseDate('30/06/2027'); // Date for 30 June 2027
parseDate('30.06.2027'); // Date for 30 June 2027
parseDate('2027-6-5'); // Date for 5 June 2027
parseDate('31/02/2027'); // null
parseDate('30 June'); // null
```

## Calendar

Months are 1-based in all calendar helpers: `1` is January.

| Function                       | Returns                                                                     |
| ------------------------------ | --------------------------------------------------------------------------- |
| `getDaysInMonth(year, month)`  | Number of days in the month                                                 |
| `getFirstDayOfMonth(year, month)` | Weekday of the 1st, `0` = Monday to `6` = Sunday                         |
| `getCalendarGrid(year, month)` | Weeks of seven cells, Monday first; `null` for cells outside the month      |
| `isSameDay(a, b)`              | `true` when both dates fall on the same calendar day                        |
| `isDateBetween(date, min, max)`| `true` when the day is between `min` and `max`, both included, ignoring time |
| `isToday(date)`                | `true` when the date is today                                               |

```ts
getDaysInMonth(2024, 2); // 29
getDaysInMonth(2023, 2); // 28
getFirstDayOfMonth(2027, 6); // 1  (1 June 2027 is a Tuesday)
getCalendarGrid(2027, 2);
// [[1, 2, 3, 4, 5, 6, 7],
//  [8, 9, 10, 11, 12, 13, 14],
//  [15, 16, 17, 18, 19, 20, 21],
//  [22, 23, 24, 25, 26, 27, 28]]

isSameDay(new Date(2027, 5, 30, 8), new Date(2027, 5, 30, 22)); // true
isDateBetween(new Date(2027, 5, 30, 23), new Date(2027, 5, 1), new Date(2027, 5, 30)); // true
isToday(new Date(2000, 0, 1)); // false
```

### `getMonthNames(locale?)` and `getWeekdayNames(locale?, short?)`

Names for a calendar header. Supported languages are `'en'` (the default) and `'da'`, also as
`'da-DK'`; any other locale reads in English. Weekdays start with Monday. `short` defaults to `true` and gives two-letter
names.

```ts
getMonthNames().slice(0, 3); // ['January', 'February', 'March']
getMonthNames('da').slice(0, 3); // ['Januar', 'Februar', 'Marts']
getMonthNames('de').slice(0, 3); // ['January', 'February', 'March']
getWeekdayNames('da'); // ['Ma', 'Ti', 'On', 'To', 'Fr', 'Lø', 'Sø']
getWeekdayNames('en', false);
// ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
```
