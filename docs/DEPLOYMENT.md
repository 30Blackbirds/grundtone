# Deployment Guide

This guide covers how to deploy and publish the Grundtone Design System across different
environments and platforms.

## 📦 Package Publishing

### NPM Publishing Workflow

Grundtone uses automated publishing via GitHub Actions and Changesets. Here's how it works:

#### Automated Release Process

1. **Create a changeset** when making changes:

```bash
# Make your code changes
git add .

# Create a changeset (interactive prompt)
pnpm changeset
# or
pnpm changeset:add
```

The changeset prompt will ask you to:

- Select which packages have changed
- Choose version bump type (major/minor/patch)
- Write a summary of the changes (becomes the changelog entry)

2. **Commit the changeset**:

```bash
git commit -m "feat(ui): add new Button component variant"
git push origin main
```

3. **Changesets analyzes version bumps**:

   - `patch` → Patch version (0.1.0 → 0.1.1) - Bug fixes
   - `minor` → Minor version (0.1.0 → 0.2.0) - New features
   - `major` → Major version (0.1.0 → 1.0.0) - Breaking changes

4. **GitHub Actions workflow** (`.github/workflows/release.yml`) automatically:

   - Detects changesets on push to `main` branch (the default/release branch)
   - Creates/updates a "Version Packages" PR
   - Generates CHANGELOGs with GitHub integration:
     - Links to commits and pull requests
     - Credits to all contributors
     - Full git history integration
   - Consumes changesets and updates versions

5. **Review the Version Packages PR** to verify:

   - Version bumps are correct
   - Changelogs include all changes
   - No unintended packages are being published

6. **Merge the Version Packages PR** to trigger:
   - Automated build of all packages
   - Publishing to NPM registry
   - Git tags for each released version

#### Manual Release Process

If you need to publish manually (emergency use only):

```bash
# 1. Ensure everything is built and tested
pnpm build:packages
pnpm test
pnpm typecheck
pnpm lint

# 2. Create a changeset for your changes
pnpm changeset

# 3. Check what will be published
pnpm changeset:status

# 4. Update versions (consumes all changesets and updates lockfile)
pnpm version-packages

# 5. Commit the version changes
git add .
git commit -m "chore(release): version packages"

# 6. Publish to npm (CI uses OIDC trusted publishing — no token;
#    local manual publish requires an npm login with publish rights)
pnpm release

# 7. Push changes and tags
git push --follow-tags
```

#### Checking Release Status

Before publishing, verify what changes will be released:

```bash
# See detailed status of pending changesets
pnpm changeset:status

# Output shows:
# - Which packages will be published
# - What version bumps will occur
# - Which changesets are pending
```

#### Snapshot Releases

For testing pre-release versions without affecting published versions:

```bash
# Create and publish snapshot versions
pnpm release:snapshot

# Generates versions like: 0.0.0-snapshot-20231231120000
# Published with @snapshot tag on NPM
# Useful for testing in other projects before official release
```

Install snapshot versions in consuming projects:

```bash
npm install @grundtone/vue@snapshot
```

### Package Configuration

Each package is configured for optimal distribution:

```json
{
  "name": "@grundtone/vue",
  "version": "0.1.0",
  "type": "module",
  "main": "./dist/index.umd.cjs",
  "module": "./dist/index.js",
  "types": "./dist/types/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/types/index.d.ts",
      "import": "./dist/index.js",
      "require": "./dist/index.umd.cjs"
    },
    "./dist/style.css": "./dist/index.css"
  },
  "files": ["dist"],
  "sideEffects": false,
  "publishConfig": {
    "access": "public"
  }
}
```

**Key points**:

- **Dual format**: ESM and CommonJS for maximum compatibility
- **Type declarations**: Generated TypeScript definitions
- **Tree-shaking**: `sideEffects: false` enables optimization
- **CSS exports**: Separate CSS imports available

## 🏗️ Application Integration

### Vue 3 Applications

#### Installation

```bash
npm install @grundtone/vue @grundtone/design-system
# or
pnpm add @grundtone/vue @grundtone/design-system
```

#### Global Setup

```typescript
// main.ts
import { createApp } from 'vue';
import '@grundtone/vue/dist/style.css';
import App from './App.vue';

createApp(App).mount('#app');
```

#### Component-level Usage

```vue
<script setup lang="ts">
  import { GTButton } from '@grundtone/vue';
</script>

<template>
  <GTButton variant="primary" size="lg"> Click me </GTButton>
</template>

<style lang="scss">
  @use '@grundtone/design-system' as tokens;

  .custom-component {
    color: tokens.color('primary');
    padding: tokens.units(2);
  }
</style>
```

### Nuxt 3 Applications

#### Module Installation

```bash
npm install @grundtone/nuxt
```

#### Configuration

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@grundtone/nuxt'],

  // Optional: Configure module options
  grundtone: {
    // Auto-import components (default: true)
    components: true,

    // Auto-import composables (default: true)
    composables: true,

    // Include CSS (default: true)
    css: true,

    // Prefix for auto-imported components (default: 'Grundtone')
    prefix: 'Grundtone',
  },
});
```

#### Usage in Nuxt

```vue
<script setup lang="ts">
  // Composables are auto-imported
  const { isOpen, toggle } = useToggle();
</script>

<template>
  <!-- Components are auto-imported with prefix -->
  <GrundtoneButton @click="toggle">
    {{ isOpen ? 'Close' : 'Open' }}
  </GrundtoneButton>

  <GrundtoneModal :show="isOpen">
    <p>Modal content</p>
  </GrundtoneModal>
</template>
```

### Server-Side Rendering (SSR)

The design system is fully compatible with SSR:

#### Vue SSR

```typescript
// entry-server.js
import { createSSRApp } from 'vue';
import Grundtone from '@grundtone/vue';
import App from './App.vue';

export function createApp() {
  const app = createSSRApp(App);
  app.use(Grundtone);
  return { app };
}
```

#### Nuxt 3 (Built-in SSR)

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@grundtone/nuxt'],
  ssr: true, // Default in Nuxt 3
});
```

### Build Integration

#### Vite Configuration

```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use '@grundtone/design-system' as tokens;`,
      },
    },
  },
  build: {
    rollupOptions: {
      external: ['vue'],
      output: {
        globals: {
          vue: 'Vue',
        },
      },
    },
  },
});
```

#### Webpack Configuration

```javascript
// webpack.config.js
module.exports = {
  resolve: {
    alias: {
      '@grundtone': path.resolve(__dirname, 'node_modules/@grundtone'),
    },
  },
  module: {
    rules: [
      {
        test: /\.scss$/,
        use: [
          'vue-style-loader',
          'css-loader',
          {
            loader: 'sass-loader',
            options: {
              additionalData: `@use '@grundtone/design-system' as tokens;`,
            },
          },
        ],
      },
    ],
  },
};
```

## 🐳 Docker Deployment

### Dockerfile Example

```dockerfile
# Build stage
FROM node:20-alpine AS builder

# Enable pnpm
RUN corepack enable

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml ./
COPY pnpm-workspace.yaml ./
COPY packages/ ./packages/

# Install dependencies
RUN pnpm install --frozen-lockfile

# Build packages
RUN pnpm build

# Production stage
FROM nginx:alpine

# Copy built documentation
COPY --from=builder /app/apps/docs/.vitepress/dist /usr/share/nginx/html

# Copy nginx config
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### nginx.conf

```nginx
events {
    worker_connections 1024;
}

http {
    include       /etc/nginx/mime.types;
    default_type  application/octet-stream;

    server {
        listen 80;
        server_name _;

        location / {
            root   /usr/share/nginx/html;
            index  index.html index.htm;
            try_files $uri $uri/ /index.html;
        }

        # Cache static assets
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }
}
```

### Docker Compose

```yaml
# docker-compose.yml
version: '3.8'

services:
  grundtone-docs:
    build: .
    ports:
      - '3000:80'
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

## 🚀 CI/CD Pipeline

### GitHub Actions Workflow

Complete CI/CD pipeline example:

```yaml
# .github/workflows/ci.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

env:
  NODE_VERSION: '20'
  PNPM_VERSION: '10.14.0'

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: ${{ env.NODE_VERSION }}

      - name: Setup pnpm
        run: corepack enable

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Run linting
        run: pnpm lint

      - name: Run type checking
        run: pnpm typecheck

      - name: Run tests
        run: pnpm test

      - name: Build packages
        run: pnpm build

  release:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
        with:
          token: ${{ secrets.GITHUB_TOKEN }}

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: ${{ env.NODE_VERSION }}
          registry-url: 'https://registry.npmjs.org'

      - name: Setup pnpm
        run: corepack enable

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Build packages
        run: pnpm build

      # npm publish runs via OIDC trusted publishing: the job has
      # `permissions: id-token: write` and deliberately NO NPM_TOKEN — an empty
      # NODE_AUTH_TOKEN would short-circuit npm to ENEEDAUTH. See the real
      # workflow in .github/workflows/release.yml.
      - name: Release
        run: pnpm release
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

## 🔐 Security Considerations

### npm Trusted Publishing (OIDC)

CI publishes without any long-lived npm token: the npm org's trusted-publisher configuration
authorises the `release.yml` workflow directly via GitHub OIDC.

1. **No `NPM_TOKEN` secret exists** — do not add one; an empty `NODE_AUTH_TOKEN` makes npm fail with
   a misleading `ENEEDAUTH`
2. **Per-package config**: each published package needs a trusted-publisher entry on npmjs.com with
   repository `30Blackbirds/grundtone`, workflow `release.yml` and environment `npmjs-publish` — and
   note that a package's FIRST publish cannot use OIDC (bootstrap with a granular token once)
3. **Provenance**: publishes run with `--provenance` where enabled

### Release workflow jobs

`release.yml` grants nothing at workflow level (`permissions: {}`); each job gets only what it uses,
and each runs in a GitHub environment whose deployment branch policy allows `main` only:

| Job         | Environment     | Permissions                                                  | Secrets                     |
| ----------- | --------------- | ------------------------------------------------------------ | --------------------------- |
| `docs`      | `docs-deploy`   | `contents: read`                                             | `BUNNY_DOCS_STORAGE_*`      |
| `release`   | `npmjs-publish` | `contents: write`, `pull-requests: write`, `id-token: write` | none besides `GITHUB_TOKEN` |
| `email-cdn` | `email-deploy`  | `contents: read`                                             | `BUNNY_EMAIL_STORAGE_*`     |

The npm publish job never sees a Bunny key, and neither Bunny job can mint an npm OIDC token.

The docs and the website are uploaded by the same code, `scripts/lib/bunny-site.mjs`. Each app's
`scripts/publish-bunny.ts` only says which folder goes to which storage zone, and fails when a
secret is missing. `email-cdn` runs only when `@grundtone/email` was among the packages the
`release` job published.

### Publish gates are part of the publish command

`changesets/action` runs its `publish-script` input, `pnpm release`, only in the run that publishes.
The gates are chained into that command:

```text
release       = pnpm build:packages && pnpm release:gates && changeset publish
release:gates = osv-scanner && assert-osv-ignores-expire.py
                && assert-release-invariants.mjs && assert-no-downgrade-publish.mjs
                && assert-no-public-api-loss.mjs && assert-license-shipped.mjs
```

So the gates run exactly when a publish can happen and always before it. With pending changesets the
command never runs, and a gate can no longer block the Version Packages PR that would fix what it
complains about. The downgrade gate measures the tree `changeset version` produced (the versions
being published) and throws when npm cannot be reached. The API gate compares each built package
with the one on npm and stops when an entry point, an exported name or a `gt-` keyframe is gone. To
remove one on purpose, declare it in `.api-removals.json` and release a major. A missing
`osv-scanner` binary stops the chain before anything is published.

The workflow only installs the scanner (checksum-verified); pull requests and pushes to `main` keep
their own vuln-scan reader in `osv-scanner.yml`. `scripts/lib/release-workflow.test.mjs` checks the
wiring: the publish-script input is exactly `pnpm release`, gates come before `changeset publish`,
every link is `&&`, and nothing in the job continues on error. It also reads `changesets/action`'s
contract for the pinned SHA: every `with:` key must be an input and every
`steps.changesets.outputs.*` an output of that commit's `action.yml`. The runner only warns about an
undeclared input, and v2 renamed both inputs and outputs, so a pin bump that keeps the v1 names
would otherwise pass while the action ignores `pnpm release`.

### How the job knows what was published

`changeset publish` writes each published package to the file named in `CHANGESETS_OUTPUT`, and
`changesets/action` v2 turns that file into its `published` and `published-packages` outputs. Two
things depend on them:

- `assert-release-published.mjs` reads every named package back from npm. npm can show a new version
  many minutes after the publish, so it waits up to 20 minutes before the job fails.
- `email-cdn` runs when `@grundtone/email` is in the list.
- `github-releases` creates a GitHub release for each package in the list, with the text from its
  `CHANGELOG.md`. `@grundtone/vue` is the one marked as latest. Run the job again if it fails: the
  releases that exist are left alone.

Keep the action and `@changesets/cli` on matching majors (action v2 with cli v3). Action v1 looks
for `New tag:` lines that cli v3 does not print, and then reports `published: false` after a
successful publish. The action creates no GitHub releases, because our changelog headings carry a
date and it looks for the version alone; the `github-releases` job does it instead. The step after
the action pushes the tags.

### Package Security

```json
{
  "publishConfig": {
    "access": "public",
    "registry": "https://registry.npmjs.org/"
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/your-org/grundtone.git"
  }
}
```

### Content Security Policy

For documentation deployments, configure CSP headers as needed for your hosting platform.

## 📊 Monitoring and Analytics

### Bundle Analysis

Monitor bundle sizes and performance:

```bash
# Install bundle analyzer
pnpm add -D vite-bundle-analyzer

# Analyze bundles
pnpm build
npx vite-bundle-analyzer packages/vue/dist
```

### Performance Monitoring

Track key metrics:

- **Bundle size**: Keep under reasonable limits
- **Load time**: Monitor initial page load
- **Tree-shaking**: Verify unused code elimination
- **Cache hit rates**: Optimize for CDN caching

### Usage Analytics

For documentation sites, consider adding analytics via your hosting platform or by injecting
tracking scripts.

## 🏆 Best Practices

### Release Strategy

1. **Feature branches** → **main**
2. **Semantic versioning** with conventional commits
3. **Automated testing** before releases
4. **Staged rollouts** for major changes
5. **Rollback plans** for critical issues

### Documentation Deployment

1. **Version documentation** with code releases
2. **Migration guides** for breaking changes
3. **Changelog maintenance** with auto-generation
4. **API documentation** synchronized with code

### Performance Optimization

1. **Tree-shaking** enabled in all packages
2. **Code splitting** for large components
3. **CSS optimization** with critical path extraction
4. **CDN deployment** for static assets
5. **Compression** (gzip/brotli) enabled

---

This deployment guide ensures your Grundtone design system reaches developers efficiently and
reliably across all platforms and environments. 🚀
