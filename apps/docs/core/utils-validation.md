# Validation

`@grundtone/utils` has two layers of validation. Both are pure and run in the browser and on the
server.

- **Checks** such as `isValidEmail(value)` answer `true` or `false`.
- **Validators** such as `email()` build a function that returns a `ValidationResult` with a message,
  ready for form fields. They are what [`useField`](/vue/use-field) takes.

```ts
import { isValidEmail, email, required, composeValidators } from '@grundtone/utils';
```

All client-side checks are a convenience. The server stays the authority.

## Checks

| Function                              | `true` when                                                            |
| ------------------------------------- | ---------------------------------------------------------------------- |
| `isRequired(value)`                   | the value is not empty after trimming whitespace                       |
| `isMinLength(value, min)`             | `value.length >= min`                                                  |
| `isMaxLength(value, max)`             | `value.length <= max`                                                  |
| `isPattern(value, regex)`             | `regex.test(value)`                                                    |
| `isValidEmail(email)`                 | the address looks plausible (see below)                                |
| `isValidPhoneNumber(phone)`           | there are exactly eight digits, ignoring spaces and punctuation        |
| `isValidURL(url)`                     | the value parses as a URL with the `http:` or `https:` protocol        |
| `isValidCVR(cvr)`                     | eight digits that pass the Danish CVR modulus 11 check                 |
| `isValidCPR(cpr)`                     | a Danish CPR number, see below                                         |
| `isStrongPassword(password, min?)`    | at least `min` characters (default 8), with a letter and a digit       |
| `getPasswordStrength(password)`       | returns `'weak'`, `'fair'` or `'strong'`                               |
| `isValidOtp(code, length?)`           | exactly `length` digits (default 6)                                    |
| `isValidDate(day, month, year)`       | the three strings make a date that exists                              |
| `isDateInPast(day, month, year)`      | the date is before today                                               |
| `isDateInFuture(day, month, year)`    | the date is after today                                                |

### `isValidEmail(email)`

Deliberately loose. It requires exactly one `@`, a local part without whitespace, and a domain of
at least two dot-separated labels. Labels may hold Unicode letters, so internationalised domains work.
The last label must be two letters or more, or a punycode `xn--` label. Addresses longer than 254
characters are rejected.

```ts
isValidEmail('jesper.oeland@example.com'); // true
isValidEmail('soeren@blåbær.dk'); // true
isValidEmail('jesper@'); // false
```

### `isValidPhoneNumber(phone)`

Danish numbers only: it strips everything that is not a digit and requires eight digits left. A
country code makes it fail.

```ts
isValidPhoneNumber('12 34 56 78'); // true
isValidPhoneNumber('+45 12 34 56 78'); // false
```

### `isValidURL(url)`

```ts
isValidURL('https://example.com/bands'); // true
isValidURL('ftp://example.com'); // false
isValidURL('example.com'); // false
```

### `isValidCVR(cvr)`

```ts
isValidCVR('10150817'); // true
isValidCVR('12345678'); // false
```

### `isValidCPR(cpr)`

Accepts `DDMMYY-XXXX` with or without the hyphen. It checks the day and month ranges and works out the
century from the first control digit. For people born before 2007 the modulus 11 check is applied;
CPR numbers issued from 2007 on are only checked for format, because they no longer follow modulus 11.

```ts
isValidCPR('010190-1009'); // true  (born 1990, passes modulus 11)
isValidCPR('150315-4000'); // true  (born 2015, format only)
isValidCPR('150315-0000'); // false (born 1915, fails modulus 11)
isValidCPR('320190-1234'); // false (no 32nd day)
```

### `isStrongPassword(password, minLength?)` and `getPasswordStrength(password)`

`getPasswordStrength` returns `'weak'` for fewer than eight characters or when letters or digits are
missing, `'strong'` for twelve or more characters with letters, digits and a special character, and
`'fair'` otherwise. Note that `isStrongPassword` and `getPasswordStrength` use different minimums:
the first takes its own `minLength`, the second always uses eight.

```ts
isStrongPassword('hunter22'); // true
isStrongPassword('hunter'); // false
isStrongPassword('abc123', 6); // true
getPasswordStrength('short1'); // 'weak'
getPasswordStrength('hunter22'); // 'fair'
getPasswordStrength('hunter22-hunter'); // 'strong'
```

### Dates as strings

`isValidDate`, `isDateInPast` and `isDateInFuture` take day, month and year as separate strings, the
way a date input holds them. `isValidDate` rejects dates that do not exist.

```ts
isValidDate('29', '2', '2024'); // true
isValidDate('29', '2', '2023'); // false
isDateInPast('1', '1', '2000'); // true
isDateInFuture('1', '1', '2999'); // true
```

`isDateInPast` and `isDateInFuture` do not check that the date exists; test it with `isValidDate`
first. Other date helpers are on [Dates and calendar](/core/utils-dates).

### Other checks

```ts
isRequired('  '); // false
isRequired('Neon Sølv'); // true
isMinLength('Rav', 4); // false
isMaxLength('Rav', 4); // true
isPattern('NS-2018', /^[A-Z]{2}-\d{4}$/); // true
isValidOtp('123456'); // true
isValidOtp('1234', 4); // true
isValidOtp('12a456'); // false
```

## Validators

A `Validator` is `(value: string) => ValidationResult`, and a `ValidationResult` is
`{ isValid: boolean; message?: string }`. Every function below returns a validator. The last argument
is the message, and each has an English default. An empty string passes every validator except `required` and
`minLength`, so an optional field is only checked once something is typed. Add `required()` to make a
field mandatory.

| Function                          | Default message                              | Wraps                                  |
| --------------------------------- | -------------------------------------------- | -------------------------------------- |
| `required(message?)`              | `This field is required`                     | `isRequired`                           |
| `email(message?)`                 | `Invalid email address`                      | `isValidEmail`                         |
| `phone(message?)`                 | `Invalid phone number`                       | `isValidPhoneNumber`                   |
| `cpr(message?)`                   | `Invalid CPR number`                         | `isValidCPR`                           |
| `cvr(message?)`                   | `Invalid CVR number`                         | `isValidCVR`                           |
| `minLength(min, message?)`        | `Must be at least {min} characters`          | `isMinLength`                          |
| `maxLength(max, message?)`        | `Must be at most {max} characters`           | `isMaxLength`                          |
| `pattern(regex, message?)`        | `Invalid format`                             | `isPattern`                            |
| `url(message?)`                   | `Invalid URL`                                | `isValidURL`                           |
| `date(message?)`                  | `Invalid date`                               | `isValidDate`                          |
| `datePast(message?)`              | `Date must be in the past`                   | `isDateInPast`                         |
| `dateFuture(message?)`            | `Date must be in the future`                 | `isDateInFuture`                       |
| `password(minLength?, message?)`  | `Password must contain letters and numbers`  | `isStrongPassword`                     |
| `passwordStrength(level?, message?)` | `Password is too weak`                    | `getPasswordStrength`                  |
| `otp(length?, message?)`          | `Invalid code`                               | `isValidOtp`                           |

`date`, `datePast` and `dateFuture` read the value as `DD-MM-YYYY`. `passwordStrength` takes
`'fair'` (the default) or `'strong'` as the lowest level that passes.

```ts
required()(''); // { isValid: false, message: 'This field is required' }
required()('Rav Havn'); // { isValid: true }
email()('jesper@'); // { isValid: false, message: 'Invalid email address' }
email()(''); // { isValid: true }
phone()('123'); // { isValid: false, message: 'Invalid phone number' }
cpr()('1234'); // { isValid: false, message: 'Invalid CPR number' }
cvr()('12345678'); // { isValid: false, message: 'Invalid CVR number' }
minLength(3)('ab'); // { isValid: false, message: 'Must be at least 3 characters' }
minLength(3, 'Too short')('ab'); // { isValid: false, message: 'Too short' }
maxLength(3)('abcd'); // { isValid: false, message: 'Must be at most 3 characters' }
pattern(/^\d+$/)('abc'); // { isValid: false, message: 'Invalid format' }
url()('example.com'); // { isValid: false, message: 'Invalid URL' }
date()('31-02-2024'); // { isValid: false, message: 'Invalid date' }
date()('29-02-2024'); // { isValid: true }
datePast()('01-01-2999'); // { isValid: false, message: 'Date must be in the past' }
dateFuture()('01-01-2000'); // { isValid: false, message: 'Date must be in the future' }
password()('hunter'); // { isValid: false, message: 'Password must contain letters and numbers' }
password(6)('abc123'); // { isValid: true }
passwordStrength()('hunter22'); // { isValid: true }
passwordStrength('strong')('hunter22'); // { isValid: false, message: 'Password is too weak' }
otp()('12345'); // { isValid: false, message: 'Invalid code' }
otp(4)('1234'); // { isValid: true }
```

### `composeValidators(...validators)`

Runs the validators in order and returns the first failing result, or `{ isValid: true }` when all
pass.

```ts
const field = composeValidators(required(), email());

field(''); // { isValid: false, message: 'This field is required' }
field('jesper@'); // { isValid: false, message: 'Invalid email address' }
field('jesper.oeland@example.com'); // { isValid: true }
```
