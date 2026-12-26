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

/** The picture on share cards, 1200 by 630 pixels, in `public/`. */
export const OG_IMAGE = `${SITE_URL}/og.png`;
export const OG_IMAGE_ALT = 'grundtone, a part of 30blackbirds';

/** What a search result shows for the front page. */
export const HOME_TITLE =
  'grundtone – open source design system for Vue and Nuxt';
export const HOME_DESCRIPTION =
  'Accessible Vue and Nuxt components, design tokens, icons and email blocks in one theme. Change your brand while the app runs, without a rebuild. MIT license.';

/** The pages about one subject each. */
export const VUE_TITLE = 'Vue design system and component library – grundtone';
export const VUE_DESCRIPTION =
  'Open source Vue 3 components for forms, tables, navigation and dialogs, on one set of design tokens. Try them live and change the theme without a rebuild.';
export const NUXT_TITLE = 'Nuxt design system module – grundtone';
export const NUXT_DESCRIPTION =
  'Add one module to Nuxt and get accessible components, composables, styles and fonts without imports. Server rendered, with light and dark mode. MIT license.';
export const THEMES_TITLE = 'Runtime theming with CSS variables – grundtone';
export const THEMES_DESCRIPTION =
  'Change the colours, fonts and corners of a Vue app while it runs. Build a theme, see which design tokens it changes, and copy the code. No rebuild.';

/** Who and what the site is about, as schema.org data for search engines. */
export function homeStructuredData(): string {
  const publisher = {
    '@type': 'Organization',
    name: '30blackbirds',
    url: 'https://github.com/30Blackbirds',
  };
  const url = `${SITE_URL}/`;
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', name: 'grundtone', url, publisher },
      {
        '@type': 'SoftwareSourceCode',
        name: 'grundtone',
        description: HOME_DESCRIPTION,
        url,
        codeRepository: 'https://github.com/30Blackbirds/grundtone',
        license: 'https://opensource.org/license/mit',
        programmingLanguage: ['TypeScript', 'Vue', 'SCSS'],
        author: publisher,
      },
    ],
  });
}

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
            // Without this one the search result keeps the front page's text.
            { name: 'description', content: opts.description },
            { property: 'og:description', content: opts.description },
            { name: 'twitter:description', content: opts.description },
          ]
        : []),
      ...(opts.locale ? [{ property: 'og:locale', content: opts.locale }] : []),
    ],
  };
}
