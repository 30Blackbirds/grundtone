import { resolve, dirname } from 'path';
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vitepress';

const __dirname = dirname(fileURLToPath(import.meta.url));
import { diagramPlugin } from 'vitepress-plugin-mermaid-diagram';
import { createHighlighter } from 'shiki';
import type { Plugin } from 'vite';
import {
  colorPreviewPlugin,
  colorPreviewTransformer,
} from 'vitepress-plugin-color-preview';
import { gridExamples } from './theme/grid-examples';
import { containerExamples } from './theme/container-examples';
import { columnExamples } from './theme/column-examples';
import { spacingExamples } from './theme/spacing-examples';
import { zIndexExamples } from './theme/z-index-examples';
import { borderExamples } from './theme/border-examples';
import { aspectRatioExamples } from './theme/aspect-ratio-examples';
import { transitionExamples } from './theme/transition-examples';
import { shadowExamples } from './theme/shadow-examples';
import { backgroundExamples } from './theme/background-examples';
import { textColorExamples } from './theme/text-color-examples';
import { typographyExamples } from './theme/typography-examples';
import { sizingExamples } from './theme/sizing-examples';
import { opacityExamples } from './theme/opacity-examples';
import { interactivityExamples } from './theme/interactivity-examples';
import { elementExamples } from './theme/element-examples';
import { componentExamples } from './theme/component-examples';
import { writeMissingLeanChunks } from './lean-chunks';
import {
  describePage,
  DOCS_URL,
  llmsTxt,
  REPO_URL,
  seoHead,
  titleTemplate,
  type PageMeta,
} from './seo';
import { STUDIO_TOKENS_LINK_ID, resolveStudioTokensUrl } from './studio-tokens';

/** All code examples merged */
const allExamples: Record<string, string> = {
  ...gridExamples,
  ...containerExamples,
  ...columnExamples,
  ...spacingExamples,
  ...zIndexExamples,
  ...borderExamples,
  ...aspectRatioExamples,
  ...transitionExamples,
  ...shadowExamples,
  ...backgroundExamples,
  ...textColorExamples,
  ...typographyExamples,
  ...sizingExamples,
  ...opacityExamples,
  ...interactivityExamples,
  ...elementExamples,
  ...componentExamples,
};

/**
 * Vite plugin that provides a virtual module with pre-highlighted code examples.
 * Runs shiki at build time (Node), so the client receives ready-to-render HTML
 * with no runtime shiki dependency.
 */
function codePreviewHighlightPlugin(): Plugin {
  const virtualId = 'virtual:highlighted-examples';
  const resolvedId = '\0' + virtualId;

  return {
    name: 'vitepress-code-preview-highlight',
    resolveId(id) {
      if (id === virtualId) return resolvedId;
    },
    async load(id) {
      if (id !== resolvedId) return;

      const highlighter = await createHighlighter({
        themes: ['github-dark', 'github-light'],
        langs: ['html'],
      });

      const highlighted: Record<string, { dark: string; light: string }> = {};
      for (const [name, code] of Object.entries(allExamples)) {
        highlighted[name] = {
          dark: highlighter.codeToHtml(code, {
            lang: 'html',
            theme: 'github-dark',
          }),
          light: highlighter.codeToHtml(code, {
            lang: 'html',
            theme: 'github-light',
          }),
        };
      }

      highlighter.dispose();
      return `export const highlightedExamples = ${JSON.stringify(highlighted)};`;
    },
  };
}

// Theme the docs from a Grundtone Studio project (dogfooding): when set, the
// project's published tokens.css is linked after grundtone's defaults, so both
// the components and the VitePress chrome (custom.css maps --vp-c-brand-* to
// --color-primary) take the project's brand. Unset = grundtone's own defaults.
// Locally (Tilt): http://localhost:3000/k/<pk_live_…>/tokens.css
const studioTokensUrl = resolveStudioTokensUrl(
  process.env.GRUNDTONE_STUDIO_TOKENS_URL,
);

/** Filled while the pages are built, written to llms.txt at the end. */
const builtPages: PageMeta[] = [];

export default defineConfig({
  title: 'grundtone',
  description:
    'Documentation for grundtone, an open source design system for Vue and Nuxt.',
  lang: 'en',
  srcExclude: ['README.md'],
  sitemap: { hostname: DOCS_URL },

  // Every page gets its own title and description from what it says.
  transformPageData(pageData, { siteConfig }) {
    const { relativePath, frontmatter } = pageData;
    if (relativePath === 'index.md' || pageData.isNotFound) return;
    const source = resolve(siteConfig.srcDir, pageData.filePath);
    return {
      titleTemplate: frontmatter.titleTemplate ?? titleTemplate(relativePath),
      description:
        pageData.description || describePage(readFileSync(source, 'utf8')),
    };
  },
  transformHead({ pageData, title, description }) {
    if (pageData.isNotFound || pageData.relativePath === '404.md') {
      return [['meta', { name: 'robots', content: 'noindex' }]];
    }
    const page = {
      relativePath: pageData.relativePath,
      heading: pageData.title,
      title,
      description,
    };
    builtPages.push(page);
    return seoHead(page);
  },

  // Fail the build on a dead link. Localhost links are examples, not pages.
  ignoreDeadLinks: [/^https?:\/\/localhost/],
  buildEnd({ outDir, assetsDir, site }) {
    writeMissingLeanChunks(resolve(outDir, assetsDir));
    writeFileSync(
      resolve(outDir, 'llms.txt'),
      llmsTxt(builtPages, site.description),
    );
  },

  markdown: {
    config(md) {
      md.use(colorPreviewPlugin);
      md.use(diagramPlugin, {
        preview: true,
        theme: {
          // Match Grundtone light palette
          processFill: '#dbeafe',
          processStroke: '#0059b3',
          decisionFill: '#fef3c7',
          decisionStroke: '#b45309',
          terminalFill: '#dcfce7',
          terminalStroke: '#16a34a',
          dataFill: '#f3e8ff',
          dataStroke: '#7c3aed',
          nodeTextColor: '#212529',
          edgeColor: '#6b7280',
          edgeLabelColor: '#4b5563',
          edgeLabelBg: '#ffffff',
          arrowColor: '#6b7280',
          // Sequence
          participantFill: '#dbeafe',
          participantStroke: '#0059b3',
          participantTextColor: '#212529',
          // Class
          classHeaderFill: '#0059b3',
          classHeaderTextColor: '#ffffff',
          classBodyFill: '#f8f9fa',
          classStroke: '#0059b3',
          classTextColor: '#212529',
        },
      });
    },
    codeTransformers: [colorPreviewTransformer()],
  },

  vite: {
    // esbuild 0.28 (hoisted af nyere workspace-deps) kan ikke transformere til
    // VitePress' konservative default-browser-targets sammen med vite 5 —
    // "Transforming destructuring ... is not supported yet". Docs-sitet er
    // internt/moderne browsere; esnext springer transpile-fasen helt over.
    build: {
      target: 'esnext',
    },
    plugins: [codePreviewHighlightPlugin()],
    resolve: {
      dedupe: ['vue'],
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "${resolve(__dirname, '../../../packages/design-system/src/lib.scss')}" as tokens;`,
          silenceDeprecations: ['if-function'],
        },
      },
    },
    ssr: {
      noExternal: ['@grundtone/design-system'],
    },
  },

  head: [
    ...(studioTokensUrl
      ? ([
          [
            'link',
            {
              rel: 'stylesheet',
              href: studioTokensUrl,
              id: STUDIO_TOKENS_LINK_ID,
            },
          ],
        ] as [string, Record<string, string>][])
      : []),
    [
      'link',
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '32x32',
        href: '/favicon-32x32.png',
      },
    ],
    [
      'link',
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '16x16',
        href: '/favicon-16x16.png',
      },
    ],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
  ],

  themeConfig: {
    logo: {
      light: '/wordmark.svg',
      dark: '/wordmark-white.svg',
      alt: 'grundtone',
    },
    siteTitle: false,
    search: { provider: 'local' },
    editLink: {
      pattern: `${REPO_URL}/edit/main/apps/docs/:path`,
      text: 'Edit this page on GitHub',
    },

    nav: [
      { text: 'Guide', link: '/guide/welcome' },
      {
        text: 'Components',
        items: [
          { text: 'Vue / Nuxt', link: '/vue/installation' },
          { text: 'React Native', link: '/react-native/colors' },
        ],
      },
      { text: 'Icons', link: '/icons/' },
      { text: 'Tokens and CSS', link: '/web/colors' },
      { text: 'Email', link: '/email/' },
      {
        text: 'More',
        items: [
          {
            text: 'Package Architecture',
            link: '/core/package-architecture',
          },
          { text: 'Open Source & Self-Hosting', link: '/core/open-source' },
          { text: 'Keyboard helpers', link: '/core/keyboard' },
          { text: 'Theme and config', link: '/core/core-api' },
          { text: 'Utilities', link: '/core/utils' },
          { text: 'MCP server', link: '/core/mcp' },
          { text: 'Third-Party Acknowledgements', link: '/core/third-party' },
          { text: 'Changelog', link: '/changelog' },
        ],
      },
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Welcome', link: '/guide/welcome' },
            { text: 'Installation', link: '/guide/installation' },
            {
              text: 'Theme Configuration',
              link: '/guide/theme-configuration',
            },
            {
              text: 'Branding Configuration',
              link: '/guide/branding-configuration',
            },
            {
              text: 'Texts and languages',
              link: '/guide/languages',
            },
            {
              text: 'Component Prefix',
              link: '/guide/prefix',
            },
            { text: 'With a CMS', link: '/guide/cms' },
            {
              text: 'Desktop (Tauri)',
              link: '/guide/desktop-tauri',
            },
          ],
        },
      ],
      '/vue/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Vue 3', link: '/vue/installation' },
            { text: 'Nuxt 3', link: '/vue/nuxt' },
          ],
        },
        {
          text: 'Components',
          items: [
            { text: 'Accordion', link: '/vue/accordion' },
            { text: 'Alert', link: '/vue/alert' },
            { text: 'Back Link', link: '/vue/back-link' },
            { text: 'Back to Top', link: '/vue/back-to-top' },
            { text: 'Anchor Links', link: '/vue/anchor-links' },
            { text: 'App Shell', link: '/vue/app-shell' },
            { text: 'Avatar', link: '/vue/avatar' },
            { text: 'Badge', link: '/vue/badge' },
            { text: 'Breadcrumb', link: '/vue/breadcrumb' },
            { text: 'Bulk Action Bar', link: '/vue/bulk-action-bar' },
            { text: 'Button', link: '/vue/button' },
            { text: 'Card', link: '/vue/card' },
            { text: 'Carousel', link: '/vue/carousel' },
            { text: 'Bar Chart', link: '/vue/bar-chart' },
            { text: 'Chart', link: '/vue/chart' },
            { text: 'Check List', link: '/vue/check-list' },
            { text: 'Code Block', link: '/vue/code-block' },
            { text: 'Cluster', link: '/vue/cluster' },
            { text: 'Command Palette', link: '/vue/command-palette' },
            { text: 'Context Menu', link: '/vue/context-menu' },
            { text: 'Confirm Dialog', link: '/vue/confirm-dialog' },
            { text: 'Cookie Message', link: '/vue/cookie-message' },
            { text: 'Copy Box', link: '/vue/copy-box' },
            { text: 'Copy Button', link: '/vue/copy-button' },
            { text: 'Countdown', link: '/vue/countdown' },
            { text: 'Details', link: '/vue/details' },
            { text: 'Divider', link: '/vue/divider' },
            { text: 'Drawer', link: '/vue/drawer' },
            { text: 'Drop Zone', link: '/vue/drop-zone' },
            { text: 'Empty State', link: '/vue/empty-state' },
            { text: 'Error Page', link: '/vue/error-page' },
            { text: 'Folder List', link: '/vue/folder-list' },
            { text: 'Hero', link: '/vue/hero' },
            { text: 'Icon', link: '/vue/icon' },
            { text: 'Icon Button', link: '/vue/icon-button' },
            { text: 'Kbd', link: '/vue/kbd' },
            { text: 'Media Grid', link: '/vue/media-grid' },
            { text: 'Menu Bar', link: '/vue/menu-bar' },
            { text: 'Meter', link: '/vue/meter' },
            { text: 'Modal', link: '/vue/modal' },
            { text: 'Nav Link', link: '/vue/nav-link' },
            { text: 'Overflow Menu', link: '/vue/overflow-menu' },
            { text: 'Page Header', link: '/vue/page-header' },
            { text: 'Pagination', link: '/vue/pagination' },
            { text: 'Popover', link: '/vue/popover' },
            { text: 'Skeleton', link: '/vue/skeleton' },
            { text: 'Skip Link', link: '/vue/skip-link' },
            { text: 'Sortable List', link: '/vue/sortable-list' },
            { text: 'Spinner', link: '/vue/spinner' },
            { text: 'Split Button', link: '/vue/split-button' },
            { text: 'Split Pane', link: '/vue/split-pane' },
            { text: 'Stack', link: '/vue/stack' },
            { text: 'Status Lamp', link: '/vue/status-lamp' },
            { text: 'Stepper', link: '/vue/stepper' },
            { text: 'Summary List', link: '/vue/summary-list' },
            { text: 'Table', link: '/vue/table' },
            { text: 'Tabs', link: '/vue/tabs' },
            { text: 'Tag', link: '/vue/tag' },
            { text: 'Toast', link: '/vue/toast' },
            { text: 'Tooltip', link: '/vue/tooltip' },
            { text: 'Tree View', link: '/vue/tree-view' },
            { text: 'Week Calendar', link: '/vue/week-calendar' },
          ],
        },
        {
          text: 'Forms',
          collapsed: true,
          items: [
            { text: 'Address Input', link: '/vue/address-input' },
            { text: 'Autocomplete', link: '/vue/autocomplete' },
            { text: 'Checkbox', link: '/vue/checkbox' },
            { text: 'Checkbox Group', link: '/vue/checkbox-group' },
            { text: 'Date Input', link: '/vue/date-input' },
            { text: 'Date Picker', link: '/vue/date-picker' },
            { text: 'File Upload', link: '/vue/file-upload' },
            { text: 'Focus Point', link: '/vue/focus-point' },
            { text: 'Input', link: '/vue/input' },
            { text: 'Item Picker', link: '/vue/item-picker' },
            { text: 'OTP Input', link: '/vue/otp-input' },
            { text: 'Password Input', link: '/vue/password-input' },
            { text: 'Radio Group', link: '/vue/radio-group' },
            { text: 'Rich Text', link: '/vue/rich-text' },
            { text: 'Search Field', link: '/vue/search-field' },
            { text: 'Select', link: '/vue/select' },
            { text: 'Slider', link: '/vue/slider' },
            { text: 'Tag Input', link: '/vue/tag-input' },
            { text: 'Textarea', link: '/vue/textarea' },
            { text: 'Toggle', link: '/vue/toggle' },
            { text: 'Toggle Group', link: '/vue/toggle-group' },
          ],
        },
        {
          text: 'Composables',
          items: [
            { text: 'Overview', link: '/vue/composables' },
            { text: 'useTheme', link: '/vue/use-theme' },
            { text: 'useField', link: '/vue/use-field' },
            { text: 'useDateField', link: '/vue/use-date-field' },
            { text: 'useFormValidation', link: '/vue/use-form-validation' },
            {
              text: 'useDebouncedRef',
              link: '/vue/composables#usedebouncedref',
            },
            { text: 'useDownload', link: '/vue/use-download' },
          ],
        },
      ],
      '/icons/': [
        {
          text: 'Icons',
          items: [
            { text: 'Overview', link: '/icons/' },
            { text: 'Custom Icons', link: '/icons/custom-icons' },
          ],
        },
        {
          text: 'Framework Usage',
          items: [
            { text: 'Vue / Nuxt', link: '/icons/vue' },
            { text: 'React Native', link: '/icons/react-native' },
            { text: 'CSS Utilities', link: '/icons/css' },
          ],
        },
      ],
      '/web/': [
        {
          text: 'Colors & Theming',
          items: [
            { text: 'Colors & Theming', link: '/web/colors' },
            { text: 'Branding', link: '/web/branding' },
            { text: 'Typography', link: '/web/type-system' },
          ],
        },
        {
          text: 'Layout',
          items: [
            { text: 'Breakpoints', link: '/web/breakpoints' },
            { text: 'Containers', link: '/web/containers' },
            { text: 'Layout', link: '/web/layout' },
            { text: 'Grid', link: '/web/grid-utility' },
            { text: 'Columns & Layout', link: '/web/columns' },
          ],
        },
        {
          text: 'Utilities',
          items: [
            { text: 'Spacing & Visibility', link: '/web/spacing' },
            { text: 'Position', link: '/web/position' },
            { text: 'Z-Index', link: '/web/z-index' },
            { text: 'Background', link: '/web/background' },
            { text: 'Width', link: '/web/width' },
            { text: 'Sizing', link: '/web/sizing' },
            { text: 'Border & Radius', link: '/web/border' },
            { text: 'Aspect Ratio', link: '/web/aspect-ratio' },
            { text: 'Shadow', link: '/web/shadow' },
            { text: 'Opacity', link: '/web/opacity' },
            { text: 'Interactivity', link: '/web/interactivity' },
            { text: 'Transitions', link: '/web/transitions' },
          ],
        },
        {
          text: 'Text',
          collapsed: true,
          items: [
            { text: 'Headings', link: '/web/text-headings' },
            { text: 'Body Text', link: '/web/text-body' },
            { text: 'Form Text', link: '/web/text-form' },
            { text: 'Highlight Text', link: '/web/text-highlight' },
            { text: 'Text Utilities', link: '/web/text-utilities' },
            { text: 'Font Utilities', link: '/web/font-utilities' },
          ],
        },
        {
          text: 'Links',
          collapsed: true,
          items: [
            { text: 'Links', link: '/web/el-link' },
            { text: 'External Link', link: '/web/c-external-link' },
            { text: 'Function Link', link: '/web/c-function-link' },
            { text: 'Back Link', link: '/web/c-back-link' },
            { text: 'Back to Top', link: '/web/c-back-to-top' },
            { text: 'Breadcrumb', link: '/web/c-breadcrumb' },
            { text: 'Skip Link', link: '/web/c-skip-link' },
          ],
        },
        {
          text: 'Elements',
          collapsed: true,
          items: [
            { text: 'Address', link: '/web/el-address' },
            { text: 'Article', link: '/web/el-article' },
            { text: 'Aside', link: '/web/el-aside' },
            { text: 'Blockquote', link: '/web/el-blockquote' },
            { text: 'Body', link: '/web/el-body' },
            { text: 'Button', link: '/web/el-button' },
            { text: 'Description List', link: '/web/el-dl' },
            { text: 'Footer', link: '/web/el-footer' },
            { text: 'Header', link: '/web/el-header' },
            { text: 'Hr', link: '/web/el-hr' },
            { text: 'List', link: '/web/el-list' },
            { text: 'Main', link: '/web/el-main' },
            { text: 'Nav', link: '/web/el-nav' },
            { text: 'Search', link: '/web/el-search' },
            { text: 'Section', link: '/web/el-section' },
          ],
        },
        {
          text: 'Components',
          collapsed: true,
          items: [
            { text: 'Accordion', link: '/web/c-accordion' },
            { text: 'Alert', link: '/web/c-alert' },
            { text: 'Anchor Links', link: '/web/c-anchor-links' },
            { text: 'Badge', link: '/web/c-badge' },
            { text: 'Card', link: '/web/c-card' },
            { text: 'Carousel', link: '/web/c-carousel' },
            { text: 'Chart', link: '/web/c-chart' },
            { text: 'Cookie Message', link: '/web/c-cookie-message' },
            { text: 'Details', link: '/web/c-details' },
            { text: 'Error Page', link: '/web/c-error-page' },
            { text: 'Figure', link: '/web/c-figure' },
            { text: 'Footer', link: '/web/c-footer' },
            { text: 'Header', link: '/web/c-header' },
            { text: 'Image', link: '/web/c-image' },
            { text: 'Meta', link: '/web/c-meta' },
            { text: 'Modal', link: '/web/c-modal' },
            { text: 'Overflow Menu', link: '/web/c-overflow-menu' },
            { text: 'Pagination', link: '/web/c-pagination' },
            { text: 'Prose', link: '/web/c-prose' },
            { text: 'Spinner', link: '/web/c-spinner' },
            { text: 'Stepper', link: '/web/c-stepper' },
            { text: 'Summary List', link: '/web/c-summary-list' },
            { text: 'Table', link: '/web/c-table' },
            { text: 'Tabs', link: '/web/c-tabs' },
            { text: 'Tag', link: '/web/c-tag' },
            { text: 'Toast', link: '/web/c-toast' },
            { text: 'Tooltip', link: '/web/c-tooltip' },
          ],
        },
        {
          text: 'Forms',
          collapsed: true,
          items: [
            { text: 'Autocomplete', link: '/web/c-autocomplete' },
            { text: 'Checkbox', link: '/web/c-checkbox' },
            { text: 'Date Input', link: '/web/c-date-input' },
            { text: 'Date Picker', link: '/web/c-date-picker' },
            { text: 'Fieldset', link: '/web/c-fieldset' },
            { text: 'File Upload', link: '/web/c-file-upload' },
            { text: 'Input', link: '/web/c-input' },
            { text: 'OTP Input', link: '/web/c-otp-input' },
            { text: 'Password Input', link: '/web/c-password-input' },
            { text: 'Radio', link: '/web/c-radio' },
            { text: 'Search Field', link: '/web/c-search-field' },
            { text: 'Select', link: '/web/c-select' },
            { text: 'Slider', link: '/web/c-slider' },
            { text: 'Textarea', link: '/web/c-textarea' },
            { text: 'Toggle Group', link: '/web/c-toggle-group' },
          ],
        },
        {
          text: 'JavaScript',
          items: [{ text: 'Behaviors (Vanilla JS)', link: '/web/behaviors' }],
        },
        {
          text: 'SCSS & Reference',
          items: [
            { text: 'CSS Custom Properties', link: '/web/custom-properties' },
            { text: 'SCSS Functions', link: '/web/functions' },
            { text: 'SCSS Mixins', link: '/web/mixins' },
            { text: 'Accessibility', link: '/web/accessibility' },
          ],
        },
      ],
      '/react-native/': [
        {
          text: 'Components',
          items: [
            { text: 'Accordion', link: '/react-native/c-accordion' },
            { text: 'Address Input', link: '/react-native/c-autocomplete' },
            { text: 'Alert', link: '/react-native/c-alert' },
            { text: 'Badge', link: '/react-native/c-badge' },
            { text: 'Button', link: '/react-native/c-button' },
            { text: 'Details', link: '/react-native/c-details' },
            { text: 'Card', link: '/react-native/c-card' },
            { text: 'Input', link: '/react-native/c-input' },
            { text: 'Tabs', link: '/react-native/c-tabs' },
            { text: 'Toggle', link: '/react-native/c-toggle' },
          ],
        },
        {
          text: 'React Native',
          items: [
            { text: 'Alert (API)', link: '/react-native/alert' },
            { text: 'Colors', link: '/react-native/colors' },
            { text: 'Branding', link: '/react-native/branding' },
            { text: 'Typography', link: '/react-native/typography' },
            { text: 'Spacing', link: '/react-native/spacing' },
            { text: 'Border Radius', link: '/react-native/radius' },
            { text: 'Shadows', link: '/react-native/shadows' },
            { text: 'Z-Index', link: '/react-native/z-index' },
            { text: 'Transitions', link: '/react-native/transitions' },
            { text: 'Position', link: '/react-native/position' },
            { text: 'Input (API)', link: '/react-native/input' },
          ],
        },
        {
          text: 'Hooks',
          items: [
            { text: 'Overview', link: '/react-native/hooks' },
            {
              text: 'useGrundtoneTheme',
              link: '/react-native/use-grundtone-theme',
            },
            { text: 'useField', link: '/react-native/use-field' },
            {
              text: 'useFormValidation',
              link: '/react-native/use-form-validation',
            },
          ],
        },
      ],
      '/email/': [
        {
          text: 'Email',
          items: [
            { text: 'Overview', link: '/email/' },
            { text: 'Blocks', link: '/email/blocks' },
            { text: 'Templates', link: '/email/templates' },
          ],
        },
      ],
      '/core/': [
        {
          text: 'Core Concepts',
          items: [
            {
              text: 'Package Architecture',
              link: '/core/package-architecture',
            },
            {
              text: 'Open Source & Self-Hosting',
              link: '/core/open-source',
            },
            { text: 'Keyboard helpers', link: '/core/keyboard' },
            {
              text: 'Third-Party Acknowledgements',
              link: '/core/third-party',
            },
            { text: 'Changelog', link: '/changelog' },
          ],
        },
        {
          text: 'Packages',
          items: [
            { text: 'Theme and config', link: '/core/core-api' },
            { text: 'Utilities', link: '/core/utils' },
            { text: 'Stores', link: '/core/utils-store' },
            { text: 'Validation', link: '/core/utils-validation' },
            { text: 'Dates and calendar', link: '/core/utils-dates' },
            { text: 'Theme mode', link: '/core/theme-mode' },
            { text: 'MCP server', link: '/core/mcp' },
          ],
        },
      ],
    },

    socialLinks: [{ icon: 'github', link: REPO_URL }],
  },
});
