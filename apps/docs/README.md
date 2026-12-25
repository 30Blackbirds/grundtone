# @grundtone/docs

Documentation site for the [Grundtone](https://docs.grundtone.dev) design system, built with VitePress.

## Development

```bash
# From the monorepo root
pnpm docs:dev       # Start dev server
pnpm docs:build     # Build for production
pnpm docs:preview   # Preview production build
```

## Structure

```
docs/
├── index.md                    # Homepage
├── guide/
│   ├── welcome.md              # Introduction
│   ├── installation.md         # Setup for Vue, Nuxt, RN, plain HTML
│   ├── theme-configuration.md  # Color system and customization
│   └── package-architecture.md # Package structure
├── web/                        # Web token docs (colors, layout, typography, ...)
├── react-native/               # React Native token docs
└── changelog.md                # Release history
```

## Search engines and share cards

`.vitepress/seo.ts` gives every page its own title, description, canonical address, share card and
structured data. The build also writes `sitemap.xml` and `llms.txt`.

- The description is the first paragraph on the page. If that says too little, or the same as another
  page, write a `description` in the frontmatter. `seo.test.ts` fails when two pages share a title or
  a description.
- A new section needs a line in `SECTIONS`.
- `public/og.png` (1200 by 630) is the picture on share cards.

The logos in `public/` are copies of the ones in `packages/core/assets`.

## Deployment

The site is deployed to [docs.grundtone.dev](https://docs.grundtone.dev).
