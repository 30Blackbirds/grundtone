import { describe, expect, it } from 'vitest';
import { slugify } from './slug';

describe('slugify', () => {
  it('lowercases and joins words with a dash', () => {
    expect(slugify('Hello World')).toBe('hello-world');
  });

  it.each([
    ['Blå Bjørn', 'blaa-bjoern'],
    ['Ærø', 'aeroe'],
    ['ÆØÅ', 'aeoeaa'],
    ['æøå', 'aeoeaa'],
  ])('spells Danish letters in %s', (input, expected) => {
    expect(slugify(input)).toBe(expected);
  });

  it.each([
    ['Straße', 'strasse'],
    ['STRAẞE', 'strasse'],
    ['Łódź', 'lodz'],
    ['Đorđe', 'dorde'],
    ['Œuvre', 'oeuvre'],
    ['cœur', 'coeur'],
    ['ıstanbul', 'istanbul'],
    ['Þór', 'thor'],
    ['Ólafur Ðór', 'olafur-dor'],
    ['Ħal Ŧest Ŋ', 'hal-test-ng'],
  ])('spells out letters NFD does not split in %s', (input, expected) => {
    expect(slugify(input)).toBe(expected);
  });

  it('strips other diacritics', () => {
    expect(slugify('Café Müller Señor')).toBe('cafe-muller-senor');
  });

  it('collapses and trims separators', () => {
    expect(slugify('  --Rock & Roll!!  ')).toBe('rock-roll');
    expect(slugify('a___b   c')).toBe('a-b-c');
  });

  it('supports a custom separator', () => {
    expect(slugify('Blå Bjørn 2027', '_')).toBe('blaa_bjoern_2027');
    expect(slugify('a b', '')).toBe('ab');
  });

  it('returns an empty string when nothing is left', () => {
    expect(slugify('!!!')).toBe('');
    expect(slugify('')).toBe('');
  });
});
