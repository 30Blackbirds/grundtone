// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createSSRApp, h, type Component } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { chromium, type Browser, type Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { GTCheckbox } from './atoms/Checkbox';
import { GTInput } from './atoms/Input';
import { GTSelect } from './atoms/Select';
import { GTToggle } from './atoms/Toggle';
import { GTButton } from './atoms/Button';
import { GTWeekCalendar } from './molecules/WeekCalendar';
import { GTCheckboxGroup } from './molecules/CheckboxGroup';
import { GTRadioGroup } from './molecules/RadioGroup';
import { bands } from '../../../fixtures/rockfaker';

// What only a browser can answer about the built CSS (dist/index.css): which
// element a click lands on, and which of two rules wins. Needs dist/, like
// table-stack.test.ts, and is skipped where chromium is not installed.
const CSS = readFileSync(
  fileURLToPath(new URL('../dist/index.css', import.meta.url)),
  'utf8',
);
const hasChromium = existsSync(chromium.executablePath());
if (!hasChromium)
  console.warn(
    'built-css.test.ts: chromium is not installed, SKIPPED ' +
      '(pnpm exec playwright install chromium).',
  );

const [first, second] = bands.map(band => band.name);
const options = [
  { label: first, value: 'first' },
  { label: second, value: 'second' },
];

describe.skipIf(!hasChromium)('built CSS in chromium', () => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await chromium.launch();
  });
  afterAll(async () => {
    await browser?.close();
  });

  async function open(body: string): Promise<Page> {
    const page = await browser.newPage();
    await page.setContent(`<style>${CSS}</style>${body}`);
    return page;
  }
  const render = (component: Component, props: object) =>
    renderToString(createSSRApp({ render: () => h(component, props) }));

  // The input used to be 0x0, so check() waited for it to become visible.
  it.each([
    ['checkbox', GTCheckbox, { label: first }],
    ['checkbox', GTCheckboxGroup, { options }],
    ['radio', GTRadioGroup, { options }],
  ] as const)(
    '%s: check() reaches the native input',
    async (role, c, props) => {
      const page = await open(await render(c, props));
      const input = page.getByRole(role, { name: first });
      await input.check({ timeout: 5000 });
      expect(await input.isChecked()).toBe(true);
      await page.close();
    },
  );

  it('switch: a click reaches the button', async () => {
    const page = await open(await render(GTToggle, { label: first }));
    await page
      .getByRole('switch', { name: first })
      .click({ trial: true, timeout: 5000 });
    await page.close();
  });

  it('the input lies exactly on the indicator', async () => {
    const page = await open(await render(GTCheckbox, { label: first }));
    expect(await page.locator('.gt-choice__input').boundingBox()).toEqual(
      await page.locator('.gt-choice__indicator').boundingBox(),
    );
    await page.close();
  });

  // The select was 4 to 6px shorter: `input` inherits line-height, `select`
  // kept `normal`.
  it.each(['sm', 'md', 'lg'] as const)(
    'size %s: a select is as high as an input, in both sets of classes',
    async size => {
      const page = await open(
        (await render(GTInput, { size, label: first })) +
          (await render(GTSelect, { size, label: second, options })) +
          `<input class="input input--${size}">` +
          `<select class="select select--${size}"><option>${first}</option></select>`,
      );
      const [gtInput, gtSelect, input, select] = await page
        .locator('input, select')
        .evaluateAll(controls =>
          controls.map(c => c.getBoundingClientRect().height),
        );
      expect(gtSelect).toBe(gtInput);
      expect(select).toBe(input);
      await page.close();
    },
  );

  // An icon in a button draws with currentColor, so it keeps the button's
  // text colour in every state; hovered, that is on-primary on primary.
  it('outlined button: the icon keeps the text colour on hover', async () => {
    const button = await renderToString(
      createSSRApp({
        render: () =>
          h(GTButton, { variant: 'outlined' }, () =>
            h('svg', { fill: 'none', stroke: 'currentColor' }),
          ),
      }),
    );
    const page = await open(
      `<style>:root { --color-primary: #ee6379; --color-on-primary: #171512; }
      * { transition: none !important; }</style>${button}`,
    );
    await page.hover('.gt-btn');
    const [background, color, stroke] = await page.evaluate(() => {
      const b = getComputedStyle(document.querySelector('.gt-btn')!);
      const svg = getComputedStyle(document.querySelector('svg')!);
      return [b.backgroundColor, b.color, svg.stroke];
    });
    expect(background).toBe('rgb(238, 99, 121)');
    expect(color).toBe('rgb(23, 21, 18)');
    expect(stroke).toBe(color);
    await page.close();
  });

  it('week calendar: a theme recolours events through the state tokens', async () => {
    const now = new Date('2026-12-15T12:00:00Z');
    const events = [
      {
        id: 'a',
        start: new Date('2026-12-15T09:00:00Z'),
        end: new Date('2026-12-15T10:00:00Z'),
        title: first,
      },
    ];
    const calendar = await render(GTWeekCalendar, {
      events,
      date: now,
      now,
      timeZone: 'UTC',
    });
    const page = await open(
      `<style>.theme { --gt-week-calendar-confirmed-background: rgb(1, 2, 3);
      --gt-week-calendar-confirmed-bar: rgb(4, 5, 6);
      --gt-week-calendar-confirmed-text: rgb(7, 8, 9); }</style>
      <div class="theme">${calendar}</div>`,
    );
    const look = await page.evaluate(() => {
      const e = getComputedStyle(
        document.querySelector('.gt-week-calendar__event')!,
      );
      return [e.backgroundColor, e.borderInlineStartColor, e.color];
    });
    expect(look).toEqual(['rgb(1, 2, 3)', 'rgb(4, 5, 6)', 'rgb(7, 8, 9)']);
    await page.close();
  });

  describe('lists without markers', () => {
    const items = `<li>${first}</li><li class="second">${second}</li>`;
    const listStyle = (page: Page) =>
      page.evaluate(() => {
        const list = getComputedStyle(document.querySelector('ul, ol')!);
        const item = getComputedStyle(document.querySelector('.second')!);
        return [list.listStyleType, list.paddingLeft, item.marginTop];
      });

    it('keeps markers, indent and item margin on a plain list', async () => {
      const page = await open(`<ul>${items}</ul>`);
      expect(await listStyle(page)).toEqual(['disc', '24px', '4px']);
      await page.close();
    });

    it.each([
      ['.list-none', 'list-none'],
      ['.stack', 'stack'],
      ['.cluster', 'cluster'],
      ['GTStack', 'gt-stack'],
      ['GTCluster', 'gt-cluster'],
    ])('%s removes all three, from ul and ol', async (_name, cls) => {
      for (const tag of ['ul', 'ol']) {
        const page = await open(`<${tag} class="${cls}">${items}</${tag}>`);
        expect(await listStyle(page), tag).toEqual(['none', '0px', '0px']);
        await page.close();
      }
    });

    it('lets a margin utility on an item win', async () => {
      const page = await open(
        `<ul class="gt-stack">${items.replace('second"', 'second mt-4"')}</ul>`,
      );
      expect((await listStyle(page))[2]).toBe('16px');
      await page.close();
    });
  });
});
