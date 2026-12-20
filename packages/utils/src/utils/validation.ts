/**
 * Validerer et dansk CPR-nummer
 *
 * CPR numre før 2007: Bruger modulus 11 check
 * CPR numre fra 2007+: Bruger kun formatvalidering (modulus 11 ikke længere anvendt)
 *
 * @param cpr CPR nummer med eller uden bindestreg (format: DDMMYY-XXXX eller DDMMYYXXXX)
 * @returns true hvis gyldig CPR nummer
 */
export const isValidCPR = (cpr: string): boolean => {
  const cleaned = cpr.replace(/\D/g, '');
  if (cleaned.length !== 10) return false;

  // Udtræk fødselsdato og kontrol cifre
  const day = parseInt(cleaned.substring(0, 2));
  const month = parseInt(cleaned.substring(2, 4));
  const year = parseInt(cleaned.substring(4, 6));
  const lastFourDigits = cleaned.substring(6, 10);

  // Grundlæggende dato validering
  if (day < 1 || day > 31 || month < 1 || month > 12) return false;

  // Bestem fuldt årtal baseret på CPR regler
  let fullYear: number;
  const firstControlDigit = parseInt(lastFourDigits.charAt(0));

  if (firstControlDigit <= 3) {
    fullYear = 1900 + year;
  } else if (firstControlDigit === 4 || firstControlDigit === 9) {
    if (year <= 36) {
      fullYear = 2000 + year;
    } else {
      fullYear = 1900 + year;
    }
  } else if (firstControlDigit >= 5 && firstControlDigit <= 8) {
    if (year <= 57) {
      fullYear = 2000 + year;
    } else {
      fullYear = 1800 + year;
    }
  } else {
    return false;
  }

  // For CPR numre udstedt før 2007, anvend modulus 11 check
  if (fullYear < 2007 || (fullYear === 2007 && month === 1 && day === 1)) {
    const weights = [4, 3, 2, 7, 6, 5, 4, 3, 2, 1];
    const sum = cleaned
      .split('')
      .map(Number)
      .reduce((acc, digit, i) => acc + digit * weights[i], 0);

    return sum % 11 === 0;
  }

  // For CPR numre fra 2007+, kun format validering (modulus 11 ikke anvendt)
  return true;
};

const EMAIL_MAX_LENGTH = 254;
const DOMAIN_LABEL =
  /^[\p{L}\p{M}\p{N}](?:[\p{L}\p{M}\p{N}-]*[\p{L}\p{M}\p{N}])?$/u;
const DOMAIN_TLD = /^(?:[\p{L}\p{M}]{2,}|xn--[a-z0-9-]{2,})$/iu;

/**
 * Deliberately loose, client-side email check. The server is the authority.
 *
 * Accepts: exactly one `@`, a non-empty local part without whitespace
 * (so `+` tags and apostrophes are fine), and a domain made of at least two
 * non-empty dot-separated labels. Labels may contain Unicode letters, marks
 * and digits (internationalised domains such as `blåbær.dk`) and hyphens in
 * the middle. The last label (TLD) must be at least two letters or a
 * punycode `xn--` label.
 *
 * Rejects whitespace, multiple `@`, empty labels (leading, trailing or
 * double dots in the domain), domains without a dot and a one-letter TLD.
 * Runs in linear time (no nested quantifiers).
 *
 * @param email The address to check
 * @returns true if the address looks plausible
 */
export const isValidEmail = (email: string): boolean => {
  if (typeof email !== 'string' || email.length > EMAIL_MAX_LENGTH) {
    return false;
  }
  if (/\s/u.test(email)) return false;

  const at = email.indexOf('@');
  if (at < 1 || at !== email.lastIndexOf('@')) return false;

  const domain = email.slice(at + 1);
  const labels = domain.split('.');
  if (labels.length < 2) return false;
  if (!labels.every(label => DOMAIN_LABEL.test(label))) return false;

  return DOMAIN_TLD.test(labels[labels.length - 1]);
};

/**
 * Validerer et dansk telefonnummer
 */
export const isValidPhoneNumber = (phone: string): boolean => {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length === 8;
};

/**
 * Checks that a value is non-empty after trimming whitespace.
 */
export const isRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

/**
 * Checks that a value meets a minimum length requirement.
 */
export const isMinLength = (value: string, min: number): boolean => {
  return value.length >= min;
};

/**
 * Checks that a value does not exceed a maximum length.
 */
export const isMaxLength = (value: string, max: number): boolean => {
  return value.length <= max;
};

/**
 * Basic URL validation using the URL constructor.
 */
export const isValidURL = (url: string): boolean => {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

/**
 * Validates a Danish CVR number (8 digits, modulus 11 check).
 */
export const isValidCVR = (cvr: string): boolean => {
  const cleaned = cvr.replace(/\D/g, '');
  if (cleaned.length !== 8) return false;

  const weights = [2, 7, 6, 5, 4, 3, 2, 1];
  const sum = cleaned
    .split('')
    .map(Number)
    .reduce((acc, digit, i) => acc + digit * weights[i], 0);

  return sum % 11 === 0;
};

/**
 * Checks that a value matches a given regular expression.
 */
export const isPattern = (value: string, regex: RegExp): boolean => {
  return regex.test(value);
};

/**
 * Checks if a password meets minimum strength requirements.
 * Requires at least minLength characters with both letters and numbers.
 */
export const isStrongPassword = (password: string, minLength = 8): boolean => {
  if (password.length < minLength) return false;
  return /[a-zA-Z]/.test(password) && /\d/.test(password);
};

/**
 * Returns password strength level.
 * - weak: too short or only letters/numbers
 * - fair: min length + letters + numbers
 * - strong: 12+ chars + letters + numbers + special characters
 */
export const getPasswordStrength = (
  password: string,
): 'weak' | 'fair' | 'strong' => {
  if (password.length < 8) return 'weak';
  const hasLetters = /[a-zA-Z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecial = /[^a-zA-Z0-9]/.test(password);

  if (!hasLetters || !hasNumbers) return 'weak';
  if (password.length >= 12 && hasSpecial) return 'strong';
  return 'fair';
};

/**
 * Checks that an OTP code is exactly N digits.
 */
export const isValidOtp = (code: string, length = 6): boolean => {
  return new RegExp(`^\\d{${length}}$`).test(code);
};

/**
 * Validates a date given as day, month, year strings.
 * Checks that all fields are filled, values are in range,
 * and the date actually exists (e.g. not 31 February).
 */
export const isValidDate = (
  day: string,
  month: string,
  year: string,
): boolean => {
  const d = parseInt(day, 10);
  const m = parseInt(month, 10);
  const y = parseInt(year, 10);

  if (isNaN(d) || isNaN(m) || isNaN(y)) return false;
  if (d < 1 || d > 31 || m < 1 || m > 12 || y < 1) return false;

  const date = new Date(y, m - 1, d);
  return (
    date.getFullYear() === y &&
    date.getMonth() === m - 1 &&
    date.getDate() === d
  );
};

/**
 * Checks whether a date is in the past (before today).
 */
export const isDateInPast = (
  day: string,
  month: string,
  year: string,
): boolean => {
  const d = parseInt(day, 10);
  const m = parseInt(month, 10);
  const y = parseInt(year, 10);
  const date = new Date(y, m - 1, d);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
};

/**
 * Checks whether a date is in the future (after today).
 */
export const isDateInFuture = (
  day: string,
  month: string,
  year: string,
): boolean => {
  const d = parseInt(day, 10);
  const m = parseInt(month, 10);
  const y = parseInt(year, 10);
  const date = new Date(y, m - 1, d);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date > today;
};
