# Email

`@grundtone/email` provides framework-agnostic, **token-themed** email building blocks. You author
emails with MJML blocks that read grundtone design tokens; the build step compiles them to
bulletproof, responsive, **CSS-inlined HTML** with <code v-pre>{{handlebars}}</code> placeholders left intact for a
send-time templating layer, plus a plain-text fallback.

The only coupling between grundtone and the email artifact is **token values** from
`@grundtone/core` — there is no Vue or React in the output. Email is just HTML + inlined CSS, themed
by tokens, so grundtone stays multi-framework.

```
@grundtone/core (tokens)
   │  resolveEmailTheme()
   ▼
blocks (token-themed MJML)  →  compile (MJML → inlined HTML)  →  artifact (HTML + text, {{vars}})
                                                                     │
                                       published to CDN ─────────────┤── notifications service fills vars, sends the email
                                       (same pipeline as design tokens)
```

## Install

```bash
pnpm add @grundtone/email
```

## Quick start

```ts
import {
  resolveEmailTheme,
  createBlocks,
  baseLayout,
  compileMjml,
  toPlainText,
} from '@grundtone/email';

const theme = resolveEmailTheme();
const b = createBlocks(theme);

const mjml = baseLayout({
  theme,
  preheader: 'Your sign-in link is ready.',
  content: [
    b.heading({ text: 'Sign in' }),
    b.text({ text: 'Click below to sign in.', size: 'lead' }),
    b.button({ label: 'Sign in', href: '{{url}}' }),
  ].join('\n'),
});

const { html } = await compileMjml(mjml, { validationLevel: 'strict' });
const text = toPlainText(html); // plain-text fallback, {{url}} preserved
```

`html` is bulletproof inlined HTML that still contains <code v-pre>{{url}}</code>. A consumer fills the placeholders
at send time.

## Theming

`resolveEmailTheme(theme?, options?)` projects a grundtone `Theme` into the `EmailTheme` that blocks
read from. With no argument it uses the default light preset. To brand an email, pass a resolved
theme from `createTheme`:

```ts
import { createTheme } from '@grundtone/core';

const branded = createTheme({ light: { primary: '#996600' } });
const theme = resolveEmailTheme(branded.light);
```

Lengths are converted from the token `rem` scale to `px` (Outlook is unreliable with `rem`); the
values still come from tokens. Web fonts default to IBM Plex Sans via `<mj-font>`, with the token
font stack as the fallback for clients that block web fonts.

::: warning GDPR
The default IBM Plex Sans web font is loaded from Google Fonts — email clients that fetch it expose
the recipient's IP to Google. For GDPR-strict deployments, pass a self-hosted alternative via
`webFonts: [...]` or disable web fonts entirely with `webFonts: []` (the fallback stack still covers
every client).
:::

## A window

`window` draws the card as a window: an outline, and a title bar with stripes, a square box and a
centred title. It is the look of [`GTCard`](/vue/card) with `variant="window"`. There are no
pictures in it. A client that drops gradients, such as Outlook on Windows, shows a plain bar.

```ts
await compileTemplate(magicLink, 'en', {
  window: { title: 'Sign in to {{product}}', shadow: true },
});
```

| Option | Type | Notes |
| --- | --- | --- |
| `title` | `string` | May contain <code v-pre>{{placeholders}}</code>. |
| `box` | `boolean?` | The square box at the start of the bar. It is only drawn. Defaults to `true`. |
| `shadow` | `boolean \| string?` | A hard shadow: `true` for the strong border colour, or a colour. Not every client shows it. |

`baseLayout` takes the same option, and a template can have its own `window` for each language. The
title is not in the derived plain text, as the heading says the same.

The outline is the theme's `colors.borderStrong` and `borderWidth.medium`, and the stripes are
`colors.titlebarStripe`. `resolveEmailTheme(theme, { buttonBorder: true })` gives the primary button
the same outline, and `outline` does it for an [infobox](/email/blocks#infobox).

## Dark mode

Without more, an email has one look, and some clients turn its colours around by themselves. Give a
`darkTheme` to choose the dark colours:

```ts
const { light, dark } = createTheme({ light: { primary: '#996600' } });

await compileTemplate(magicLink, 'en', {
  theme: resolveEmailTheme(light),
  darkTheme: resolveEmailTheme(dark),
});
```

Only the colours of `darkTheme` are used: sizes and fonts are those of `theme`. They reach clients
that follow the device, such as Apple Mail, and Outlook on the web and on phones. Gmail has no way to
choose: it shows the light colours, or its own version of them. So check both themes, and do not put
a dark logo on a transparent background.

When the area around the card has a strong colour, set `layout.bodyText` in each theme. It is the
colour of the footer and of a [link below the card](/email/blocks#fallbacklink).

Each part has a class, for styles of your own: `gt-body`, `gt-card`, `gt-heading`, `gt-text`,
`gt-muted`, `gt-link`, `gt-button`, `gt-button-secondary`, `gt-infobox-<tone>`, `gt-infobox-outline`,
`gt-divider`, `gt-fallback-link`, `gt-fallback-link-footer`, `gt-footer`, `gt-cell`, `gt-cell-muted`,
and for a window `gt-window`, `gt-window-bar`, `gt-window-title`, `gt-window-box` and
`gt-window-stripes`.

See [Blocks](/email/blocks) for the building blocks and [Templates](/email/templates) for authoring,
the send-time variable contract, and the CDN publish pipeline.

## Security note

`renderTemplate` HTML-escapes recipient data, which is safe in HTML **text** and quoted
**attribute** contexts. Escaping does **not** validate URL schemes — a value placed in
<code v-pre>href="{{url}}"</code> is emitted verbatim, so `javascript:`/`data:` URLs survive. Pass trusted/validated
URLs for link placeholders; URL-scheme allowlisting belongs at the data boundary (the built-in
templates use system-generated URLs).
