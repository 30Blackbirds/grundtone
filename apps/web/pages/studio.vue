<script setup lang="ts">
  import { OG_DESCRIPTION_STUDIO_DA, pageSeo } from '../lib/seo';
  // studio.grundtone.com: the tier/upgrade page (part of the grundtone house,
  // not a free-floating brand). No prices (not set), only the "per brand, not
  // per user" principle and an early access CTA.
  //
  // The early access CTA is a mailto until a waitlist endpoint exists.
  // hello@grundtone.com is fully live (MX, SPF/DKIM/DMARC and domain
  // verification are in place). We use the brand domain's address.
  useHead({
    title: 'grundtone Studio — dit brand, overalt, uden at røre koden',
    // The site-wide lang is "en" (nuxt.config), but this page stays Danish
    // until English canonical copy exists; without the override, screen
    // readers would read Danish text with an English voice.
    htmlAttrs: { lang: 'da' },
    // og:title reuses the page's OWN approved title instead of the site-wide
    // English one: the card must match what the visitor lands on.
    //
    // og:description is also the page's own, deliberately not a translation
    // of the apex text: Studio is a different product than the library.
    ...pageSeo({
      path: '/studio',
      title: 'grundtone Studio — dit brand, overalt, uden at røre koden',
      description: OG_DESCRIPTION_STUDIO_DA,
      locale: 'da_DK',
    }),
  });

  const EARLY_ACCESS_MAILTO =
    'mailto:hello@grundtone.com?subject=Tidlig%20adgang%20til%20grundtone%20Studio';
</script>

<template>
  <div>
    <!-- GTHero (#128) — landing.css' lokale .hero-styles er fjernet; begge
         sider konsumerer nu samme organism. Dansk copy her består indtil
         engelsk kanon for /studio foreligger. -->
    <GTHero
      title="Dit brand, overalt — uden at røre koden."
      subtitle="Skift farver, typografi og logo på tværs af web, app og email i ét visuelt interface. Live på sekunder. Per brand, ikke per bruger."
      align="center"
      background="gradient-mesh"
    >
      <template #eyebrow>
        <GTTag label="En del af grundtone open source" />
      </template>
      <template #actions>
        <GTButton
          as="a"
          :href="EARLY_ACCESS_MAILTO"
          variant="primary"
          size="lg"
        >
          Få tidlig adgang →
        </GTButton>
      </template>
    </GTHero>

    <section class="section" aria-labelledby="problem-heading">
      <h2 id="problem-heading" class="visually-hidden">Problemet</h2>
      <p class="section__statement">
        Et logo-skift plejede at betyde en sprint med din udvikler.<br />
        Nu tager det et minut.
      </p>
    </section>

    <section class="section" aria-labelledby="demo-heading">
      <h2 id="demo-heading">Sådan virker det</h2>
      <p class="section__lead">
        Træk i en farveskyder — se komponenterne opdatere live. Publicér — og
        det rammer web, app og email-skabeloner på én gang.
      </p>
      <!-- Demo section: an interactive demo/screencast is still to come. The
           placeholder keeps the layout honest until then. -->
      <div
        class="demo-placeholder"
        role="img"
        aria-label="Demo af token-editoren — på vej"
      >
        <p>Editor-demo på vej</p>
      </div>
    </section>

    <section class="section" aria-labelledby="who-heading">
      <h2 id="who-heading">Hvem er det til?</h2>
      <div class="cards">
        <GTCard title="Bureauer">
          Én klient, ét brand. Slip for at vente på dev.
        </GTCard>
        <GTCard title="SaaS der white-labeler">
          Per-tenant brand ud af kassen — umuligt at bygge med build-time
          theming.
        </GTCard>
        <GTCard title="Produktteams">
          Design-beslutninger ét sted. Ingen token-drift på tværs af kodebaser.
        </GTCard>
      </div>
    </section>

    <section class="section section--pricing" aria-labelledby="pricing-heading">
      <h2 id="pricing-heading">Prisprincippet</h2>
      <p class="section__statement">
        Vi priser <strong>per aktivt brand</strong> — ikke per bruger, ikke per
        seat.
      </p>
      <p class="section__lead">
        Har du 8 klienter, betaler du for 8 brands — uanset hvor mange på dit
        team der arbejder i dem.
      </p>
      <!-- Priserne er LÅSTE (Beslutning AI) og spejler landing-page-v2-
           forlægget. Teksten her sagde tidligere "annonceres ved launch" —
           en side der modsiger en låst beslutning er værre end ingen tal. -->
      <div class="section__grid" role="list" aria-label="Prisplaner">
        <GTCard role="listitem" title="Free — €0">
          2 projekter. Kom i gang, ingen kort.
        </GTCard>
        <GTCard role="listitem" title="Solo — 29 €/md">
          3 brands (hård grænse).
        </GTCard>
        <GTCard role="listitem" title="Studio — 59 €/md">
          10 brands, +8 € pr. ekstra.
        </GTCard>
        <GTCard role="listitem" title="Scale — 179 €/md">
          50 brands, +5 € pr. ekstra.
        </GTCard>
        <GTCard role="listitem" title="Enterprise — kontakt os">
          SSO/SCIM, ubegrænsede brands.
        </GTCard>
      </div>
      <!-- 🔴 The guarantee wording is CANONICAL (taken from the subscription
           terms annex) and deliberately narrower than or equal to §6, never
           broader.
           Three parts must not be dropped individually: (1) "your plan": the
           guarantee is bound to the PLAN, not the account; a plan change
           starts a new period at the daily rate. (2) "your first paid
           period": the start point; the sign-up moment is NOT the same
           (trial period, mid-month, delayed first payment). (3) The
           reference to §6. NEVER edit this text freely; copy it from the
           annex. -->
      <p class="section__lead">
        <strong>Intro-pris-garanti:</strong> tegner du en betalt plan nu, stiger
        prisen på <strong>din plan</strong> ikke i
        <strong>12 måneder regnet fra din første betalte periode</strong>.
        Betingelserne står i abonnementsvilkårenes §6.
      </p>
      <p class="section__lead">
        Alle priser er ekskl. moms. Den gældende prisside er
        <a href="https://studio.grundtone.com/plans"
          >studio.grundtone.com/plans</a
        >
        — den er en del af aftalen (vilkårenes §4.1); denne side er en oversigt.
      </p>
      <GTButton as="a" :href="EARLY_ACCESS_MAILTO" variant="primary" size="lg">
        Få tidlig adgang →
      </GTButton>
    </section>
  </div>
</template>
