/**
 * Regenerate `fixtures/rockfaker.seed-42.json`, the fake people, bands, venues
 * and places used by tests, component demos, playgrounds and docs examples.
 *
 * The data comes from rockfaker (https://github.com/30Blackbirds/rockfaker,
 * MIT), seed 42, Danish locale. rockfaker is not a dependency of this repo:
 * only the generated JSON is committed. Point the script at a checkout:
 *
 *   pnpm exec tsx scripts/generate-rockfaker-fixture.ts <rockfaker-checkout>
 *
 * The checkout's commit and package version are recorded in the JSON's `_meta`.
 * Not run in CI; run it by hand when the fixture should follow a newer
 * rockfaker, and review the diff (tests read their expectations from the
 * fixture, so they follow along).
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SEED = 42;
const LOCALE = 'da';
const PEOPLE = 6;
const BANDS = 3;
const VENUES = 3;
const EMAIL_DOMAIN = 'example.com';
const COMMAND =
  'pnpm exec tsx scripts/generate-rockfaker-fixture.ts <rockfaker-checkout>';

const here = dirname(fileURLToPath(import.meta.url));
const outPath = resolve(here, '../fixtures/rockfaker.seed-42.json');

const checkout = process.argv[2];
if (!checkout) {
  console.error(`Usage: ${COMMAND}`);
  process.exit(1);
}
const root = resolve(checkout);

type Faker = {
  person: { firstName(): string; lastName(): string };
  industry: {
    band(): {
      name: string;
      genre: string;
      formedYear: number;
      origin: { city: string; country: string };
    };
    venue(): { name: string; city: string; country: string; capacity: number };
  };
  places: {
    place(
      kind: string,
      options: { rooms?: number },
    ): { name: string; slug: string; city: string };
    kindLabel(kind: string): string;
  };
};

const { createRockstarFaker } = (await import(
  pathToFileURL(resolve(root, 'src/index.ts')).href
)) as { createRockstarFaker(o: { locale: string; seed: number }): Faker };
const { slugify } = (await import(
  pathToFileURL(resolve(root, 'src/core/text.ts')).href
)) as { slugify(text: string): string };

const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8')) as {
  version: string;
};
const commit = execFileSync('git', ['-C', root, 'rev-parse', 'HEAD'], {
  encoding: 'utf8',
}).trim();

const faker = createRockstarFaker({ locale: LOCALE, seed: SEED });

/** Draw until `count` values pass `accept`; rockfaker may repeat a value. */
function drawUnique<T>(
  count: number,
  draw: () => T,
  key: (value: T) => string[],
): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  for (let attempts = 0; out.length < count; attempts++) {
    if (attempts > count * 100) throw new Error('rockfaker ran out of values');
    const value = draw();
    const keys = key(value);
    if (keys.some(k => seen.has(k))) continue;
    keys.forEach(k => seen.add(k));
    out.push(value);
  }
  return out;
}

// Unique first AND last names, so rows sort and read unambiguously.
const people = drawUnique(
  PEOPLE,
  () => ({
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
  }),
  p => [`first:${p.firstName}`, `last:${p.lastName}`],
).map(p => ({
  ...p,
  fullName: `${p.firstName} ${p.lastName}`,
  email: `${slugify(p.firstName)}.${slugify(p.lastName)}@${EMAIL_DOMAIN}`,
}));

const bands = drawUnique(
  BANDS,
  () => faker.industry.band(),
  b => [b.name],
).map(b => ({
  name: b.name,
  genre: b.genre,
  formedYear: b.formedYear,
  city: b.origin.city,
  country: b.origin.country,
}));

const venues = drawUnique(
  VENUES,
  () => faker.industry.venue(),
  v => [v.name],
);

const places = (['studio_house', 'rehearsal_association'] as const).map(
  kind => {
    const place = faker.places.place(kind, { rooms: 1 });
    return {
      name: place.name,
      slug: place.slug,
      kind,
      kindLabel: faker.places.kindLabel(kind),
      city: place.city,
    };
  },
);

const fixture = {
  _meta: {
    source: 'https://github.com/30Blackbirds/rockfaker',
    rockfakerVersion: pkg.version,
    rockfakerCommit: commit,
    seed: SEED,
    locale: LOCALE,
    command: COMMAND,
  },
  people,
  bands,
  venues,
  places,
};

writeFileSync(outPath, `${JSON.stringify(fixture, null, 2)}\n`, 'utf8');
console.log(`Wrote ${outPath} from rockfaker ${pkg.version} (${commit})`);
