// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { bands, fixtureMeta, people, places, venues } from './rockfaker';

const raw = readFileSync(
  new URL('./rockfaker.seed-42.json', import.meta.url),
  'utf8',
);

describe('rockfaker fixture', () => {
  it('is valid JSON with the expected top-level keys', () => {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    expect(Object.keys(parsed).sort()).toEqual(
      ['_meta', 'bands', 'people', 'places', 'venues'].sort(),
    );
  });

  it('records seed 42, the rockfaker commit and how it was made', () => {
    expect(fixtureMeta.seed).toBe(42);
    expect(fixtureMeta.locale).toBe('da');
    expect(fixtureMeta.rockfakerCommit).toMatch(/^[0-9a-f]{40}$/);
    expect(fixtureMeta.rockfakerVersion).toMatch(/^\d+\.\d+\.\d+/);
    expect(fixtureMeta.source).toBe(
      'https://github.com/30Blackbirds/rockfaker',
    );
    expect(fixtureMeta.command).toContain(
      'scripts/generate-rockfaker-fixture.ts',
    );
  });

  it('exports people with unique names and emails built from them', () => {
    expect(people.length).toBeGreaterThanOrEqual(4);
    for (const p of people) {
      expect(p.fullName).toBe(`${p.firstName} ${p.lastName}`);
      expect(p.email).toMatch(/^[a-z0-9.-]+@example\.com$/);
    }
    expect(new Set(people.map(p => p.firstName)).size).toBe(people.length);
    expect(new Set(people.map(p => p.lastName)).size).toBe(people.length);
  });

  it('exports bands, venues and places with names', () => {
    expect(bands.length).toBeGreaterThan(0);
    for (const b of bands) {
      expect(b.name).not.toBe('');
      expect(b.genre).not.toBe('');
      expect(Number.isInteger(b.formedYear)).toBe(true);
    }
    expect(venues.length).toBeGreaterThan(0);
    for (const v of venues) {
      expect(v.name).not.toBe('');
      expect(v.capacity).toBeGreaterThan(0);
    }
    expect(places.map(p => p.kind)).toEqual([
      'studio_house',
      'rehearsal_association',
    ]);
    for (const p of places) {
      expect(p.name).not.toBe('');
      expect(p.kindLabel).not.toBe('');
      expect(p.slug).toMatch(/^[a-z0-9-]+$/);
    }
  });
});
