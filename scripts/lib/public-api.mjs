import { byName } from './order.mjs';

/**
 * Sammenligner en pakkes offentlige API mellem det UDGIVNE og det vi er ved
 * at udgive.
 *
 * 🔴 Hvorfor filen findes: version-drift-gaten asserterer at develop er
 * NYERE end npm's `latest`. Den er grøn så længe 2.24.0 > 2.23.3 — uanset hvad
 * de to versioner INDEHOLDER. Målt 2026-08-19: npm's 2.23.3 (fra main-æraen)
 * eksporterer GTFooter, GTHeader og GTMasonry, som develops 2.24.0 IKKE har.
 * Et publish fra develop ville altså fjerne tre publicerede komponenter fra
 * konsumenter og levere det som en minor bump — mens gaten sagde ja.
 *
 * Et instrument der måler rækkefølge kan ikke se et tab. Denne måler mængden.
 */

/** Udtrækker eksporterede navne fra en index.ts/d.ts-tekst. */
export function exportedNames(source) {
  const names = new Set();
  // 🔴 `export * from './x'` kan denne parser ikke folde ud — den ser ingen
  // navne og ville rapportere "intet eksporteret", altså TAVS hvor den burde
  // larme. I dag kan det ikke ske: begge sider maales paa byggede .d.ts, og
  // vite-plugin-dts/tsup flader stjerner ud til navngivne eksporter
  // ([review] verificerede: nul forekomster i den genererede dist). Skulle en
  // fremtidig build holde op med at flade dem ud, skal gaten faelde det frem
  // for at blive stille.
  const star = source.match(/^\s*export\s+\*(?:\s+as\s+\w+)?\s+from\s+.*$/m);
  if (star) {
    throw new Error(
      `public-api: kan ikke folde en stjerne-eksport ud: ${star[0].trim()}. ` +
        `Maal paa en bygget .d.ts, hvor den er fladet ud — ellers ville gaten se ` +
        `faerre eksporter end der findes og tie om et reelt tab.`,
    );
  }
  // `export { A, B as C }` og `export type { … }`
  for (const m of source.matchAll(/export\s+(?:type\s+)?\{([^}]*)\}/g)) {
    for (const part of m[1].split(',')) {
      // `type X` og `X as Y`: vi vil have det EKSPORTEREDE navn uden
      // type-modifikatoren. Uden strip'en hedder navnet "type X", og en
      // erklæret fjernelse i .api-removals.json ville aldrig matche — gaten
      // ville blive ved med at fejle på noget der var besluttet. (Målt.)
      const name = part
        .trim()
        .split(/\s+as\s+/)
        .pop()
        ?.trim()
        .replace(/^type\s+/, '');
      if (name) names.add(name);
    }
  }
  // `export const X` / `export function X` / `export class X`
  for (const m of source.matchAll(
    /export\s+(?:declare\s+)?(?:const|function|class|interface|type)\s+([A-Za-z_$][\w$]*)/g,
  )) {
    names.add(m[1]);
  }
  return names;
}

/**
 * Hvilke offentlige navne ville forsvinde ved et publish?
 *
 * `allowedRemovals` er den bevidste udvej: en fjernelse er lovlig, men den
 * skal ERKLÆRES, ikke ske i tavshed. Det er forskellen på en beslutning og
 * et uheld.
 */
export function removedExports(
  publishedSource,
  nextSource,
  allowedRemovals = [],
) {
  const published = exportedNames(publishedSource);
  const next = exportedNames(nextSource);
  const allowed = new Set(allowedRemovals);
  return [...published]
    .filter(n => !next.has(n) && !allowed.has(n))
    .sort(byName);
}

/**
 * Eksport-map-noegler er ogsaa offentligt API — og de er USYNLIGE for en
 * .d.ts-sammenligning.
 *
 * 🔴 Maalt 2026-08-19 ([backstage]s fund): den udgivne @grundtone/vue@2.23.3
 * har `./css/utilities` i sin exports-map; develop har den ikke. En forbruger
 * med `import '@grundtone/vue/css/utilities'` knaekker — og gaten sagde groent,
 * fordi den kun sammenlignede typenavne. Paastanden var "intet offentligt API
 * gaar tabt"; maalingen var "ingen .d.ts-eksport gaar tabt". Afstanden mellem
 * de to var et helt export-map.
 *
 * `.` medregnes ikke: den findes altid, og dens INDHOLD daekkes af
 * .d.ts-sammenligningen.
 */
export function removedEntryPoints(
  publishedPkg,
  nextPkg,
  allowedRemovals = [],
) {
  const keys = pkg =>
    new Set(
      Object.keys(pkg?.exports ?? {}).filter(
        k => k.startsWith('.') && k !== '.',
      ),
    );
  const allowed = new Set(allowedRemovals);
  const next = keys(nextPkg);
  return [...keys(publishedPkg)]
    .filter(k => !next.has(k) && !allowed.has(k))
    .sort(byName);
}

/**
 * The type file of every entry point: `{ '.': 'dist/index.d.ts', … }`.
 *
 * Reads `types` in the exports map, also under `import` or `require`, and falls
 * back to the top-level field for `.`.
 */
export function typeEntries(pkg) {
  const entries = {};
  for (const [entry, target] of Object.entries(pkg?.exports ?? {})) {
    const file =
      target?.types ?? target?.import?.types ?? target?.require?.types;
    if (file) entries[entry] = file;
  }
  const main = pkg?.types ?? pkg?.typings;
  if (main) entries['.'] ??= main;
  return entries;
}

/**
 * Everything public the published package has and the next one would not.
 *
 * `local` and `published` are `{ pkg, types, css }`, with `types` as source text
 * per entry point (see typeEntries). Every kind of loss is always measured
 * here, so no order of checks in the script can skip one: that happened twice,
 * and the gate was green both times. `compared` says what was measured.
 *
 * A name lost from a subpath is reported as `./browser: name`. Types that are
 * gone altogether count as the loss of every name in them.
 */
export function auditPackage({ local, published, allowedRemovals = [] }) {
  const removed = removedEntryPoints(published.pkg, local.pkg, allowedRemovals);
  const compared = ['entry points'];

  const gone = new Set(removedEntryPoints(published.pkg, local.pkg));
  for (const [entry, source] of Object.entries(published.types ?? {})) {
    if (gone.has(entry)) continue; // already reported as a whole
    const names = removedExports(
      source,
      local.types?.[entry] ?? '',
      allowedRemovals,
    );
    removed.push(...names.map(n => (entry === '.' ? n : `${entry}: ${n}`)));
    compared.push(`types of ${entry}`);
  }

  if (published.css != null) {
    removed.push(
      ...removedKeyframes(published.css, local.css ?? '', allowedRemovals),
    );
    compared.push('keyframes');
  }

  return { removed, compared };
}

/**
 * @keyframes-navne i en stylesheet.
 *
 * 🔴 Hvorfor de hoerer til det offentlige API: et keyframe-navn er GLOBALT —
 * CSS har ingen maade at scope det paa. Skriver en forbruger
 * `animation: gt-fade-in …`, er de bundet til navnet, og de kan ikke se
 * forskel paa "dette er en kontrakt" og "dette er implementering".
 *
 * `gt-`-praefikset ER signalet: man praefikser netop for at goere et globalt
 * navn til noget, andre kan bruge. Men et loefte uden en maaling er kun et
 * loefte — og [backstage] stillede det rigtige spoergsmaal: *"det overlever,
 * indtil I omdoeber en keyframe, og ingen gate advarer."* Nu advarer den.
 *
 * Samme klasse som de flyttede filer, [backstage] fandt efter 3.0.0: gaten
 * sammenlignede noegler og typenavne og kunne ikke se noget, forbrugere
 * faktisk laener sig paa.
 */
export function keyframeNames(css) {
  return new Set(
    [...css.matchAll(/@keyframes\s+([a-zA-Z_][\w-]*)/g)].map(m => m[1]),
  );
}

/**
 * Praefiksede keyframes der findes i den UDGIVNE stylesheet og ikke i den nye.
 *
 * Kun `gt-`-praefiksede: de upraefiksede (`spinner-spin`, `toast-enter`) er
 * utilsigtede globale navne fra en aeldre kopi og er ikke en kontrakt, vi har
 * givet. At gate paa dem ville fastlaase et uheld.
 */
export function removedKeyframes(publishedCss, nextCss, allowedRemovals = []) {
  const next = keyframeNames(nextCss);
  const allowed = new Set(allowedRemovals);
  return [...keyframeNames(publishedCss)]
    .filter(n => n.startsWith('gt-') && !next.has(n) && !allowed.has(n))
    .sort(byName);
}
