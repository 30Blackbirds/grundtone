import { existsSync } from 'node:fs';
import { createTheme } from '@grundtone/core';
import { chromium, webkit, type Browser, type Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { compileTemplate, defineTemplate, renderEmail } from './template';
import { resolveEmailTheme } from './theme';

const presets = createTheme({});
const options = { webFonts: [], buttonBorder: true };
const theme = resolveEmailTheme(presets.light, options);
const darkTheme = resolveEmailTheme(presets.dark, options);

// Every block, except the tones and the footer whose default light colours are
// too pale. The dark ones are all measured.
const template = defineTemplate({
  key: 'looks',
  locales: {
    en: {
      subject: 'Hello',
      build: b => ({
        content: [
          b.heading({ text: 'Hello {{name}}' }),
          b.heading({ text: 'Again', level: 2 }),
          b.text({ text: 'Plain, with <a href="#">a link</a>' }),
          b.text({ text: 'Lead', size: 'lead' }),
          b.button({ label: 'Open', href: '#' }),
          b.button({ label: 'Other', href: '#', variant: 'secondary' }),
          b.button({ label: 'Wide', href: '#wide', fullWidth: true }),
          b.divider(),
          b.infobox({ tone: 'success', title: 'Done', text: 'Saved' }),
          b.infobox({ tone: 'error', text: 'Failed', outline: true }),
          b.fallbackLink({
            text: 'Or open:',
            href: `https://x.test/${'a1'.repeat(80)}`,
          }),
          b.invoiceTable({
            columns: [{ header: 'Item', cell: '{{this.name}}' }],
            total: { label: 'Total', value: '100' },
          }),
        ].join('\n'),
        footer: b.fallbackLink({ text: 'Or:', href: '#', placement: 'footer' }),
      }),
    },
    // What only the dark theme is measured for.
    da: {
      subject: 'Hello',
      build: b => ({
        content: [
          b.infobox({ tone: 'info', text: 'Info' }),
          b.infobox({ tone: 'warning', text: 'Warning' }),
        ].join('\n'),
        footer: b.footer({ text: 'Sent by us', unsubscribeUrl: '#' }),
      }),
    },
  },
});

const window = { title: 'Mail for {{name}}', shadow: true };
const data = { name: 'Joe Strummer', items: [{ name: 'Ticket' }] };
const mjml = { validationLevel: 'strict' } as const;

/** Texts with a contrast below 4.5:1 against the nearest background. */
const paleTexts = (page: Page) =>
  page.evaluate(() => {
    const parse = (c: string) => (c.match(/[\d.]+/g) ?? []).map(Number);
    const light = (c: string) => {
      const [r, g, b] = parse(c).map(v => {
        const x = v / 255;
        return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const behind = (start: Element) => {
      for (let el: Element | null = start; el; el = el.parentElement) {
        const c = getComputedStyle(el).backgroundColor;
        if (parse(c)[3] !== 0) return c;
      }
      return 'rgb(255, 255, 255)';
    };
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
    );
    const pale: string[] = [];
    let count = 0;
    while (walker.nextNode()) {
      const text = walker.currentNode.textContent?.trim();
      const el = walker.currentNode.parentElement;
      if (!text || !el?.checkVisibility()) continue;
      count++;
      const [a, b] = [light(getComputedStyle(el).color), light(behind(el))];
      const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      if (ratio < 4.5) pale.push(`${text}: ${ratio.toFixed(2)}`);
    }
    return { count, pale };
  });

describe.each([
  ['chromium', chromium],
  ['webkit', webkit],
] as const)('the looks of an email (%s)', (name, engine) => {
  // The test job has Chromium only, and the Sonar job has no browser.
  if (!existsSync(engine.executablePath())) {
    it.skip(`needs ${name}`, () => {});
    return;
  }

  let browser: Browser;
  beforeAll(async () => {
    browser = await engine.launch();
  }, 30_000);
  afterAll(() => browser.close(), 30_000);

  const open = async (
    html: string,
    colorScheme: 'light' | 'dark',
    width = 375,
  ) => {
    const page = await browser.newPage({
      colorScheme,
      viewport: { width, height: 800 },
    });
    await page.setContent(html);
    return page;
  };

  it.each(['light', 'dark'] as const)('is readable in %s', async scheme => {
    const { html } = await renderEmail(template, 'en', data, {
      theme,
      darkTheme,
      window,
      mjml,
    });
    const page = await open(html, scheme);
    const { count, pale } = await paleTexts(page);
    expect(count).toBeGreaterThan(18);
    expect(pale).toEqual([]);
    await page.close();
  });

  it('is readable in dark for every tone, and without a window', async () => {
    const { html } = await renderEmail(template, 'da', data, {
      theme,
      darkTheme,
      mjml,
    });
    const page = await open(html, 'dark');
    expect((await paleTexts(page)).pale).toEqual([]);
    await page.close();
  });

  it('has room around the window on a phone, and nothing is cut off', async () => {
    const { html } = await renderEmail(template, 'en', data, { theme, window });
    const page = await open(html, 'light');
    const box = await page.locator('.gt-window').boundingBox();
    expect(box?.x).toBeGreaterThanOrEqual(8);
    expect(375 - (box!.x + box!.width)).toBeGreaterThanOrEqual(8);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(375);
    await page.close();
  });

  it('joins the bar and the content, with the title in the middle', async () => {
    const { html } = await renderEmail(template, 'en', data, { theme, window });
    const page = await open(html, 'light', 800);
    const bar = (await page.locator('.gt-window-bar').boundingBox())!;
    const content = (await page.locator('.gt-window').boundingBox())!;
    const title = (await page.locator('.gt-window-title').boundingBox())!;
    expect(bar.y + bar.height).toBeCloseTo(content.y, 0);
    expect(bar.x).toBe(content.x);
    expect(bar.width).toBe(content.width);
    expect(title.x + title.width / 2).toBeCloseTo(bar.x + bar.width / 2, 0);
    await page.close();
  });
});

describe('a button in full width', () => {
  it.skipIf(!existsSync(chromium.executablePath()))(
    'is a link from edge to edge',
    async () => {
      const { html } = await compileTemplate(template, 'en', { theme });
      const browser = await chromium.launch();
      try {
        const page = await browser.newPage({
          viewport: { width: 375, height: 800 },
        });
        await page.setContent(html);
        const width = async (selector: string) =>
          (await page.locator(selector).boundingBox())!.width;
        const border = 2 * parseFloat(theme.borderWidth.medium);
        expect(await width('a[href="#wide"]')).toBeCloseTo(
          (await width('.gt-divider p')) - border,
          0,
        );
      } finally {
        await browser.close();
      }
    },
  );
});

describe('an email without the new options', () => {
  it('has one look, and no window', async () => {
    const { html } = await compileTemplate(template, 'en', { mjml });
    expect(html).not.toContain('prefers-color-scheme');
    expect(html).not.toContain('color-scheme');
    expect(html).not.toContain('data-ogsc');
    expect(html).not.toContain('gt-window');
  });
});

describe('the window', () => {
  const compile = (own = {}) =>
    compileTemplate(template, 'en', { theme, window: { ...window, ...own } });

  it('keeps the placeholder in the title, and is not in the plain text', async () => {
    const { html, text } = await compile();
    expect(html).toContain('Mail for {{name}}');
    expect(text).not.toContain('Mail for');
  });

  it('has the stripes apart from the background, so a client can drop them', async () => {
    const { html } = await compile();
    expect(html).toMatch(
      /class="gt-window-stripes"[^>]*background-color:\s?#ffffff;\s?background-image:/,
    );
  });

  it('has a shadow in the colour it is given, or none', async () => {
    expect((await compile({ shadow: '#123456' })).html).toContain(
      '8px 8px 0 #123456',
    );
    expect((await compile({ shadow: false })).html).not.toContain('box-shadow');
  });

  it('can leave out the box', async () => {
    expect((await compile({ box: false })).html).not.toContain('gt-window-box');
  });

  it('can be chosen by the template itself', async () => {
    const own = defineTemplate({
      key: 'own',
      locales: {
        en: { ...template.locales.en, window: { title: 'Its own' } },
      },
    });
    const { html } = await compileTemplate(own, 'en', { window });
    expect(html).toContain('Its own');
    expect(html).not.toContain('Mail for');
  });
});

describe('the dark theme', () => {
  it('reaches clients that follow the device, and Outlook', async () => {
    const { html } = await compileTemplate(template, 'en', {
      theme,
      darkTheme,
      mjml,
    });
    expect(html).toContain('<meta name="color-scheme" content="light dark"');
    expect(html).toContain('name="supported-color-schemes"');
    expect(html).toContain('@media (prefers-color-scheme: dark)');
    expect(html).toContain('[data-ogsc] .gt-heading div');
    expect(html).toContain('[data-ogsb] .gt-card');
  });
});

describe('headings', () => {
  it('are real headings, and keep their case in the plain text', async () => {
    const { html, text } = await compileTemplate(template, 'en', { mjml });
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html.match(/<h2/g)).toHaveLength(1);
    expect(text).toContain('Hello {{name}}');
    expect(text).toContain('Again');
  });
});
