// Page metadata for grundtone.dev. ONE source, because the same strings would
// otherwise live in nuxt.config, in two pages and in the GitHub repo fields,
// and drift apart.
//
// 🔴 The copy below is pinned verbatim and reuses the approved hero copy for
// the core claim. Change the approved source first, then these constants.
//
// 🔴 Order of changes: metadata fields first, measure again, and ONLY THEN
// the hero order. If both change at once, a later improvement cannot be
// attributed to either. This module therefore touches NO hero or page text.

/**
 * Sitet er ren SSG (`nuxi generate`), så en canonical kan ikke udledes af
 * runtime-requesten — den ville blive byggemaskinens. Origin skal derfor være
 * eksplicit. Overskrivelig for preview-miljøer, men default er produktionen,
 * fordi en manglende env-var ellers ville udgive canonicals mod localhost.
 */
export const SITE_URL = (
  process.env.NUXT_PUBLIC_SITE_URL ?? 'https://grundtone.dev'
).replace(/\/$/, '');

/** 43 characters, deliberately shorter than the page's own <title>. */
export const OG_TITLE = 'grundtone — change your brand in one place';

/** 148 characters. */
export const OG_DESCRIPTION =
  'Open source design system, Vue/Nuxt-first. Update tokens once — your app and email templates restyle instantly. No rebuild, no drift.';

/**
 * Description for `/studio`.
 *
 * 🔴 DELIBERATELY NOT a translation of `OG_DESCRIPTION`: /studio is a
 * DIFFERENT product (SaaS, visual, no-code) than grundtone itself (an OSS
 * library), so the description says what Studio IS instead of repeating the
 * library's core claim. A translation would give a share card describing the
 * wrong product.
 */
export const OG_DESCRIPTION_STUDIO_DA =
  'grundtone Studio — rediger design-tokens visuelt, uden kode. Opdater ét sted, se ændringen live på tværs af alle dine brands. Bygget på open source grundtone.';

/**
 * 🔴 og:image is DELIBERATELY OMITTED. Only an image concept exists (show the
 * principle: one token value reflected at once in 2-3 visibly different
 * surfaces), not a file, and there is no file in `public/`. An `og:image`
 * pointing at something that does not exist gives a BROKEN card, not a
 * missing one: worse than no tag. Add it when the file exists.
 */

export interface PageSeo {
  /** Rutens sti med foranstillet skråstreg, fx '/studio'. */
  path: string;
  /** Sidens egen OG-titel. Falder tilbage til den site-brede. */
  title?: string;
  /** BCP-47-agtig OG-locale, fx 'da_DK'. */
  locale?: string;
  /** Sidens egen OG-beskrivelse. Falder tilbage til den site-brede. */
  description?: string;
}

/**
 * Canonical + og:url pr. rute, plus valgfri per-side-override af titel/locale.
 *
 * Canonical peger på ruten selv, ikke på forsiden: en canonical der samler
 * alle ruter på ét URL ville bede søgemaskiner om at ignorere undersiderne.
 */
export function pageSeo(opts: PageSeo) {
  // Bemaerk: ingen saerbehandling af '/'. En tidligere version havde
  // `opts.path === '/' ? '/' : opts.path`, som returnerer det samme i BEGGE
  // grene — ren stoej der lignede en kant-haandtering. Fundet ved
  // mutationstest: den mutation OVERLEVEDE, fordi der ikke var nogen gren at
  // aendre. En test kan ikke skelne to grene der goer det samme.
  const url = `${SITE_URL}${opts.path}`;
  return {
    link: [{ rel: 'canonical', href: url }],
    meta: [
      { property: 'og:url', content: url },
      // 🔴 BEGGE kort, ikke kun og:. Maalt i det byggede HTML: saettes kun
      // og:title, beholder twitter:title den site-brede engelske default, og
      // de to kort viser hver sin titel for samme side. Det er ikke synligt i
      // kilden — kun i artefaktet.
      ...(opts.title
        ? [
            { property: 'og:title', content: opts.title },
            { name: 'twitter:title', content: opts.title },
          ]
        : []),
      ...(opts.description
        ? [
            { property: 'og:description', content: opts.description },
            { name: 'twitter:description', content: opts.description },
          ]
        : []),
      ...(opts.locale ? [{ property: 'og:locale', content: opts.locale }] : []),
    ],
  };
}
