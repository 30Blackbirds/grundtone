// @vitest-environment node
//
// useThemeMode() through a real Nuxt build. node, not jsdom: see
// toast-instance.test.ts.
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium, type Browser, type Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { fetch, setup, url } from '@nuxt/test-utils/e2e';

await setup({
  rootDir: fileURLToPath(new URL('./fixtures/theme-mode', import.meta.url)),
  server: true,
  browser: false,
});

describe('the server renders the mode from the cookie', () => {
  async function load(cookie?: string) {
    const response = await fetch('/', { headers: cookie ? { cookie } : {} });
    const html = await response.text();
    return {
      htmlTag: /<html[^>]*>/.exec(html)![0],
      checked: /<input[^>]*value="(\w+)"[^>]* checked/.exec(html)?.[1],
      setCookie: response.headers.get('set-cookie'),
    };
  }

  it.each(['light', 'dark'])('%s is on <html> at once', async mode => {
    const { htmlTag, checked } = await load(`mode=${mode}`);
    expect(htmlTag).toContain(`data-theme="${mode}"`);
    expect(checked).toBe(mode);
  });

  it.each([undefined, 'mode=system', 'mode=auto', 'mode=%7B%22a%22%3A1%7D'])(
    'has no attribute for %s',
    async cookie => {
      const { htmlTag, checked } = await load(cookie);
      expect(htmlTag).not.toContain('data-theme');
      expect(checked).toBe('system');
    },
  );

  it('sets no cookie for a visitor who chose nothing', async () => {
    expect((await load()).setCookie).toBeNull();
  });
});

const hasChromium = existsSync(chromium.executablePath());
if (!hasChromium)
  console.warn(
    'theme-mode.test.ts: chromium is not installed, the browser cells are ' +
      'SKIPPED (pnpm exec playwright install chromium).',
  );

describe.skipIf(!hasChromium)('in the browser', () => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await chromium.launch();
  }, 60_000);
  afterAll(async () => {
    await browser?.close();
  });

  async function open(path: string, mode?: string): Promise<Page> {
    const context = await browser.newContext();
    if (mode)
      await context.addCookies([{ name: 'mode', value: mode, url: url('/') }]);
    const page = await context.newPage();
    await page.goto(url(path));
    return page;
  }
  const attribute = (page: Page) =>
    page.evaluate(() => document.documentElement.getAttribute('data-theme'));
  const radio = (page: Page, name: string) =>
    page.getByRole('radio', { name, checked: true });

  it('changes the theme at once and remembers it', async () => {
    const page = await open('/');
    await page.waitForLoadState('networkidle');
    await page.getByRole('radio', { name: 'Dark' }).check();
    expect(await attribute(page)).toBe('dark');
    expect(await page.context().cookies()).toMatchObject([
      { name: 'mode', value: 'dark', sameSite: 'Lax', path: '/' },
    ]);

    await page.reload({ waitUntil: 'networkidle' });
    expect(await attribute(page)).toBe('dark');
    await page.getByRole('radio', { name: 'System' }).check();
    expect(await attribute(page)).toBeNull();
    await page.context().close();
  });

  it('puts the mode on a prerendered page before any app code runs', async () => {
    const context = await browser.newContext();
    await context.addCookies([{ name: 'mode', value: 'dark', url: url('/') }]);
    const page = await context.newPage();
    await page.route('**/_nuxt/**', route => route.abort());
    await page.goto(url('/static'));
    expect(await attribute(page)).toBe('dark');
    await context.close();
  });

  it('shows the choice on a prerendered page after hydration', async () => {
    const page = await open('/static', 'dark');
    await radio(page, 'Dark').waitFor({ timeout: 10_000 });
    expect(await page.locator('.gt-choice--checked').allInnerTexts()).toEqual([
      'Dark',
    ]);
    expect(await attribute(page)).toBe('dark');
    await page.context().close();
  });
});
