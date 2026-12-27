import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { formatBytes, formatDate, toIsoDate } from './format';

const originalTZ = process.env.TZ;

beforeEach(() => {
  process.env.TZ = 'UTC';
});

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

  it.each([
    ['America/New_York', '1. marts 2027'],
    ['UTC', '1. marts 2027'],
    ['Europe/Copenhagen', '2. marts 2027'],
    ['Pacific/Auckland', '2. marts 2027'],
  ])('reads an instant in the zone of the runtime, %s', (zone, day) => {
    process.env.TZ = zone;
    expect(formatDate('2027-03-01T23:30:00Z')).toBe(day);
    expect(formatDate(new Date('2027-03-01T23:30:00Z'))).toBe(day);
  });

  it.each(processZones)(
    'reads an instant in the given time zone in TZ=%s',
    zone => {
      process.env.TZ = zone;
      const at = (timeZone: string) =>
        formatDate('2027-03-01T23:30:00Z', { timeZone });
      expect(at('Europe/Copenhagen')).toBe('2. marts 2027');
      expect(at('UTC')).toBe('1. marts 2027');
      expect(at('America/New_York')).toBe('1. marts 2027');
    },
  );

  it('keeps the single-argument signature working', () => {
    expect(formatDate(new Date('2027-06-30T12:00:00Z'))).toBe('30. juni 2027');
  });

  it('writes the date in the chosen style, with or without the time', () => {
    const medium = { dateStyle: 'medium', locale: 'en-GB' } as const;
    expect(formatDate('2027-06-30', medium)).toBe('30 Jun 2027');
    expect(formatDate('2027-06-30', { ...medium, time: true })).toBe(
      '30 Jun 2027',
    );
    expect(
      formatDate('2027-06-30T12:30:00Z', {
        ...medium,
        time: true,
        timeZone: 'Europe/Copenhagen',
      }),
    ).toMatch(/^30 Jun 2027,? .*14:30$/);
    expect(formatDate('2027-06-30', { dateStyle: 'long' })).toBe(
      formatDate('2027-06-30'),
    );
  });

  it('writes the date in the given locale', () => {
    const date = '2027-06-30';
    expect(formatDate(date, { locale: 'da-DK' })).toBe(formatDate(date));
    expect(formatDate(date, { locale: 'en-GB' })).toBe('30 June 2027');
    expect(formatDate(date, { locale: 'en-US' })).toBe('June 30, 2027');
    expect(formatDate(date, { locale: 'de' })).toBe('30. Juni 2027');
  });

  describe('with time', () => {
    const summer = '2027-06-30T12:30:00Z';
    const winter = '2027-01-05T07:05:00Z';

    it.each([
      ['Europe/Copenhagen', '14.30', '08.05'],
      ['UTC', '12.30', '07.05'],
      ['America/New_York', '08.30', '02.05'],
    ])('uses the time of the runtime, %s', (zone, inSummer, inWinter) => {
      process.env.TZ = zone;
      expect(formatDate(summer, { time: true })).toBe(
        `30. juni 2027 kl. ${inSummer}`,
      );
      expect(formatDate(new Date(winter), { time: true })).toBe(
        `5. januar 2027 kl. ${inWinter}`,
      );
    });

    it('switches between winter and summer time at the right minute', () => {
      const at = (iso: string) =>
        formatDate(iso, {
          time: true,
          locale: 'en-GB',
          timeZone: 'Europe/Copenhagen',
        });
      expect(at('2027-03-28T00:59:00Z')).toBe('28 March 2027 at 01:59');
      expect(at('2027-03-28T01:00:00Z')).toBe('28 March 2027 at 03:00');
      expect(at('2027-10-31T00:59:00Z')).toBe('31 October 2027 at 02:59');
      expect(at('2027-10-31T01:00:00Z')).toBe('31 October 2027 at 02:00');
    });

    it('takes the time zone and the locale together', () => {
      const options = {
        time: true,
        locale: 'en-US',
        timeZone: 'America/New_York',
      };
      // Newer ICU data puts a narrow no-break space before AM and PM.
      expect(formatDate(summer, options).replace(/\s/gu, ' ')).toBe(
        'June 30, 2027 at 8:30 AM',
      );
    });

    it('adds no time to a bare calendar day, which has none', () => {
      expect(formatDate('2027-06-30', { time: true })).toBe('30. juni 2027');
    });
  });

  it('throws a RangeError for an unparseable date, as before', () => {
    expect(() => formatDate('not a date')).toThrow(RangeError);
    expect(() => formatDate(new Date(NaN), { time: true })).toThrow(RangeError);
  });

  it('throws a RangeError for an unknown time zone or invalid locale', () => {
    expect(() =>
      formatDate('2027-06-30T12:30:00Z', { timeZone: 'No/Where' }),
    ).toThrow(RangeError);
    expect(() => formatDate('2027-06-30', { locale: 'not_a_locale' })).toThrow(
      RangeError,
    );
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

describe('formatBytes', () => {
  it('keeps bytes whole', () => {
    expect(formatBytes(0)).toBe('0 B');
    expect(formatBytes(512)).toBe('512 B');
    expect(formatBytes(1023)).toBe('1023 B');
  });

  it('uses 1024-based units with one decimal below 10 (Danish comma)', () => {
    expect(formatBytes(1024)).toBe('1,0 KB');
    expect(formatBytes(1536)).toBe('1,5 KB');
    expect(formatBytes(5 * 1024 * 1024)).toBe('5,0 MB');
    expect(formatBytes(3.25 * 1024 ** 3)).toBe('3,3 GB');
  });

  it('rounds to whole numbers from 10 up', () => {
    expect(formatBytes(10 * 1024)).toBe('10 KB');
    expect(formatBytes(42.6 * 1024 * 1024)).toBe('43 MB');
  });

  it('moves to the next unit instead of showing 1024', () => {
    expect(formatBytes(1023.7 * 1024)).toBe('1,0 MB');
  });

  it('stays in GB for very large values', () => {
    expect(formatBytes(2048 * 1024 ** 3)).toBe('2048 GB');
  });

  it('treats negative and non-finite input as zero', () => {
    expect(formatBytes(-5)).toBe('0 B');
    expect(formatBytes(Number.NaN)).toBe('0 B');
  });

  it('takes another locale', () => {
    expect(formatBytes(1536, 'en-GB')).toBe('1.5 KB');
  });
});
