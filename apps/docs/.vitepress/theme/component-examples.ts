import { people } from '../../../../fixtures/rockfaker';

const [one, two, three] = people;

export const componentExamples: Record<string, string> = {
  'c-tabs-underline': `<div class="tabs tabs--underline">
  <div class="tabs__list" role="tablist">
    <button class="tabs__tab tabs__tab--active" role="tab" aria-selected="true">Oversigt</button>
    <button class="tabs__tab" role="tab" aria-selected="false">Detaljer</button>
    <button class="tabs__tab" role="tab" aria-selected="false">Historik</button>
  </div>
  <div class="tabs__panel" role="tabpanel"><p>Oversigt over systemets status.</p></div>
</div>`,

  'c-tabs-segment': `<div class="tabs tabs--segment">
  <div class="tabs__list" role="tablist">
    <button class="tabs__tab tabs__tab--active" role="tab" aria-selected="true">Vue</button>
    <button class="tabs__tab" role="tab" aria-selected="false">Nuxt</button>
    <button class="tabs__tab" role="tab" aria-selected="false">React Native</button>
  </div>
  <div class="tabs__panel" role="tabpanel"><p>Vue 3 komponentbibliotek.</p></div>
</div>`,

  'c-tabs-pill': `<div class="tabs tabs--pill">
  <div class="tabs__list" role="tablist">
    <button class="tabs__tab tabs__tab--active" role="tab" aria-selected="true">Alle</button>
    <button class="tabs__tab" role="tab" aria-selected="false">Atoms</button>
    <button class="tabs__tab" role="tab" aria-selected="false">Molecules</button>
  </div>
  <div class="tabs__panel" role="tabpanel"><p>Viser alle komponenter.</p></div>
</div>`,
  'c-toggle-group': `<fieldset class="toggle-group" role="radiogroup" aria-label="View">
  <label class="toggle-group__option">
    <input class="toggle-group__input" type="radio" name="view" value="list" checked />
    <span>List</span>
  </label>
  <label class="toggle-group__option">
    <input class="toggle-group__input" type="radio" name="view" value="files" />
    <span>Files</span>
  </label>
  <label class="toggle-group__option">
    <input class="toggle-group__input" type="radio" name="view" value="history" />
    <span>History</span>
  </label>
</fieldset>`,

  'c-external-link': `<div class="flex flex-col gap-2">
  <a href="#" class="external-link">Read more on borger.dk</a>
  <a href="#" class="external-link">Self-service guide (pdf)</a>
</div>`,

  'c-function-link': `<div class="flex flex-col gap-2">
  <button type="button" class="function-link"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2"/></svg> Add another person</button>
  <button type="button" class="function-link"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M5 1a2 2 0 0 0-2 2v1h10V3a2 2 0 0 0-2-2zm6 4H5v7a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2z"/></svg> Print receipt</button>
</div>`,

  'c-display-text': `<div class="flex flex-col gap-1">
  <p class="body-text-sm text-secondary">Your tax statement</p>
  <p class="display-text">23,450 kr</p>
</div>`,

  'c-facit': `<div class="flex flex-col gap-1" style="max-width: 280px">
  <div class="flex justify-between body-text"><span>Subtotal</span><span>1,200 kr</span></div>
  <div class="flex justify-between body-text"><span>VAT (25%)</span><span>300 kr</span></div>
  <hr style="margin: var(--space-xs) 0" />
  <div class="flex justify-between body-text"><span>Total</span><span class="facit">1,500 kr</span></div>
</div>`,

  'c-error-text': `<div class="flex flex-col gap-1" style="max-width: 360px">
  <label style="font-size: var(--font-size-lg); font-weight: var(--font-weight-medium)">Email</label>
  <input type="email" value="user@" style="padding: var(--space-sm) var(--space-md); border: 2px solid var(--color-error); border-radius: var(--radius-md); font-size: var(--font-size-base)" />
  <p class="error-text">Please enter a valid email address, e.g. name@example.com</p>
</div>`,

  'c-error-text-required': `<div class="flex flex-col gap-1" style="max-width: 360px">
  <label style="font-size: var(--font-size-lg); font-weight: var(--font-weight-medium)">Phone number</label>
  <input type="tel" style="padding: var(--space-sm) var(--space-md); border: 2px solid var(--color-error); border-radius: var(--radius-md); font-size: var(--font-size-base)" />
  <p class="error-text">Please enter your phone number</p>
</div>`,

  'c-caption': `<figure style="max-width: 360px">
  <div style="width: 100%; aspect-ratio: 16/9; background: var(--color-surface-alt); border-radius: var(--radius-md)"></div>
  <figcaption class="caption" style="margin-top: var(--space-xs)">Grundtone color palette in light and dark mode.</figcaption>
</figure>`,

  'c-body-text': `<div class="flex flex-col gap-2">
  <p class="body-text">Body text — standard (1rem / 16px, normal weight)</p>
  <p class="body-text-sm">Small body text — secondary text (0.875rem / 14px)</p>
  <p class="body-text-bold">Bold body text — emphasized text (1rem / 16px, bold)</p>
</div>`,

  'c-body-text-usage': `<div class="flex flex-col gap-2">
  <p class="body-text">Fill out the form below to create your account. You can always change your details later under <span class="body-text-bold">Settings</span>.</p>
  <p class="body-text-sm text-secondary">All fields marked with * are required.</p>
</div>`,

  'c-help-text': `<div class="flex flex-col gap-1" style="max-width: 360px">
  <label style="font-size: var(--font-size-lg); font-weight: var(--font-weight-medium)">Social security number</label>
  <p class="help-text">We need your social security number to verify your identity.</p>
  <input type="text" placeholder="000000-0000" style="padding: var(--space-sm) var(--space-md); border: 1px solid var(--color-border); border-radius: var(--radius-md); font-size: var(--font-size-base)" />
</div>`,

  'c-help-text-field': `<div class="flex flex-col gap-1" style="max-width: 360px">
  <label style="font-size: var(--font-size-lg); font-weight: var(--font-weight-medium)">Email</label>
  <input type="email" placeholder="you@email.com" style="padding: var(--space-sm) var(--space-md); border: 1px solid var(--color-border); border-radius: var(--radius-md); font-size: var(--font-size-base)" />
  <p class="help-text">We will send a confirmation to this address.</p>
</div>`,

  'c-skip-link': `<div style="position: relative; height: 60px; overflow: hidden; background: var(--color-surface); border-radius: 8px">
  <a href="#" class="skip-link" style="left: 1rem">Skip to content</a>
</div>`,

  'c-prose': `<div class="prose" style="font-size: var(--font-size-sm)">
  <h2 style="margin-top: 0">Heading Level 2</h2>
  <p>Paragraph with <code>inline code</code> and normal text content for demonstration.</p>
  <h3>Heading Level 3</h3>
  <ul>
    <li>First list item</li>
    <li>Second list item</li>
  </ul>
</div>`,

  'c-select-basic': `<div class="input-field" style="max-width: 360px">
  <label class="input-label" for="preview-region">Region <span class="input-label__required">*</span></label>
  <select id="preview-region" class="select select--md" required>
    <option value="" disabled selected>Vælg...</option>
    <option value="hovedstaden">Hovedstaden</option>
    <option value="midtjylland">Midtjylland</option>
    <option value="nordjylland">Nordjylland</option>
    <option value="sjaelland">Sjælland</option>
    <option value="syddanmark">Syddanmark</option>
  </select>
</div>`,

  'c-select-error': `<div class="input-field" style="max-width: 360px">
  <label class="input-label" for="preview-err-sel">Region</label>
  <p id="preview-err-sel-desc" class="input-error" role="alert">Du skal vælge en region</p>
  <select id="preview-err-sel" class="select select--md select--error" aria-invalid="true" aria-describedby="preview-err-sel-desc" required>
    <option value="" disabled selected>Vælg...</option>
    <option value="hovedstaden">Hovedstaden</option>
    <option value="midtjylland">Midtjylland</option>
  </select>
</div>`,

  'c-select-sizes': `<div class="flex flex-col gap-2" style="max-width: 360px">
  <select class="select select--sm">
    <option value="" disabled selected>Small</option>
    <option>Option A</option>
  </select>
  <select class="select select--md">
    <option value="" disabled selected>Medium</option>
    <option>Option A</option>
  </select>
  <select class="select select--lg">
    <option value="" disabled selected>Large</option>
    <option>Option A</option>
  </select>
</div>`,

  'c-accordion-default': `<div class="accordion" role="region" aria-label="FAQ">
  <div class="accordion__item">
    <button class="accordion__header" aria-expanded="false">
      <span class="accordion__icon" aria-hidden="true"></span>
      <span class="accordion__heading">Hvad er design tokens?</span>
    </button>
  </div>
  <div class="accordion__item accordion__item--open">
    <button class="accordion__header" aria-expanded="true">
      <span class="accordion__icon" aria-hidden="true"></span>
      <span class="accordion__heading">Understøtter Grundtone dark mode?</span>
    </button>
    <div class="accordion__panel" role="region">
      <div class="accordion__body">
        <p>Ja — tema-switching sker via CSS custom properties.</p>
      </div>
    </div>
  </div>
</div>`,

  'c-accordion-bordered': `<div class="accordion accordion--bordered" role="region" aria-label="Settings">
  <div class="accordion__item">
    <button class="accordion__header" aria-expanded="false">
      <span class="accordion__icon" aria-hidden="true"></span>
      <span class="accordion__heading">Konfiguration</span>
    </button>
  </div>
  <div class="accordion__item accordion__item--open">
    <button class="accordion__header" aria-expanded="true">
      <span class="accordion__icon" aria-hidden="true"></span>
      <span class="accordion__heading">Prefix-system</span>
    </button>
    <div class="accordion__panel" role="region">
      <div class="accordion__body">
        <p>Alle klasser prefixes med <code>gt-</code> som default.</p>
      </div>
    </div>
  </div>
</div>`,

  'c-accordion-card': `<div class="accordion accordion--card" role="region" aria-label="Platforms">
  <div class="accordion__item accordion__item--open">
    <button class="accordion__header" aria-expanded="true">
      <span class="accordion__icon" aria-hidden="true"></span>
      <span class="accordion__heading">Vue 3</span>
    </button>
    <div class="accordion__panel" role="region">
      <div class="accordion__body">
        <p>Fuld komponentbibliotek med Composition API og TypeScript.</p>
      </div>
    </div>
  </div>
  <div class="accordion__item">
    <button class="accordion__header" aria-expanded="false">
      <span class="accordion__icon" aria-hidden="true"></span>
      <span class="accordion__heading">React Native</span>
    </button>
  </div>
</div>`,

  'c-badge-variants': `<div class="flex flex-wrap items-center gap-2">
  <span class="badge badge--neutral badge--md">Neutral</span>
  <span class="badge badge--info badge--md">Information</span>
  <span class="badge badge--success badge--md">Godkendt</span>
  <span class="badge badge--warning badge--md">Afventer</span>
  <span class="badge badge--error badge--md">Afvist</span>
</div>`,

  'c-badge-outlined': `<div class="flex flex-wrap items-center gap-2">
  <span class="badge badge--neutral badge--outlined badge--md">Draft</span>
  <span class="badge badge--info badge--outlined badge--md">In review</span>
  <span class="badge badge--success badge--outlined badge--md">Published</span>
  <span class="badge badge--warning badge--outlined badge--md">Changed</span>
  <span class="badge badge--error badge--outlined badge--md">Rejected</span>
</div>`,

  'c-badge-dot': `<div class="flex flex-wrap items-center gap-2">
  <span class="badge badge--success badge--md"><span class="badge__dot" aria-hidden="true"></span>Aktiv</span>
  <span class="badge badge--warning badge--md"><span class="badge__dot" aria-hidden="true"></span>Afventer</span>
  <span class="badge badge--error badge--md"><span class="badge__dot" aria-hidden="true"></span>Offline</span>
  <span class="badge badge--neutral badge--md"><span class="badge__dot" aria-hidden="true"></span>Kladde</span>
</div>`,

  'c-badge-sizes': `<div class="flex flex-wrap items-center gap-2">
  <span class="badge badge--info badge--sm">Small</span>
  <span class="badge badge--info badge--md">Medium</span>
  <span class="badge badge--success badge--sm"><span class="badge__dot" aria-hidden="true"></span>Small dot</span>
  <span class="badge badge--success badge--md"><span class="badge__dot" aria-hidden="true"></span>Medium dot</span>
</div>`,

  'c-details-default': `<details class="details details--default">
  <summary class="details__summary">
    <span class="details__arrow" aria-hidden="true"></span>
    What are design tokens?
  </summary>
  <div class="details__content">
    <div class="details__body">
      <p>Design tokens are the smallest building blocks of a design system — named values for colors, spacing, typography, and more.</p>
    </div>
  </div>
</details>`,

  'c-details-subtle': `<details class="details details--subtle">
  <summary class="details__summary">
    <span class="details__arrow" aria-hidden="true"></span>
    Read more about theming
  </summary>
  <div class="details__content">
    <div class="details__body">
      <p>Theme switching happens via CSS custom properties. All colors are defined as semantic tokens.</p>
    </div>
  </div>
</details>`,

  'c-details-card': `<details class="details details--card">
  <summary class="details__summary">
    <span class="details__arrow" aria-hidden="true"></span>
    Do I need @grundtone/core?
  </summary>
  <div class="details__content">
    <div class="details__body">
      <p>Yes — core contains TypeScript types, theme presets, and the icon registry. All other packages depend on core.</p>
    </div>
  </div>
</details>`,

  'c-anchor-links-basic': `<nav class="anchor-links" aria-label="Indholdsfortegnelse">
  <p class="anchor-links__heading">Indhold på siden</p>
  <ol class="anchor-links__list">
    <li class="anchor-links__item">
      <a href="#intro" class="anchor-links__link">Introduktion</a>
    </li>
    <li class="anchor-links__item">
      <a href="#features" class="anchor-links__link">Funktioner</a>
    </li>
    <li class="anchor-links__item">
      <a href="#install" class="anchor-links__link">Installation</a>
    </li>
  </ol>
</nav>`,

  'c-anchor-links-active': `<nav class="anchor-links" aria-label="Indholdsfortegnelse">
  <p class="anchor-links__heading">Indhold på siden</p>
  <ol class="anchor-links__list">
    <li class="anchor-links__item">
      <a href="#intro" class="anchor-links__link">Introduktion</a>
    </li>
    <li class="anchor-links__item">
      <a href="#features" class="anchor-links__link anchor-links__link--active" aria-current="true">Funktioner</a>
    </li>
    <li class="anchor-links__item">
      <a href="#install" class="anchor-links__link">Installation</a>
    </li>
  </ol>
</nav>`,

  'c-cookie-message-basic': `<div class="cookie-message cookie-message--static" role="region" aria-label="Cookiemeddelelse">
  <div class="cookie-message__content">
    <p class="cookie-message__heading">Vi bruger cookies</p>
    <div class="cookie-message__body">
      <p>Vi bruger cookies til at forbedre din oplevelse. <a href="#">Læs mere</a>.</p>
    </div>
    <div class="cookie-message__actions">
      <button type="button" class="gt-btn gt-btn--primary gt-btn--sm">Acceptér</button>
    </div>
  </div>
  <button type="button" class="cookie-message__close" aria-label="Luk">&times;</button>
</div>`,

  'c-cookie-message-actions': `<div class="cookie-message cookie-message--static" role="region" aria-label="Cookiemeddelelse">
  <div class="cookie-message__content">
    <p class="cookie-message__heading">Cookies på dette site</p>
    <div class="cookie-message__body">
      <p>Vi bruger cookies til statistik og personalisering.</p>
    </div>
    <div class="cookie-message__actions">
      <button type="button" class="gt-btn gt-btn--primary gt-btn--sm">Acceptér alle</button>
      <button type="button" class="gt-btn gt-btn--secondary gt-btn--sm">Afvis alle</button>
      <button type="button" class="gt-btn gt-btn--tertiary gt-btn--sm">Cookie-indstillinger</button>
    </div>
  </div>
  <button type="button" class="cookie-message__close" aria-label="Luk">&times;</button>
</div>`,

  'c-cookie-message-static': `<div class="cookie-message cookie-message--static" role="region" aria-label="Cookiemeddelelse">
  <div class="cookie-message__content">
    <div class="cookie-message__body">
      <p>Vi bruger kun funktionelt nødvendige cookies.</p>
    </div>
    <div class="cookie-message__actions">
      <button type="button" class="gt-btn gt-btn--primary gt-btn--sm">OK</button>
    </div>
  </div>
</div>`,

  'c-alert-info': `<div class="alert alert--info" role="status">
  <div class="alert__content">
    <div class="alert__body">
      <p>This is an informational message.</p>
    </div>
  </div>
</div>`,

  'c-alert-success': `<div class="alert alert--success" role="status">
  <div class="alert__content">
    <div class="alert__body">
      <p>Your changes have been saved successfully.</p>
    </div>
  </div>
</div>`,

  'c-alert-warning': `<div class="alert alert--warning" role="status">
  <div class="alert__content">
    <p class="alert__heading">Attention</p>
    <div class="alert__body">
      <p>Your session will expire in 5 minutes.</p>
    </div>
  </div>
</div>`,

  'c-alert-error': `<div class="alert alert--error" role="alert">
  <div class="alert__content">
    <p class="alert__heading">Form errors</p>
    <div class="alert__body">
      <p>Please fix the following errors before submitting.</p>
    </div>
    <div class="alert__footer">
      <p>Fix the errors and try again.</p>
    </div>
  </div>
</div>`,

  'c-card-default': `<article class="card max-w-sm">
  <div class="card__media">
    <div class="w-full h-full bg-surface-alt"></div>
  </div>
  <div class="card__content">
    <span class="card__subheading">Guide</span>
    <h3 class="card__title">Design Tokens</h3>
    <div class="card__body">
      <p>Learn how design tokens power the entire Grundtone system.</p>
    </div>
  </div>
</article>`,

  'c-card-nav': `<a href="#" class="card card--nav max-w-sm">
  <div class="card__content">
    <span class="card__subheading">Documentation</span>
    <h3 class="card__title">Getting Started</h3>
    <div class="card__body">
      <p>Set up Grundtone in your project in under 5 minutes.</p>
    </div>
  </div>
</a>`,

  'c-card-bordered': `<article class="card card--bordered max-w-sm">
  <div class="card__content">
    <h3 class="card__title">Bordered Card</h3>
    <div class="card__body">
      <p>A card with a subtle border instead of elevation.</p>
    </div>
  </div>
</article>`,

  'c-card-window': `<article class="card card--window max-w-sm">
  <div class="card__titlebar">
    <h3 class="card__title">System settings</h3>
    <div class="card__titlebar-actions">
      <button type="button" class="btn btn--sm btn--outlined" aria-label="Close settings">Close</button>
    </div>
  </div>
  <div class="card__content">
    <div class="card__body">
      <p>Title bar, solid border and hard offset shadow — all theme tokens.</p>
    </div>
  </div>
</article>`,

  'c-card-window-close': `<div style="height: 12rem">
  <article class="card card--window card--title-center card--fill max-w-sm">
    <div class="card__titlebar">
      <button type="button" class="card__close card__close--box" aria-label="Close notes"></button>
      <h3 class="card__title">Notes</h3>
    </div>
    <div class="card__content">
      <div class="card__body">The body fills the window, without padding.</div>
    </div>
  </article>
</div>`,

  'c-card-flat': `<article class="card card--flat max-w-sm">
  <div class="card__content">
    <h3 class="card__title">Flat Card</h3>
    <div class="card__body">
      <p>No background, no border — just structure and spacing.</p>
    </div>
  </div>
</article>`,

  'c-card-horizontal': `<article class="card card--horizontal max-w-xl">
  <div class="card__media">
    <div class="w-full h-full aspect-video bg-surface-alt"></div>
  </div>
  <div class="card__content">
    <span class="card__subheading">Feature</span>
    <h3 class="card__title">Horizontal Layout</h3>
    <div class="card__body">
      <p>Image on the left, content on the right.</p>
    </div>
  </div>
</article>`,

  'c-card-with-buttons': `<article class="card max-w-sm">
  <div class="card__media">
    <div class="w-full h-full bg-surface-alt"></div>
  </div>
  <div class="card__content">
    <span class="card__subheading">Course</span>
    <h3 class="card__title">Introduction to Design Tokens</h3>
    <div class="card__body">
      <p>Learn the fundamentals of design tokens and how to apply them.</p>
    </div>
    <div class="card__footer">
      <button type="button" class="gt-btn gt-btn--primary gt-btn--sm">Enrol</button>
      <a href="#" class="gt-btn gt-btn--outlined gt-btn--sm">Read more</a>
    </div>
  </div>
</article>`,

  'c-meta': `<div class="meta text-sm text-secondary">
  <span class="badge badge--info badge--sm">Design</span>
  <time>1 March 2026</time>
  <span>&middot;</span>
  <span>6 min read</span>
</div>`,

  'c-meta-in-card': `<article class="card max-w-sm">
  <div class="card__media">
    <div class="w-full h-full bg-surface-alt"></div>
  </div>
  <div class="card__content">
    <div class="meta text-sm text-secondary">
      <span class="badge badge--info badge--sm">Design</span>
      <time>1 March 2026</time>
      <span>&middot;</span>
      <span>6 min read</span>
    </div>
    <h3 class="card__title">Design Tokens in Practice</h3>
    <div class="card__body">
      <p>How to leverage tokens across platforms.</p>
    </div>
  </div>
</article>`,

  'c-breadcrumb': `<nav aria-label="Breadcrumb">
  <ol class="breadcrumb">
    <li class="breadcrumb__item">
      <a href="#" class="breadcrumb__link">Home</a>
    </li>
    <li class="breadcrumb__item">
      <span class="breadcrumb__separator" aria-hidden="true">/</span>
      <a href="#" class="breadcrumb__link">Blog</a>
    </li>
    <li class="breadcrumb__item">
      <span class="breadcrumb__separator" aria-hidden="true">/</span>
      <span class="breadcrumb__current" aria-current="page">Current Page</span>
    </li>
  </ol>
</nav>`,

  'c-back-link': `<a href="#" class="back-link" style="font-size: var(--font-size-sm); color: var(--color-primary); font-weight: var(--font-weight-medium)">&larr; All posts</a>`,

  'c-lead': `<div>
  <h2 style="font-size: var(--font-size-2xl); font-weight: var(--font-weight-bold); margin: 0 0 var(--space-sm)">Page Title</h2>
  <p class="lead">A short introductory paragraph that sets the context for the content below.</p>
</div>`,

  'c-lead-prose': `<div class="prose">
  <p>This first paragraph is automatically styled as a lead inside .prose — no extra class needed.</p>
  <p>Subsequent paragraphs use the normal body text size and line height.</p>
</div>`,

  'c-header': `<header class="header">
  <a href="#">Brand</a>
  <nav>
    <a href="#">About</a>
    <a href="#">Blog</a>
  </nav>
</header>`,

  'c-footer': `<footer class="footer text-xs text-center">
  <p>&copy; 2026 Example. All rights reserved.</p>
</footer>`,

  'c-date-input-basic': `<div class="input-field" style="max-width: 360px">
  <label class="input-label" id="preview-bday-label">Fødselsdato</label>
  <p class="input-help" id="preview-bday-hint">For eksempel: 27 03 1990</p>
  <div class="date-input" role="group" aria-labelledby="preview-bday-label" aria-describedby="preview-bday-hint">
    <div class="date-input__field">
      <label class="date-input__label" for="preview-bday-day">Dag</label>
      <input id="preview-bday-day" class="input input--md date-input__input--day" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="2" autocomplete="bday-day" />
    </div>
    <div class="date-input__field">
      <label class="date-input__label" for="preview-bday-month">Måned</label>
      <input id="preview-bday-month" class="input input--md date-input__input--month" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="2" autocomplete="bday-month" />
    </div>
    <div class="date-input__field">
      <label class="date-input__label" for="preview-bday-year">År</label>
      <input id="preview-bday-year" class="input input--md date-input__input--year" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="bday-year" />
    </div>
  </div>
</div>`,

  'c-date-input-error': `<div class="input-field" style="max-width: 360px">
  <label class="input-label" id="preview-err-date-label">Startdato</label>
  <p id="preview-err-date-desc" class="input-error" role="alert">Datoen kan ikke være i fremtiden</p>
  <div class="date-input" role="group" aria-labelledby="preview-err-date-label" aria-describedby="preview-err-date-desc">
    <div class="date-input__field">
      <label class="date-input__label" for="preview-err-day">Dag</label>
      <input id="preview-err-day" class="input input--md input--error date-input__input--day" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="2" aria-invalid="true" />
    </div>
    <div class="date-input__field">
      <label class="date-input__label" for="preview-err-month">Måned</label>
      <input id="preview-err-month" class="input input--md input--error date-input__input--month" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="2" aria-invalid="true" />
    </div>
    <div class="date-input__field">
      <label class="date-input__label" for="preview-err-year">År</label>
      <input id="preview-err-year" class="input input--md input--error date-input__input--year" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="4" aria-invalid="true" />
    </div>
  </div>
</div>`,

  'c-spinner-sm': `<div class="flex items-center gap-4" style="font-size: var(--font-size-2xl)">
  <div class="spinner spinner--sm spinner--dark" role="status" aria-live="polite">
    <span class="spinner__circle" aria-hidden="true"></span>
    <span class="sr-only">Indlæser…</span>
  </div>
</div>`,

  'c-spinner-lg': `<div class="flex items-center gap-4">
  <div class="spinner spinner--lg spinner--dark" role="status" aria-live="polite">
    <span class="spinner__circle" aria-hidden="true"></span>
    <span class="sr-only">Indlæser…</span>
  </div>
</div>`,

  'c-search-field': `<form class="search-field search-field--md" role="search" style="max-width: 360px">
  <label for="preview-search" class="sr-only">Søg</label>
  <input id="preview-search" class="search-field__input" type="search" placeholder="Søg..." inputmode="search" />
  <button class="search-field__button" type="submit" aria-label="Søg"><span class="sr-only">Søg</span></button>
</form>`,

  'c-fieldset': `<fieldset class="fieldset" style="max-width: 420px">
  <legend class="fieldset__legend">Leveringsadresse</legend>
  <p class="fieldset__hint">Udfyld din adresse for levering.</p>
  <div class="fieldset__fields">
    <div class="input-field">
      <label class="input-label" for="fs-name">Fulde navn</label>
      <input id="fs-name" class="input input--md" type="text" placeholder="${one.fullName}" />
    </div>
    <div class="input-field">
      <label class="input-label" for="fs-street">Gade</label>
      <input id="fs-street" class="input input--md" type="text" placeholder="Vestergade 1" />
    </div>
    <div class="fieldset__fields--row">
      <div class="input-field">
        <label class="input-label" for="fs-postal">Postnummer</label>
        <input id="fs-postal" class="input input--md" type="text" placeholder="8000" />
      </div>
      <div class="input-field">
        <label class="input-label" for="fs-city">By</label>
        <input id="fs-city" class="input input--md" type="text" placeholder="Aarhus C" />
      </div>
    </div>
  </div>
</fieldset>`,

  'c-fieldset-bordered': `<fieldset class="fieldset fieldset--bordered" style="max-width: 420px">
  <legend class="fieldset__legend">Betalingsoplysninger</legend>
  <div class="fieldset__fields">
    <div class="input-field">
      <label class="input-label" for="fs-card">Kortnummer</label>
      <input id="fs-card" class="input input--md" type="text" placeholder="1234 5678 9012 3456" />
    </div>
    <div class="fieldset__fields--row">
      <div class="input-field">
        <label class="input-label" for="fs-exp">Udløb</label>
        <input id="fs-exp" class="input input--md" type="text" placeholder="MM/ÅÅ" />
      </div>
      <div class="input-field">
        <label class="input-label" for="fs-cvv">CVV</label>
        <input id="fs-cvv" class="input input--md" type="text" placeholder="123" />
      </div>
    </div>
  </div>
</fieldset>`,

  'c-textarea': `<div class="input-field" style="max-width: 360px">
  <label class="input-label" for="preview-textarea">Kommentar</label>
  <p class="input-help">Beskriv din situation</p>
  <textarea id="preview-textarea" class="textarea" rows="3" placeholder="Skriv her..."></textarea>
  <p class="textarea-count">Du har 200 tegn tilbage</p>
</div>`,

  'c-tag': `<div class="flex flex-wrap gap-2">
  <span class="tag tag--md" tabindex="0"><span class="tag__label">Design</span></span>
  <span class="tag tag--md" tabindex="0"><span class="tag__label">Tilgængelighed</span></span>
  <span class="tag tag--md" tabindex="0">
    <span class="tag__label">Vue 3</span>
    <button class="tag__dismiss" aria-label="Fjern Vue 3">&times;</button>
  </span>
  <button type="button" class="tag tag--md tag--selected" aria-pressed="true">
    <span class="tag__label">Aktiv filter</span>
  </button>
</div>`,

  'c-overflow-menu': `<div class="overflow-menu overflow-menu--open" style="min-height: 10rem">
  <button class="overflow-menu__trigger" aria-haspopup="menu" aria-expanded="true">⋯</button>
  <div class="overflow-menu__panel" role="menu" style="display: block">
    <ul class="overflow-menu__list">
      <li class="overflow-menu__item"><button class="overflow-menu__link" role="menuitem">Redigér</button></li>
      <li class="overflow-menu__item"><button class="overflow-menu__link" role="menuitem">Dupliker</button></li>
      <li class="overflow-menu__item"><button class="overflow-menu__link overflow-menu__link--danger" role="menuitem">Slet</button></li>
    </ul>
  </div>
</div>`,

  'c-modal-standard': `<div style="position: relative; height: 14rem; overflow: hidden; background: var(--color-surface-alt); border-radius: var(--radius-md)">
  <div class="modal" style="position: absolute; display: flex">
    <div class="modal__dialog" role="dialog" aria-modal="true" style="max-width: 24rem">
      <div class="modal__header">
        <h3 class="modal__title">Bekræft handling</h3>
        <button class="modal__close" aria-label="Luk">&times;</button>
      </div>
      <div class="modal__body"><p>Er du sikker på at du vil fortsætte?</p></div>
      <div class="modal__footer">
        <button class="gt-btn gt-btn--outlined gt-btn--sm">Annuller</button>
        <button class="gt-btn gt-btn--primary gt-btn--sm">Bekræft</button>
      </div>
    </div>
  </div>
</div>`,

  'c-radio-basic': `<fieldset class="choice-group" role="radiogroup" style="max-width: 360px">
  <legend class="choice-group__legend">Sagen handler om</legend>
  <div class="choice-group__list">
    <label class="choice choice--radio choice--checked">
      <input class="choice__input" type="radio" name="preview-radio" value="a" checked />
      <span class="choice__indicator" aria-hidden="true"></span>
      <span class="choice__body"><span class="choice__label">Ulykkesforsikring</span></span>
    </label>
    <label class="choice choice--radio">
      <input class="choice__input" type="radio" name="preview-radio" value="b" />
      <span class="choice__indicator" aria-hidden="true"></span>
      <span class="choice__body"><span class="choice__label">Erstatningsansvar</span></span>
    </label>
    <label class="choice choice--radio">
      <input class="choice__input" type="radio" name="preview-radio" value="c" />
      <span class="choice__indicator" aria-hidden="true"></span>
      <span class="choice__body"><span class="choice__label">Forsikringsselskab</span></span>
    </label>
  </div>
</fieldset>`,

  'c-checkbox-basic': `<fieldset class="choice-group" style="max-width: 360px">
  <legend class="choice-group__legend">Nationalitet</legend>
  <p class="choice-group__hint">Angiv alle der gælder</p>
  <div class="choice-group__list">
    <label class="choice choice--checkbox choice--checked">
      <input class="choice__input" type="checkbox" name="preview-cb" value="dk" checked />
      <span class="choice__indicator" aria-hidden="true"></span>
      <span class="choice__body"><span class="choice__label">Dansk</span></span>
    </label>
    <label class="choice choice--checkbox">
      <input class="choice__input" type="checkbox" name="preview-cb" value="se" />
      <span class="choice__indicator" aria-hidden="true"></span>
      <span class="choice__body"><span class="choice__label">Svensk</span></span>
    </label>
    <label class="choice choice--checkbox choice--checked">
      <input class="choice__input" type="checkbox" name="preview-cb" value="other" checked />
      <span class="choice__indicator" aria-hidden="true"></span>
      <span class="choice__body"><span class="choice__label">Anden nationalitet</span></span>
    </label>
  </div>
</fieldset>`,

  'c-input-sizes': `<div class="flex flex-col gap-2" style="max-width: 360px">
  <input class="input input--sm" placeholder="Small input" />
  <input class="input input--md" placeholder="Medium input" />
  <input class="input input--lg" placeholder="Large input" />
</div>`,

  'c-input-label': `<div class="input-field" style="max-width: 360px">
  <label class="input-label" for="preview-name">Full name <span class="input-label__required">*</span></label>
  <input id="preview-name" class="input input--md" type="text" placeholder="${one.fullName}" required aria-required="true" />
  <p class="input-help">Enter your full legal name</p>
</div>`,

  'c-input-error': `<div class="input-field" style="max-width: 360px">
  <label class="input-label" for="preview-user">Username</label>
  <input id="preview-user" class="input input--md input--error" type="text" value="admin" aria-invalid="true" aria-describedby="preview-user-err" />
  <p id="preview-user-err" class="input-error" role="alert">Username is already taken</p>
</div>`,

  'c-table-default': `<table class="table">
  <caption class="sr-only">Medarbejdere</caption>
  <thead>
    <tr>
      <th>Navn</th>
      <th>Rolle</th>
      <th class="table__num">Løn</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>${one.fullName}</td><td>Designer</td><td class="table__num">42.000 kr</td></tr>
    <tr><td>${two.fullName}</td><td>Developer</td><td class="table__num">48.000 kr</td></tr>
    <tr><td>${three.fullName}</td><td>Manager</td><td class="table__num">55.000 kr</td></tr>
  </tbody>
</table>`,

  'c-table-borderless': `<table class="table table--borderless">
  <thead>
    <tr><th>Navn</th><th>Email</th></tr>
  </thead>
  <tbody>
    <tr><td>${one.firstName}</td><td>${one.email}</td></tr>
    <tr><td>${two.firstName}</td><td>${two.email}</td></tr>
  </tbody>
</table>`,

  'c-table-zebra': `<table class="table table--zebra">
  <thead>
    <tr><th>Produkt</th><th class="table__num">Pris</th></tr>
  </thead>
  <tbody>
    <tr><td>Widget A</td><td class="table__num">199 kr</td></tr>
    <tr><td>Widget B</td><td class="table__num">249 kr</td></tr>
    <tr><td>Widget C</td><td class="table__num">179 kr</td></tr>
    <tr><td>Widget D</td><td class="table__num">329 kr</td></tr>
  </tbody>
</table>`,

  'c-table-compact': `<table class="table table--compact">
  <thead>
    <tr><th>ID</th><th>Status</th><th>Dato</th></tr>
  </thead>
  <tbody>
    <tr><td>001</td><td>Aktiv</td><td>2026-03-15</td></tr>
    <tr><td>002</td><td>Inaktiv</td><td>2026-03-14</td></tr>
    <tr><td>003</td><td>Aktiv</td><td>2026-03-13</td></tr>
  </tbody>
</table>`,

  'c-table-sortable': `<table class="table" data-sortable>
  <thead>
    <tr>
      <th aria-sort="ascending">
        <button type="button" class="table__sort table__sort--active">Navn <span class="table__sort-icon" aria-hidden="true">▲</span></button>
      </th>
      <th class="table__num">
        <button type="button" class="table__sort">Alder <span class="table__sort-icon" aria-hidden="true">⇅</span></button>
      </th>
    </tr>
  </thead>
  <tbody>
    <tr><td>${one.firstName}</td><td class="table__num">30</td></tr>
    <tr><td>${two.firstName}</td><td class="table__num">25</td></tr>
    <tr><td>${three.firstName}</td><td class="table__num">35</td></tr>
  </tbody>
</table>`,

  'c-table-selectable': `<table class="table" data-selectable>
  <thead>
    <tr>
      <th class="table__select"><input type="checkbox" aria-label="Vælg alle" /></th>
      <th>Navn</th>
      <th>Email</th>
    </tr>
  </thead>
  <tbody>
    <tr><td class="table__select"><input type="checkbox" aria-label="Vælg ${one.firstName}" /></td><td>${one.firstName}</td><td>${one.email}</td></tr>
    <tr class="table__row--selected"><td class="table__select"><input type="checkbox" checked aria-label="Vælg ${two.firstName}" /></td><td>${two.firstName}</td><td>${two.email}</td></tr>
  </tbody>
</table>`,

  'c-table-loading': `<table class="table" aria-busy="true">
  <thead>
    <tr><th>Navn</th><th>Rolle</th><th class="table__num">Løn</th></tr>
  </thead>
  <tbody>
    <tr class="table__row--skeleton" aria-hidden="true"><td><span class="table__skeleton"></span></td><td><span class="table__skeleton"></span></td><td class="table__num"><span class="table__skeleton"></span></td></tr>
    <tr class="table__row--skeleton" aria-hidden="true"><td><span class="table__skeleton"></span></td><td><span class="table__skeleton"></span></td><td class="table__num"><span class="table__skeleton"></span></td></tr>
    <tr class="table__row--skeleton" aria-hidden="true"><td><span class="table__skeleton"></span></td><td><span class="table__skeleton"></span></td><td class="table__num"><span class="table__skeleton"></span></td></tr>
  </tbody>
</table>`,

  'c-table-empty': `<table class="table">
  <thead>
    <tr><th>Navn</th><th>Rolle</th><th class="table__num">Løn</th></tr>
  </thead>
  <tbody>
    <tr class="table__row--empty"><td class="table__empty" colspan="3">
      <div class="empty-state">
        <h3 class="empty-state__title">Ingen medarbejdere endnu</h3>
        <p class="empty-state__text">Inviter den første, så vises de her.</p>
      </div>
    </td></tr>
  </tbody>
</table>`,

  'c-table-responsive': `<div class="table-wrapper table-wrapper--responsive">
  <table class="table">
    <thead>
      <tr><th>Navn</th><th>Rolle</th><th class="table__num">Løn</th></tr>
    </thead>
    <tbody>
      <tr>
        <td data-label="Navn">${one.fullName}</td>
        <td data-label="Rolle">Designer</td>
        <td data-label="Løn" class="table__num">42.000 kr</td>
      </tr>
      <tr>
        <td data-label="Navn">${two.fullName}</td>
        <td data-label="Rolle">Developer</td>
        <td data-label="Løn" class="table__num">48.000 kr</td>
      </tr>
    </tbody>
  </table>
</div>`,

  'c-summary-list-default': `<dl class="summary-list" style="max-width: 480px">
  <div class="summary-list__row">
    <dt class="summary-list__key">Navn</dt>
    <dd class="summary-list__value">${one.fullName}</dd>
    <dd class="summary-list__actions">
      <a href="#" class="summary-list__action">Redigér<span class="sr-only">, navn</span></a>
    </dd>
  </div>
  <div class="summary-list__row">
    <dt class="summary-list__key">Email</dt>
    <dd class="summary-list__value">${one.email}</dd>
    <dd class="summary-list__actions">
      <a href="#" class="summary-list__action">Redigér<span class="sr-only">, email</span></a>
    </dd>
  </div>
  <div class="summary-list__row">
    <dt class="summary-list__key">Adresse</dt>
    <dd class="summary-list__value">Vestergade 1, 8000 Aarhus C</dd>
    <dd class="summary-list__actions">
      <a href="#" class="summary-list__action">Redigér<span class="sr-only">, adresse</span></a>
    </dd>
  </div>
</dl>`,

  'c-summary-list-borderless': `<dl class="summary-list summary-list--borderless" style="max-width: 480px">
  <div class="summary-list__row">
    <dt class="summary-list__key">Ordrenummer</dt>
    <dd class="summary-list__value">2026-0042</dd>
  </div>
  <div class="summary-list__row">
    <dt class="summary-list__key">Dato</dt>
    <dd class="summary-list__value">23. marts 2026</dd>
  </div>
  <div class="summary-list__row">
    <dt class="summary-list__key">Status</dt>
    <dd class="summary-list__value">Sendt</dd>
  </div>
</dl>`,

  'c-summary-list-card': `<div class="summary-card" style="max-width: 480px">
  <div class="summary-card__header">
    <h3 class="summary-card__title">Kontaktoplysninger</h3>
  </div>
  <div class="summary-card__content">
    <dl class="summary-list">
      <div class="summary-list__row">
        <dt class="summary-list__key">Navn</dt>
        <dd class="summary-list__value">${one.fullName}</dd>
        <dd class="summary-list__actions">
          <a href="#" class="summary-list__action">Redigér</a>
        </dd>
      </div>
      <div class="summary-list__row">
        <dt class="summary-list__key">Telefon</dt>
        <dd class="summary-list__value">+45 12 34 56 78</dd>
        <dd class="summary-list__actions">
          <a href="#" class="summary-list__action">Redigér</a>
        </dd>
      </div>
    </dl>
  </div>
</div>`,

  'c-summary-list-readonly': `<dl class="summary-list" style="max-width: 480px">
  <div class="summary-list__row summary-list__row--no-actions">
    <dt class="summary-list__key">CPR</dt>
    <dd class="summary-list__value">010190-1234</dd>
  </div>
  <div class="summary-list__row summary-list__row--no-actions">
    <dt class="summary-list__key">Nationalitet</dt>
    <dd class="summary-list__value">Dansk</dd>
  </div>
  <div class="summary-list__row summary-list__row--no-actions">
    <dt class="summary-list__key">Kommune</dt>
    <dd class="summary-list__value">Aarhus</dd>
  </div>
</dl>`,

  'c-img-fluid': `<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='200'%3E%3Crect fill='%23718096' width='600' height='200'/%3E%3Ctext x='50%25' y='50%25' fill='white' font-size='20' text-anchor='middle' dy='.3em'%3E600 × 200 — img-fluid%3C/text%3E%3C/svg%3E" alt="Responsive placeholder" class="img-fluid" style="max-width: 400px" />`,

  'c-img-thumbnail': `<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23718096' width='200' height='200'/%3E%3Ctext x='50%25' y='50%25' fill='white' font-size='14' text-anchor='middle' dy='.3em'%3EThumbnail%3C/text%3E%3C/svg%3E" alt="Thumbnail" class="img-thumbnail" style="max-width: 150px" />`,

  'c-img-cover': `<div class="flex gap-4">
  <div style="width: 120px; height: 120px; overflow: hidden; border-radius: var(--radius-md)">
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'%3E%3Crect fill='%23718096' width='300' height='200'/%3E%3Ctext x='50%25' y='50%25' fill='white' font-size='14' text-anchor='middle' dy='.3em'%3Eimg-cover%3C/text%3E%3C/svg%3E" alt="Cover" class="img-cover" />
  </div>
  <div style="width: 120px; height: 120px; overflow: hidden; border-radius: var(--radius-md)">
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'%3E%3Crect fill='%23718096' width='300' height='200'/%3E%3Ctext x='50%25' y='50%25' fill='white' font-size='14' text-anchor='middle' dy='.3em'%3Eimg-contain%3C/text%3E%3C/svg%3E" alt="Contain" class="img-contain" />
  </div>
</div>`,

  'c-figure-default': `<figure class="figure" style="max-width: 360px">
  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='300'%3E%3Crect fill='%23718096' width='600' height='300'/%3E%3Ctext x='50%25' y='50%25' fill='white' font-size='18' text-anchor='middle' dy='.3em'%3EBillede%3C/text%3E%3C/svg%3E" alt="Eksempel" class="figure__img" />
  <figcaption class="figure__caption">Grundtone farvepalet i lys og mørk tilstand.</figcaption>
</figure>`,

  'c-figure-end': `<figure class="figure figure--end" style="max-width: 360px">
  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='300'%3E%3Crect fill='%23718096' width='600' height='300'/%3E%3Ctext x='50%25' y='50%25' fill='white' font-size='18' text-anchor='middle' dy='.3em'%3EBillede%3C/text%3E%3C/svg%3E" alt="Eksempel" class="figure__img" />
  <figcaption class="figure__caption">Billedtekst højre-justeret.</figcaption>
</figure>`,

  'c-carousel-default': `<div class="carousel" tabindex="0" aria-label="Eksempel" aria-roledescription="carousel" style="max-width: 480px">
  <div class="carousel__track">
    <div class="carousel__slide carousel__slide--active" role="tabpanel"><div style="background: var(--color-primary); height: 200px; display: flex; align-items: center; justify-content: center; color: #fff; font-size: var(--font-size-xl)">Slide 1</div></div>
    <div class="carousel__slide" role="tabpanel" aria-hidden="true"><div style="background: var(--color-success); height: 200px; display: flex; align-items: center; justify-content: center; color: #fff; font-size: var(--font-size-xl)">Slide 2</div></div>
    <div class="carousel__slide" role="tabpanel" aria-hidden="true"><div style="background: var(--color-warning); height: 200px; display: flex; align-items: center; justify-content: center; color: #fff; font-size: var(--font-size-xl)">Slide 3</div></div>
  </div>
  <button class="carousel__prev" aria-label="Forrige" style="opacity: 1">&#8249;</button>
  <button class="carousel__next" aria-label="Næste" style="opacity: 1">&#8250;</button>
  <div class="carousel__indicators">
    <button class="carousel__indicator carousel__indicator--active" aria-selected="true"></button>
    <button class="carousel__indicator"></button>
    <button class="carousel__indicator"></button>
  </div>
</div>`,

  'c-carousel-fade': `<div class="carousel carousel--fade" tabindex="0" aria-label="Fade eksempel" aria-roledescription="carousel" style="max-width: 480px">
  <div class="carousel__track">
    <div class="carousel__slide carousel__slide--active" role="tabpanel"><div style="background: var(--color-primary); height: 200px; display: flex; align-items: center; justify-content: center; color: #fff">Fade 1</div></div>
    <div class="carousel__slide" role="tabpanel" aria-hidden="true"><div style="background: var(--color-success); height: 200px; display: flex; align-items: center; justify-content: center; color: #fff">Fade 2</div></div>
  </div>
  <div class="carousel__indicators"><button class="carousel__indicator carousel__indicator--active"></button><button class="carousel__indicator"></button></div>
</div>`,

  'c-carousel-caption': `<div class="carousel" tabindex="0" aria-label="Med tekst" aria-roledescription="carousel" style="max-width: 480px">
  <div class="carousel__track">
    <div class="carousel__slide carousel__slide--active" role="tabpanel" style="position: relative">
      <div style="background: var(--color-primary); height: 240px"></div>
      <div class="carousel__caption"><h4 style="margin: 0 0 0.25rem; font-weight: var(--font-weight-semibold)">Første slide</h4><p style="margin: 0">Beskrivende tekst over billedet.</p></div>
    </div>
  </div>
  <button class="carousel__prev" aria-label="Forrige" style="opacity: 1">&#8249;</button>
  <button class="carousel__next" aria-label="Næste" style="opacity: 1">&#8250;</button>
</div>`,

  'c-carousel-autoplay': `<div class="carousel" tabindex="0" data-autoplay data-interval="3000" aria-label="Autoplay" aria-roledescription="carousel" style="max-width: 480px">
  <div class="carousel__track">
    <div class="carousel__slide carousel__slide--active" role="tabpanel"><div style="background: var(--color-success); height: 180px; display: flex; align-items: center; justify-content: center; color: #fff">Auto 1</div></div>
    <div class="carousel__slide" role="tabpanel" aria-hidden="true"><div style="background: var(--color-warning); height: 180px; display: flex; align-items: center; justify-content: center; color: #fff">Auto 2</div></div>
    <div class="carousel__slide" role="tabpanel" aria-hidden="true"><div style="background: var(--color-error); height: 180px; display: flex; align-items: center; justify-content: center; color: #fff">Auto 3</div></div>
  </div>
  <div class="carousel__indicators"><button class="carousel__indicator carousel__indicator--active"></button><button class="carousel__indicator"></button><button class="carousel__indicator"></button></div>
</div>`,

  'c-error-page-404': `<div class="error-page" style="min-height: auto; padding: var(--space-lg)">
  <div class="error-page__illustration" style="max-width: 12rem">
    <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="404">
      <line x1="20" y1="30" x2="220" y2="30" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/>
      <line x1="20" y1="46" x2="220" y2="46" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/>
      <line x1="20" y1="62" x2="220" y2="62" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/>
      <line x1="20" y1="78" x2="220" y2="78" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/>
      <line x1="20" y1="94" x2="220" y2="94" stroke="currentColor" stroke-width="1" stroke-opacity="0.3"/>
      <ellipse cx="120" cy="70" rx="12" ry="9" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3" fill="none" opacity="0.4"/>
      <text x="120" y="76" text-anchor="middle" fill="currentColor" font-size="16" font-weight="600" opacity="0.6">?</text>
    </svg>
  </div>
  <div class="error-page__code" style="font-size: 4rem">404</div>
  <h2 class="error-page__title">Denne side spiller ikke</h2>
  <p class="error-page__description">Vi kunne ikke finde den node, du ledte efter.</p>
  <div class="error-page__actions">
    <a href="#" class="gt-btn gt-btn--primary gt-btn--md">Gå til forsiden</a>
  </div>
</div>`,

  'c-error-page-500': `<div class="error-page" style="min-height: auto; padding: var(--space-lg)">
  <div class="error-page__illustration" style="max-width: 12rem">
    <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="500">
      <line x1="20" y1="30" x2="220" y2="30" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 4" stroke-opacity="0.3"/>
      <line x1="20" y1="46" x2="220" y2="46" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 4" stroke-opacity="0.3"/>
      <line x1="20" y1="62" x2="220" y2="62" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 4" stroke-opacity="0.3"/>
      <line x1="20" y1="78" x2="220" y2="78" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 4" stroke-opacity="0.3"/>
      <line x1="20" y1="94" x2="220" y2="94" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 4" stroke-opacity="0.3"/>
      <path d="M 90 30 L 100 55 L 110 40 L 120 65 L 130 45 L 140 70 L 150 50" stroke="currentColor" stroke-width="2" fill="none" opacity="0.5" stroke-linecap="round"/>
      <text x="120" y="120" text-anchor="middle" fill="currentColor" font-size="11" opacity="0.35">♯ ♭</text>
    </svg>
  </div>
  <div class="error-page__code" style="font-size: 4rem">500</div>
  <h2 class="error-page__title">Noget gik galt i orkestret</h2>
  <p class="error-page__description">En uventet fejl opstod. Vi arbejder på at stemme instrumenterne.</p>
</div>`,

  'c-slider-default': `<div class="slider" style="max-width: 360px">
  <div class="slider__header">
    <label class="slider__label">Volumen</label>
    <span class="slider__value">60</span>
  </div>
  <div class="slider__control">
    <div class="slider__track"></div>
    <div class="slider__range" style="left: 0%; width: 60%"></div>
    <div class="slider__thumb" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="60" aria-label="Volumen" style="left: 60%"></div>
  </div>
</div>`,

  'c-slider-range': `<div class="slider slider--range" data-min="0" data-max="1000" data-step="50" style="max-width: 360px">
  <div class="slider__header">
    <label class="slider__label">Pris (kr)</label>
    <span class="slider__value">200 – 800</span>
  </div>
  <div class="slider__control">
    <div class="slider__track"></div>
    <div class="slider__range" style="left: 20%; width: 60%"></div>
    <div class="slider__thumb" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="800" aria-valuenow="200" aria-label="Pris minimum" style="left: 20%"></div>
    <div class="slider__thumb" role="slider" tabindex="0" aria-valuemin="200" aria-valuemax="1000" aria-valuenow="800" aria-label="Pris maximum" style="left: 80%"></div>
  </div>
</div>`,

  'c-slider-disabled': `<div class="slider slider--disabled" style="max-width: 360px">
  <div class="slider__header">
    <label class="slider__label">Deaktiveret</label>
    <span class="slider__value">40</span>
  </div>
  <div class="slider__control">
    <div class="slider__track"></div>
    <div class="slider__range" style="left: 0%; width: 40%"></div>
    <div class="slider__thumb" role="slider" tabindex="-1" aria-valuemin="0" aria-valuemax="100" aria-valuenow="40" aria-disabled="true" style="left: 40%"></div>
  </div>
</div>`,

  'c-input-states': `<div class="flex flex-col gap-3" style="max-width: 360px">
  <div class="input-field">
    <label class="input-label" for="preview-dis">Disabled</label>
    <input id="preview-dis" class="input input--md" disabled value="Cannot edit" />
  </div>
  <div class="input-field">
    <label class="input-label" for="preview-ro">Readonly</label>
    <input id="preview-ro" class="input input--md" readonly value="Read only value" />
  </div>
</div>`,
};
