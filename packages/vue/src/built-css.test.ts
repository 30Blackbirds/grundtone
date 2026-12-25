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
import { GTCard } from './molecules/Card';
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

  describe('raised buttons', () => {
    const THEME = `<style>
      :root { --color-border-strong: rgb(1, 2, 3); --color-error: rgb(4, 5, 6);
        --color-surface: rgb(250, 250, 250); --color-surface-alt: rgb(240, 240, 240);
        --color-primary: rgb(7, 8, 9); --color-text: rgb(10, 11, 12); }
      * { transition: none !important; }</style>`;
    const label = (props: object) =>
      renderToString(
        createSSRApp({ render: () => h(GTButton, props, () => first) }),
      );
    const look = (page: Page) =>
      page.locator('#b button, #b a').evaluate(el => {
        const s = getComputedStyle(el);
        return {
          line: s.borderBottomColor,
          edge: s.boxShadow,
          fill: s.backgroundColor,
          text: s.color,
          y: el.getBoundingClientRect().y,
        };
      });
    const strong = 'rgb(1, 2, 3)';
    const edge = (color: string, y = 2) => `${color} 0px ${y}px 0px 0px`;

    it.each([
      ['GTButton primary', { variant: 'primary' }, '', strong],
      ['GTButton secondary', { variant: 'secondary' }, '', strong],
      ['GTButton outlined', { variant: 'outlined' }, '', strong],
      ['GTButton negative', { variant: 'negative' }, '', 'rgb(4, 5, 6)'],
      [
        'GTButton link',
        { variant: 'outlined', as: 'a', href: '#' },
        '',
        strong,
      ],
      ['.btn-primary', null, 'btn-primary', strong],
      ['.btn-secondary', null, 'btn-secondary', strong],
      ['.btn-outlined', null, 'btn-outlined', strong],
      ['.btn-negative', null, 'btn-negative', 'rgb(4, 5, 6)'],
    ] as const)(
      '%s stands up, also hovered, and goes down by the edge while pressed',
      async (_name, props, cls, line) => {
        for (const area of [false, true]) {
          const button = props
            ? await label({ ...props, raised: !area })
            : `<button class="${cls}${area ? '' : ' btn-raised'}">${first}</button>`;
          const page = await open(
            `${THEME}<div id="b" class="${area ? 'buttons-raised' : ''}">${button}</div>`,
          );
          const rest = await look(page);
          expect(rest).toMatchObject({ line, edge: edge(line) });
          await page.hover('#b button, #b a');
          expect(await look(page)).toMatchObject({
            line,
            edge: edge(line),
            y: rest.y,
          });
          await page.mouse.down();
          expect(await look(page)).toMatchObject({
            line,
            edge: 'none',
            y: rest.y + 2,
          });
          await page.close();
        }
      },
    );

    it('fills outlined and negative with the plain surface', async () => {
      for (const [variant, text] of [
        ['outlined', 'rgb(10, 11, 12)'],
        ['negative', 'rgb(4, 5, 6)'],
      ]) {
        const page = await open(
          `${THEME}<div id="b">${await label({ variant, raised: true })}</div>`,
        );
        expect(await look(page)).toMatchObject({
          fill: 'rgb(250, 250, 250)',
          text,
        });
        await page.hover('#b button');
        expect(await look(page)).toMatchObject({
          fill: 'rgb(240, 240, 240)',
          text,
        });
        await page.close();
      }
    });

    it('does not move when disabled, and leaves link and plain buttons alone', async () => {
      const page = await open(
        `${THEME}<div id="b">${await label({ raised: true, disabled: true })}</div>`,
      );
      const rest = await look(page);
      await page.hover('#b button', { force: true });
      await page.mouse.down();
      expect(await look(page)).toEqual(rest);
      await page.close();

      for (const props of [
        { variant: 'link', raised: true },
        { variant: 'unstyled', raised: true },
        { variant: 'primary' },
      ]) {
        const plain = await open(
          `${THEME}<div id="b">${await label(props)}</div>`,
        );
        expect((await look(plain)).edge).toBe('none');
        await plain.close();
      }
    });

    it('takes the height of the edge from --button-raise', async () => {
      const page = await open(
        `${THEME}<div id="b" class="buttons-raised" style="--button-raise: 4px">${await label({})}</div>`,
      );
      expect((await look(page)).edge).toBe(edge(strong, 4));
      await page.close();
    });
  });

  describe('window card', () => {
    const card = (props: object, body: string) =>
      renderToString(
        createSSRApp({
          render: () =>
            h(GTCard, { title: first, variant: 'window', ...props }, () =>
              h('div', { id: 'body', innerHTML: body }),
            ),
        }),
      );

    it('fill: the body takes the height below the title bar and scrolls inside', async () => {
      for (const content of ['', '<p style="height: 900px"></p>']) {
        const page = await open(
          `<div style="width: 400px; height: 300px">${await card({ fill: true }, content)}</div>`,
        );
        const m = await page.evaluate(() => {
          const box = (s: string) =>
            document.querySelector(s)!.getBoundingClientRect();
          const root = document.querySelector('.gt-card')!;
          const body = document.querySelector('.gt-card__body')!;
          return {
            card: box('.gt-card').height,
            inner: root.clientHeight - box('.gt-card__titlebar').height,
            innerWidth: root.clientWidth,
            body: box('.gt-card__body').height,
            width: box('.gt-card__body').width,
            scrolls: body.scrollHeight > body.clientHeight,
          };
        });
        expect(m.card).toBe(300);
        expect(m.body).toBe(m.inner);
        expect(m.width).toBe(m.innerWidth);
        expect(m.scrolls).toBe(content !== '');
        await page.close();
      }
    });

    it('centres the title in the whole bar, with a close button of 24px or more', async () => {
      const page = await open(
        `<div style="width: 400px">${await card({ closable: true, closePosition: 'start', closeIcon: 'box', titleAlign: 'center' }, '')}</div>`,
      );
      const [bar, title, close] = await Promise.all(
        ['titlebar', 'title', 'close'].map(part =>
          page.locator(`.gt-card__${part}`).boundingBox(),
        ),
      );
      const middle = (b: typeof bar) => b!.x + b!.width / 2;
      expect(Math.abs(middle(bar) - middle(title))).toBeLessThan(1);
      expect(close!.x).toBeLessThan(title!.x);
      expect(Math.min(close!.width, close!.height)).toBeGreaterThanOrEqual(24);
      await page.close();
    });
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
