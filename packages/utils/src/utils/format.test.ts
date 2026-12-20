import { afterEach, describe, expect, it } from 'vitest';
import { formatDate, toIsoDate } from './format';

const originalTZ = process.env.TZ;

afterEach(() => {
  if (originalTZ === undefined) delete process.env.TZ;
  else process.env.TZ = originalTZ;
});

const processZones = [
  'America/New_York',
  'Pacific/Auckland',
  'Pacific/Kiritimati',
  'Europe/Copenhagen',
  'UTC',
];

describe('formatDate', () => {
  it.each(processZones)(
    'formats a bare YYYY-MM-DD string as that calendar day in TZ=%s',
    zone => {
      process.env.TZ = zone;
      expect(formatDate('2027-06-30')).toBe('30. juni 2027');
      expect(formatDate('2027-01-01')).toBe('1. januar 2027');
      expect(formatDate('2027-12-31')).toBe('31. december 2027');
    },
  );

  it('ignores the timeZone option for bare calendar days', () => {
    expect(formatDate('2027-06-30', { timeZone: 'Pacific/Kiritimati' })).toBe(
      '30. juni 2027',
    );
    expect(formatDate('2027-06-30', { timeZone: 'America/Los_Angeles' })).toBe(
      '30. juni 2027',
    );
  });

  it.each(processZones)(
    'uses Europe/Copenhagen by default for a Date in TZ=%s',
    zone => {
      process.env.TZ = zone;
      const d = new Date('2027-03-01T23:30:00Z');
      expect(formatDate(d)).toBe('2. marts 2027');
      expect(formatDate(d, { timeZone: 'UTC' })).toBe('1. marts 2027');
    },
  );

  it('applies the time zone to full ISO timestamps', () => {
    expect(formatDate('2027-03-01T23:30:00Z')).toBe('2. marts 2027');
    expect(formatDate('2027-03-01T23:30:00Z', { timeZone: 'UTC' })).toBe(
      '1. marts 2027',
    );
    expect(
      formatDate('2027-03-01T23:30:00Z', { timeZone: 'America/New_York' }),
    ).toBe('1. marts 2027');
  });

  it('keeps the single-argument signature working', () => {
    expect(formatDate(new Date('2027-06-30T12:00:00Z'))).toBe('30. juni 2027');
  });

  it('throws a RangeError for an unparseable date, as before', () => {
    expect(() => formatDate('not a date')).toThrow(RangeError);
  });
});

describe('toIsoDate', () => {
  it('returns a zero-padded ISO date for a valid date', () => {
    expect(toIsoDate({ day: '5', month: '3', year: '1990' })).toBe(
      '1990-03-05',
    );
    expect(toIsoDate({ day: '15', month: '03', year: '1990' })).toBe(
      '1990-03-15',
    );
    expect(toIsoDate({ day: '29', month: '2', year: '2028' })).toBe(
      '2028-02-29',
    );
  });

  it('returns null for dates that do not exist', () => {
    expect(toIsoDate({ day: '31', month: '02', year: '1990' })).toBeNull();
    expect(toIsoDate({ day: '29', month: '02', year: '2027' })).toBeNull();
    expect(toIsoDate({ day: '0', month: '1', year: '2027' })).toBeNull();
    expect(toIsoDate({ day: '1', month: '13', year: '2027' })).toBeNull();
  });

  it('returns null for empty, partial or non-numeric parts', () => {
    expect(toIsoDate({ day: '', month: '', year: '' })).toBeNull();
    expect(toIsoDate({ day: '15', month: '', year: '1990' })).toBeNull();
    expect(toIsoDate({ day: '1x', month: '2', year: '1990' })).toBeNull();
    expect(toIsoDate({ day: '1', month: '2', year: '-1990' })).toBeNull();
  });

  it('returns null for years that do not fit four digits', () => {
    expect(toIsoDate({ day: '1', month: '1', year: '12345' })).toBeNull();
  });
});
