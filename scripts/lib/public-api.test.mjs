import { describe, it, expect } from 'vitest';

import {
  auditPackage,
  keyframeNames,
  removedKeyframes,
  exportedNames,
  removedExports,
  removedEntryPoints,
  typeEntries,
} from './public-api.mjs';

// Den ægte sag, målt 2026-08-19: npm's 2.23.3 havde tre komponenter som
// develops 2.24.0 manglede, og version-drift-gaten var grøn under det.
const PUBLISHED = `
export { GTButton } from './atoms/Button';
export { GTHeader } from './molecules/Header';
export { GTFooter } from './molecules/Footer';
export { GTMasonry } from './molecules/Masonry';
export type { ButtonProps } from './atoms/Button';
`;
const NEXT = `
export { GTButton } from './atoms/Button';
export { GTHero } from './molecules/Hero';
export type { ButtonProps } from './atoms/Button';
`;

describe('exportedNames', () => {
  it('læser både value- og type-eksporter', () => {
    expect([...exportedNames(PUBLISHED)].sort()).toEqual([
      'ButtonProps',
      'GTButton',
      'GTFooter',
      'GTHeader',
      'GTMasonry',
    ]);
  });

  it('bruger det EKSPORTEREDE navn ved omdøbning, ikke det interne', () => {
    expect([
      ...exportedNames(`export { internal as GTPublic } from './x';`),
    ]).toEqual(['GTPublic']);
  });

  it('læser også const/function/class/type-erklæringer', () => {
    const s = `export const A = 1; export function B() {} export class C {} export type D = string;`;
    expect([...exportedNames(s)].sort()).toEqual(['A', 'B', 'C', 'D']);
  });
});

describe('removedExports', () => {
  it('finder de tre komponenter et publish ville fjerne', () => {
    expect(removedExports(PUBLISHED, NEXT)).toEqual([
      'GTFooter',
      'GTHeader',
      'GTMasonry',
    ]);
  });

  it('tilføjelser er ikke fjernelser — GTHero må gerne være ny', () => {
    expect(removedExports(NEXT, PUBLISHED)).toEqual(['GTHero']);
    expect(removedExports(PUBLISHED, PUBLISHED)).toEqual([]);
  });

  it('en ERKLÆRET fjernelse er lovlig — det er tavsheden der er problemet', () => {
    expect(
      removedExports(PUBLISHED, NEXT, ['GTFooter', 'GTHeader', 'GTMasonry']),
    ).toEqual([]);
    // men kun den erklærede: de øvrige skal stadig fanges
    expect(removedExports(PUBLISHED, NEXT, ['GTFooter'])).toEqual([
      'GTHeader',
      'GTMasonry',
    ]);
  });
});

describe('type-modifikatoren', () => {
  it('tæller ikke "type" med i navnet — ellers matcher en erklæret fjernelse aldrig', () => {
    expect(
      [...exportedNames(`export { type Foo, Bar } from './x';`)].sort(),
    ).toEqual(['Bar', 'Foo']);
  });

  it('en erklæret fjernelse af en TYPE virker', () => {
    const pub = `export { type Gone, Kept } from './x';`;
    const next = `export { Kept } from './x';`;
    expect(removedExports(pub, next)).toEqual(['Gone']);
    expect(removedExports(pub, next, ['Gone'])).toEqual([]);
  });
});

describe('stjerne-eksporter', () => {
  it('fejler HØJT frem for at tie — en parser der ser 0 navne ville skjule et tab', () => {
    expect(() => exportedNames(`export * from './x';`)).toThrow(
      /stjerne-eksport/,
    );
    expect(() => exportedNames(`export * as ns from './x';`)).toThrow(
      /stjerne-eksport/,
    );
  });

  it('rører ikke almindelige eksporter', () => {
    expect([...exportedNames(`export { A } from './a';`)]).toEqual(['A']);
  });
});

describe('removedEntryPoints — eksport-map-nøgler', () => {
  const pub = {
    exports: { '.': {}, './css': {}, './css/utilities': {}, './scss': {} },
  };
  const next = {
    exports: { '.': {}, './css': {}, './scss': {}, './scss/lib': {} },
  };

  it('finder den nøgle et publish ville fjerne (den ægte sag: ./css/utilities)', () => {
    expect(removedEntryPoints(pub, next)).toEqual(['./css/utilities']);
  });

  it('tilføjelser er ikke fjernelser — en ren overmængde taber intet', () => {
    const udvidet = { exports: { ...pub.exports, './nyt': {} } };
    expect(removedEntryPoints(pub, udvidet)).toEqual([]);
    // og omvendt ER en fjernelse: min første udgave af denne test brugte to
    // sæt der hver havde noget det andet manglede, og forventede [] — den
    // fejlede korrekt. En "tilføjelser tæller ikke"-test skal bruge en REN
    // overmængde, ellers måler den to ting på én gang.
    expect(removedEntryPoints(udvidet, pub)).toEqual(['./nyt']);
  });

  it('ignorerer "." — den findes altid, og dens indhold dækkes af .d.ts-diffen', () => {
    expect(
      removedEntryPoints({ exports: { '.': {} } }, { exports: {} }),
    ).toEqual([]);
  });

  it('en erklæret fjernelse er lovlig', () => {
    expect(removedEntryPoints(pub, next, ['./css/utilities'])).toEqual([]);
  });

  it('tåler en pakke helt uden exports-map', () => {
    expect(removedEntryPoints({}, {})).toEqual([]);
    expect(removedEntryPoints(pub, {})).toEqual([
      './css',
      './css/utilities',
      './scss',
    ]);
  });
});

describe('typeEntries', () => {
  it('finds types in every shape an exports map can have', () => {
    expect(
      typeEntries({
        types: './main.d.ts',
        exports: {
          '.': { types: './index.d.ts', import: './index.js' },
          './browser': { import: { types: './browser.d.mts' } },
          './old': { require: { types: './old.d.ts' } },
          './css': './index.css',
        },
      }),
    ).toEqual({
      '.': './index.d.ts',
      './browser': './browser.d.mts',
      './old': './old.d.ts',
    });
  });

  it('falls back to the top-level field', () => {
    expect(typeEntries({ types: './index.d.ts' })).toEqual({
      '.': './index.d.ts',
    });
    expect(typeEntries({})).toEqual({});
  });
});

describe('auditPackage', () => {
  const pkg = { exports: { '.': './index.js', './browser': './browser.js' } };
  const surface = (types = {}, rest = {}) => ({ pkg, types, ...rest });
  const removed = (published, local, allowedRemovals) =>
    auditPackage({ published, local, allowedRemovals }).removed;

  it('finds nothing when nothing is lost, and says what it compared', () => {
    const same = surface({ '.': 'export { A };' }, { css: '' });
    expect(auditPackage({ published: same, local: same })).toEqual({
      removed: [],
      compared: ['entry points', 'types of .', 'keyframes'],
    });
  });

  it('finds a lost entry point in a package without types', () => {
    expect(removed(surface(), { pkg: { exports: { '.': './x.js' } } })).toEqual(
      ['./browser'],
    );
  });

  it('finds a name lost from the main entry and from a subpath', () => {
    expect(
      removed(
        surface({ '.': 'export { A, B };', './browser': 'export { A, C };' }),
        surface({ '.': 'export { A };', './browser': 'export { A };' }),
      ),
    ).toEqual(['B', './browser: C']);
  });

  it('sees a subpath loss although the main entry still has the name', () => {
    expect(
      removed(
        surface({ '.': 'export { A };', './browser': 'export { A };' }),
        surface({ '.': 'export { A };', './browser': 'export { B };' }),
      ),
    ).toEqual(['./browser: A']);
  });

  it('counts types that are gone altogether as lost', () => {
    expect(removed(surface({ '.': 'export { A };' }), surface())).toEqual([
      'A',
    ]);
  });

  it('counts a stylesheet that is gone as the loss of its keyframes', () => {
    expect(
      removed(surface({}, { css: '@keyframes gt-in {}' }), surface()),
    ).toEqual(['gt-in']);
  });

  it('reports a lost entry point once, not also name by name', () => {
    expect(
      removed(surface({ './browser': 'export { A };' }), {
        pkg: { exports: { '.': './x.js' } },
      }),
    ).toEqual(['./browser']);
  });

  it('accepts what is declared, for every kind of loss', () => {
    expect(
      removed(
        surface({ '.': 'export { A, B };' }, { css: '@keyframes gt-in {}' }),
        { pkg: { exports: {} }, types: { '.': 'export { A };' } },
        ['./browser', 'B', 'gt-in'],
      ),
    ).toEqual([]);
  });
});

describe('removedKeyframes', () => {
  const pub =
    '@keyframes gt-fade-in{}@keyframes gt-spin{}@keyframes toast-enter{}';

  it('finder et gt-keyframe der er væk', () => {
    expect(removedKeyframes(pub, '@keyframes gt-spin{}')).toEqual([
      'gt-fade-in',
    ]);
  });

  // 🔴 De upraefiksede er utilsigtede globale navne fra en aeldre kopi. At gate
  // paa dem ville fastlaase et uheld som en kontrakt.
  it('ignorerer upræfiksede navne', () => {
    expect(
      removedKeyframes(pub, '@keyframes gt-fade-in{}@keyframes gt-spin{}'),
    ).toEqual([]);
  });

  it('respekterer en erklæret fjernelse', () => {
    expect(
      removedKeyframes(pub, '@keyframes gt-spin{}', ['gt-fade-in']),
    ).toEqual([]);
  });

  it('finder intet når intet mangler', () => {
    expect(removedKeyframes(pub, pub)).toEqual([]);
  });

  it('læser navne med bindestreg og understreg', () => {
    expect([...keyframeNames('@keyframes a_b-c{}@keyframes  d {}')]).toEqual([
      'a_b-c',
      'd',
    ]);
  });
});
