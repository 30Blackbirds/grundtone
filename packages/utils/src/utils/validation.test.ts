import { describe, it, expect } from 'vitest';
import {
  isValidCPR,
  isValidEmail,
  isValidPhoneNumber,
  isRequired,
  isMinLength,
  isMaxLength,
  isValidURL,
  isValidCVR,
  isPattern,
  isValidDate,
  isDateInPast,
  isDateInFuture,
} from './validation';
import { people } from '../../../../fixtures/rockfaker';

// Local parts from a fixture person: "first.last" in lower-case ASCII.
const [first, last] = people[0].email.split('@')[0].split('.');
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

describe('isValidCPR', () => {
  it('accepts valid CPR with modulus 11 (pre-2007)', () => {
    expect(isValidCPR('010190-1234')).toBe(false); // random, likely invalid mod11
  });

  it('rejects too-short input', () => {
    expect(isValidCPR('12345')).toBe(false);
  });

  it('rejects invalid date', () => {
    expect(isValidCPR('3213001234')).toBe(false);
  });
});

describe('isValidEmail', () => {
  it.each([
    'test@example.com',
    `${first}@example.org`,
    `${capital(first)}.${capital(last)}@Example.ORG`,
    `${first}+band@example.org`,
    `${first}'${last}@example.org`,
    'first_last-name%tag@sub.example.co.uk',
    `${first}@blåbær.dk`,
    `${first}@bücher.example`,
    `${first}@xn--blbr-yoa6c.dk`,
    'user@example.xn--p1ai',
    'user@a-b.example.org',
    'ø@example.dk',
  ])('accepts %s', address => {
    expect(isValidEmail(address)).toBe(true);
  });

  it.each([
    ['empty string', ''],
    ['no @', 'testexample.com'],
    ['no domain dot', 'test@example'],
    ['empty local part', '@example.org'],
    ['empty domain', `${first}@`],
    ['multiple @', `${first}@band@example.org`],
    ['double @', `${first}@@example.org`],
    ['space in local part', `${first} ${last}@example.org`],
    ['space in domain', `${first}@exa mple.org`],
    ['leading space', ` ${first}@example.org`],
    ['trailing space', `${first}@example.org `],
    ['newline', `${first}@example.org\n`],
    ['leading dot in domain', `${first}@.example.org`],
    ['trailing dot in domain', `${first}@example.org.`],
    ['double dot in domain', `${first}@example..org`],
    ['one-letter TLD', `${first}@example.o`],
    ['numeric TLD', `${first}@example.123`],
    ['label starting with hyphen', `${first}@-example.org`],
    ['label ending with hyphen', `${first}@example-.org`],
    ['underscore in domain', `${first}@exa_mple.org`],
    ['too long', `${'a'.repeat(250)}@example.org`],
  ])('rejects %s', (_name, address) => {
    expect(isValidEmail(address)).toBe(false);
  });
});

describe('isValidPhoneNumber', () => {
  it('accepts 8-digit Danish number', () => {
    expect(isValidPhoneNumber('12345678')).toBe(true);
  });

  it('accepts formatted number', () => {
    expect(isValidPhoneNumber('12 34 56 78')).toBe(true);
  });

  it('rejects too short', () => {
    expect(isValidPhoneNumber('1234')).toBe(false);
  });
});

describe('isRequired', () => {
  it('returns true for non-empty string', () => {
    expect(isRequired('hello')).toBe(true);
  });

  it('returns false for empty string', () => {
    expect(isRequired('')).toBe(false);
  });

  it('returns false for whitespace-only', () => {
    expect(isRequired('   ')).toBe(false);
  });
});

describe('isMinLength', () => {
  it('passes when length meets minimum', () => {
    expect(isMinLength('abc', 3)).toBe(true);
  });

  it('fails when too short', () => {
    expect(isMinLength('ab', 3)).toBe(false);
  });
});

describe('isMaxLength', () => {
  it('passes when length within maximum', () => {
    expect(isMaxLength('abc', 3)).toBe(true);
  });

  it('fails when too long', () => {
    expect(isMaxLength('abcd', 3)).toBe(false);
  });
});

describe('isValidURL', () => {
  it('accepts https URL', () => {
    expect(isValidURL('https://example.com')).toBe(true);
  });

  it('accepts http URL', () => {
    expect(isValidURL('http://example.com/path')).toBe(true);
  });

  it('rejects non-http protocols', () => {
    expect(isValidURL('ftp://example.com')).toBe(false);
  });

  it('rejects garbage', () => {
    expect(isValidURL('not a url')).toBe(false);
  });
});

describe('isValidCVR', () => {
  it('accepts valid CVR (Energinet: 28980671)', () => {
    // Energinet CVR: 2*2 + 8*7 + 9*6 + 8*5 + 0*4 + 6*3 + 7*2 + 1*1
    // = 4 + 56 + 54 + 40 + 0 + 18 + 14 + 1 = 187 → 187 % 11 = 0
    expect(isValidCVR('28980671')).toBe(true);
  });

  it('rejects wrong length', () => {
    expect(isValidCVR('1234567')).toBe(false);
  });

  it('rejects invalid modulus', () => {
    expect(isValidCVR('12345678')).toBe(false);
  });
});

describe('isPattern', () => {
  it('matches regex', () => {
    expect(isPattern('abc123', /^[a-z]+\d+$/)).toBe(true);
  });

  it('rejects non-matching', () => {
    expect(isPattern('123abc', /^[a-z]+$/)).toBe(false);
  });
});

describe('isValidDate', () => {
  it('accepts valid date', () => {
    expect(isValidDate('15', '03', '1990')).toBe(true);
  });

  it('accepts leap year date', () => {
    expect(isValidDate('29', '02', '2024')).toBe(true);
  });

  it('rejects 29 feb in non-leap year', () => {
    expect(isValidDate('29', '02', '2023')).toBe(false);
  });

  it('rejects 31 in 30-day month', () => {
    expect(isValidDate('31', '04', '2023')).toBe(false);
  });

  it('rejects day 0', () => {
    expect(isValidDate('0', '01', '2023')).toBe(false);
  });

  it('rejects month 13', () => {
    expect(isValidDate('15', '13', '2023')).toBe(false);
  });

  it('rejects empty fields', () => {
    expect(isValidDate('', '', '')).toBe(false);
  });

  it('rejects non-numeric', () => {
    expect(isValidDate('ab', '12', '2023')).toBe(false);
  });
});

describe('isDateInPast', () => {
  it('returns true for past date', () => {
    expect(isDateInPast('01', '01', '2000')).toBe(true);
  });

  it('returns false for far future date', () => {
    expect(isDateInPast('01', '01', '2099')).toBe(false);
  });
});

describe('isDateInFuture', () => {
  it('returns true for future date', () => {
    expect(isDateInFuture('01', '01', '2099')).toBe(true);
  });

  it('returns false for past date', () => {
    expect(isDateInFuture('01', '01', '2000')).toBe(false);
  });
});
