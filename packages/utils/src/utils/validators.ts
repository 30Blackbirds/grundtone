import type { Validator } from '../types';
import {
  isRequired,
  isValidEmail,
  isValidPhoneNumber,
  isValidCPR,
  isValidCVR,
  isMinLength,
  isMaxLength,
  isValidURL,
  isPattern,
  isValidDate,
  isDateInPast,
  isDateInFuture,
  isStrongPassword,
  getPasswordStrength,
  isValidOtp,
} from './validation';

const ok = { isValid: true };
const fail = (message: string) => ({ isValid: false, message });

/** Fails on an empty value. */
export function required(message = 'This field is required'): Validator {
  return value => (isRequired(value) ? ok : fail(message));
}

/** Fails on a value that is not an email address. An empty value passes. */
export function email(message = 'Invalid email address'): Validator {
  return value => (value === '' || isValidEmail(value) ? ok : fail(message));
}

/** Fails on a value that is not a Danish phone number. An empty value passes. */
export function phone(message = 'Invalid phone number'): Validator {
  return value =>
    value === '' || isValidPhoneNumber(value) ? ok : fail(message);
}

/** Fails on a value that is not a Danish CPR number. An empty value passes. */
export function cpr(message = 'Invalid CPR number'): Validator {
  return value => (value === '' || isValidCPR(value) ? ok : fail(message));
}

/** Fails on a value that is not a Danish CVR number. An empty value passes. */
export function cvr(message = 'Invalid CVR number'): Validator {
  return value => (value === '' || isValidCVR(value) ? ok : fail(message));
}

/** Fails on a value shorter than `min` characters. */
export function minLength(
  min: number,
  message = `Must be at least ${min} characters`,
): Validator {
  return value => (isMinLength(value, min) ? ok : fail(message));
}

/** Fails on a value longer than `max` characters. */
export function maxLength(
  max: number,
  message = `Must be at most ${max} characters`,
): Validator {
  return value => (isMaxLength(value, max) ? ok : fail(message));
}

/** Fails on a value the expression does not match. An empty value passes. */
export function pattern(regex: RegExp, message = 'Invalid format'): Validator {
  return value =>
    value === '' || isPattern(value, regex) ? ok : fail(message);
}

/** Fails on a value that is not a URL. An empty value passes. */
export function url(message = 'Invalid URL'): Validator {
  return value => (value === '' || isValidURL(value) ? ok : fail(message));
}

/** Fails on a value that is not a date written as `day-month-year`. An empty value passes. */
export function date(message = 'Invalid date'): Validator {
  return value => {
    if (value === '') return ok;
    const [day, month, year] = value.split('-');
    return isValidDate(day, month, year) ? ok : fail(message);
  };
}

/** Fails on a `day-month-year` date that is not in the past. An empty value passes. */
export function datePast(message = 'Date must be in the past'): Validator {
  return value => {
    if (value === '') return ok;
    const [day, month, year] = value.split('-');
    if (!isValidDate(day, month, year)) return fail(message);
    return isDateInPast(day, month, year) ? ok : fail(message);
  };
}

/** Fails on a `day-month-year` date that is not in the future. An empty value passes. */
export function dateFuture(message = 'Date must be in the future'): Validator {
  return value => {
    if (value === '') return ok;
    const [day, month, year] = value.split('-');
    if (!isValidDate(day, month, year)) return fail(message);
    return isDateInFuture(day, month, year) ? ok : fail(message);
  };
}

/** Fails on a password shorter than `minLength`, or without both letters and numbers. An empty value passes. */
export function password(
  minLength = 8,
  message = 'Password must contain letters and numbers',
): Validator {
  return value => {
    if (value === '') return ok;
    return isStrongPassword(value, minLength) ? ok : fail(message);
  };
}

/** Fails on a password weaker than `level`. An empty value passes. */
export function passwordStrength(
  level: 'fair' | 'strong' = 'fair',
  message = 'Password is too weak',
): Validator {
  return value => {
    if (value === '') return ok;
    const strength = getPasswordStrength(value);
    const levels = { weak: 0, fair: 1, strong: 2 };
    return levels[strength] >= levels[level] ? ok : fail(message);
  };
}

/** Fails on a value that is not a one-time code of `length` digits. An empty value passes. */
export function otp(length = 6, message = 'Invalid code'): Validator {
  return value => {
    if (value === '') return ok;
    return isValidOtp(value, length) ? ok : fail(message);
  };
}

/**
 * Composes multiple validators into a single validator.
 * Returns the first failing result, or a passing result if all pass.
 */
export function composeValidators(...validators: Validator[]): Validator {
  return value => {
    for (const validator of validators) {
      const result = validator(value);
      if (!result.isValid) return result;
    }
    return ok;
  };
}
