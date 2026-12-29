# OTP Input

Sequence of single-digit fields for one-time verification codes (2FA, SMS, email).

---

## When to use

Use for entering one-time codes received via SMS, email, or authenticator app. Do not use for passwords or other multi-character input.

---

## Usage

```html
<div class="input-field">
  <label class="input-label">Bekræftelseskode</label>
  <div class="otp-input" role="group" aria-label="Bekræftelseskode">
    <input class="otp-input__field" type="text" inputmode="numeric"
      pattern="[0-9]*" aria-label="Ciffer 1 af 6" autocomplete="one-time-code" />
    <input class="otp-input__field" type="text" inputmode="numeric"
      pattern="[0-9]*" aria-label="Ciffer 2 af 6" />
    <input class="otp-input__field" type="text" inputmode="numeric"
      pattern="[0-9]*" aria-label="Ciffer 3 af 6" />
    <input class="otp-input__field" type="text" inputmode="numeric"
      pattern="[0-9]*" aria-label="Ciffer 4 af 6" />
    <input class="otp-input__field" type="text" inputmode="numeric"
      pattern="[0-9]*" aria-label="Ciffer 5 af 6" />
    <input class="otp-input__field" type="text" inputmode="numeric"
      pattern="[0-9]*" aria-label="Ciffer 6 af 6" />
  </div>
</div>
```

---

## Classes

| Class | Description |
| --- | --- |
| `.otp-input` | Flex container with gap |
| `.otp-input--sm`, `.otp-input--lg` | Smaller and larger boxes (2.25rem and 3.75rem) |
| `.otp-input__field` | Single digit field (3rem × 3rem, centered, mono font) |
| `.otp-input__field--filled` | Has a digit (subtle primary tint) |
| `.otp-input__field--error` | Error state |

---

## Accessibility

- `role="group"` with `aria-label` on container, and an `aria-label` on each field
- `inputmode="numeric"` for numeric keyboard
- `autocomplete="one-time-code"` for SMS autofill. It writes the whole code in one field, so leave out
  `maxlength` and spread the digits in your script
- `aria-invalid="true"` on each field when the code is wrong
- Auto-advance on digit entry, backspace returns to previous
- Paste distributes code across fields
