import { describe, expect, it } from 'vitest';
import { getMonthNames, getWeekdayNames } from './calendar';

describe('calendar names', () => {
  it('are English by default', () => {
    expect(getMonthNames()[0]).toBe('January');
    expect(getWeekdayNames()[0]).toBe('Mo');
    expect(getWeekdayNames(undefined, false)[0]).toBe('Monday');
  });

  it.each(['da', 'da-DK', 'DA'])('are Danish for %s', locale => {
    expect(getMonthNames(locale)[2]).toBe('Marts');
    expect(getWeekdayNames(locale)[0]).toBe('Ma');
  });

  it('are English for a language without names', () => {
    expect(getMonthNames('de-DE')).toEqual(getMonthNames('en'));
  });
});
