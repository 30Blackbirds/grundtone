/**
 * Publishes the built docs (`.vitepress/dist/`) to Bunny Edge Storage. See
 * scripts/lib/bunny-site.mjs for how.
 *
 * Requires BUNNY_DOCS_STORAGE_ZONE and BUNNY_DOCS_STORAGE_API_KEY, and fails without
 * them. Optional: BUNNY_DOCS_STORAGE_REGION, BUNNY_DOCS_STORAGE_PATH_PREFIX, and
 * SENTRY_DSN for error reports.
 */
import { fileURLToPath } from 'node:url';
import * as Sentry from '@sentry/node';
import { publishSite } from '../../../scripts/lib/bunny-site.mjs';

await publishSite(
  {
    name: 'docs.grundtone.dev',
    packageName: '@grundtone/docs',
    dist: fileURLToPath(new URL('../.vitepress/dist', import.meta.url)),
    envPrefix: 'BUNNY_DOCS_STORAGE',
    zone: process.env.BUNNY_DOCS_STORAGE_ZONE,
    apiKey: process.env.BUNNY_DOCS_STORAGE_API_KEY,
    region: process.env.BUNNY_DOCS_STORAGE_REGION,
    prefix: process.env.BUNNY_DOCS_STORAGE_PATH_PREFIX,
  },
  { Sentry },
);
