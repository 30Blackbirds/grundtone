// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createSSRApp, h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { chromium, type Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import GTTable from './Table.vue';
import type { TableProps } from './types';
import { people } from '../../../../../fixtures/rockfaker';

// 🔴 Where GTTable stacks its rows (ClickUp 869fbfz8n). `stackBelow` picks a
// named step of the breakpoint scale; the default stays 40rem (640px). Each
// case renders the real component and asks, at a width just below and just
// above its threshold, whether the header row is hidden (rows stacked).
//
// Measured against the BUILT CSS (dist/index.css), which is what consumers get.
// It needs dist/ (turbo builds before test; CI's test job downloads it).

const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);

async function markup(props: Partial<TableProps>): Promise<string> {
  const app = createSSRApp({
    render: () =>
      h(GTTable, {
        columns: [
          { key: 'name', label: 'Name' },
          { key: 'role', label: 'Role' },
        ],
        rows: [{ name: people[0].fullName, role: 'Owner' }],
        ...props,
      }),
  });
  return renderToString(app);
}

type Case = {
  name: string;
  props: Partial<TableProps>;
  stackedAt: number;
  tableAt: number;
};

const CASES: Case[] = [
  {
    name: 'default (sm, 40rem)',
    props: { responsive: true },
    stackedAt: 640,
    tableAt: 641,
  },
  {
    name: 'md',
    props: { responsive: true, stackBelow: 'md' },
    stackedAt: 767,
    tableAt: 768,
  },
  {
    name: 'lg',
    props: { responsive: true, stackBelow: 'lg' },
    stackedAt: 1023,
    tableAt: 1024,
  },
  {
    name: 'xl',
    props: { responsive: true, stackBelow: 'xl' },
    stackedAt: 1279,
    tableAt: 1280,
  },
  {
    name: '2xl',
    props: { responsive: true, stackBelow: '2xl' },
    stackedAt: 1535,
    tableAt: 1536,
  },
];

/**
 * Without a browser: the media blocks of the built CSS that apply at `width`,
 * and whether one of them hides the header for the classes the markup carries.
 */
function stackedByCss(html: string, width: number): boolean {
  const wrapper =
    /<div class="([^"]*table-wrapper[^"]*)"/.exec(html)?.[1] ?? '';
  const classes = new Set(wrapper.split(/\s+/));
  const blocks = [
    ...CSS.matchAll(/@media \(width<=([\d.]+)(px|rem)\)\{([^@]*)\}/g),
  ];
  return blocks.some(([, value, unit, body]) => {
    const max = Number(value) * (unit === 'rem' ? 16 : 1);
    if (width > max) return false;
    const rules = [
      ...body!.matchAll(/((?:\.[\w-]+)+) \.table thead\{display:none\}/g),
    ];
    return rules.some(([, selector]) =>
      selector!
        .split('.')
        .filter(Boolean)
        .every(c => classes.has(c)),
    );
  });
}

describe('🔴 GTTable stacks below its breakpoint (built CSS, no browser)', () => {
  it('finds the stacking rules in the built CSS (the denominator)', () => {
    // One block for the default and one per named step above sm.
    const blocks = CSS.match(
      /@media \(width<=[\d.]+(px|rem)\)\{\.table-wrapper--responsive/g,
    );
    expect(blocks).toHaveLength(5);
  });

  it.each(CASES)('$name', async c => {
    const html = await markup(c.props);
    expect(stackedByCss(html, c.stackedAt), `${c.stackedAt}px`).toBe(true);
    expect(stackedByCss(html, c.tableAt), `${c.tableAt}px`).toBe(false);
  });

  it('does not stack without `responsive`, whatever stackBelow says', async () => {
    const html = await markup({ stackBelow: 'md' });
    expect(stackedByCss(html, 320)).toBe(false);
  });
});

// The same cases in a real browser. CI's test job installs chromium before the
// tests run; where it is not installed (sonar.yml's coverage run), this block
// is skipped and says so, and the cells above still run.
const hasChromium = existsSync(chromium.executablePath());
if (!hasChromium)
  console.warn(
    'table-stack.test.ts: chromium is not installed, the browser cells are SKIPPED ' +
      '(pnpm exec playwright install chromium).',
  );

describe.skipIf(!hasChromium)(
  '🔴 GTTable stacks below its breakpoint (chromium)',
  () => {
    let browser: Browser;
    beforeAll(async () => {
      browser = await chromium.launch();
    });
    afterAll(async () => {
      await browser?.close();
    });

    async function headerHidden(html: string, width: number): Promise<boolean> {
      const page = await browser.newPage({ viewport: { width, height: 600 } });
      await page.setContent(`<style>${CSS}</style>${html}`);
      const display = await page.$eval(
        'thead',
        el => getComputedStyle(el).display,
      );
      await page.close();
      return display === 'none';
    }

    it.each(CASES)('$name', async c => {
      const html = await markup(c.props);
      expect(await headerHidden(html, c.stackedAt), `${c.stackedAt}px`).toBe(
        true,
      );
      expect(await headerHidden(html, c.tableAt), `${c.tableAt}px`).toBe(false);
    });

    it('puts the values in one line, and hides a hidden label', async () => {
      const page = await browser.newPage({
        viewport: { width: 375, height: 600 },
      });
      await page.setContent(
        `<style>${CSS}</style>` +
          (await markup({
            responsive: true,
            columns: [
              { key: 'name', label: 'Name' },
              { key: 'role', label: 'A longer label', numeric: true },
              { key: 'menu', label: 'Actions', labelHidden: true },
            ],
            rows: [{ name: people[0].fullName, role: '3', menu: 'Edit' }],
          })),
      );
      const cells = await page.$$eval('tbody td', tds =>
        tds.map(td => {
          const text = document.createRange();
          text.selectNodeContents(td);
          return {
            text: Math.round(text.getBoundingClientRect().left),
            cell: td.getBoundingClientRect().left,
            label: getComputedStyle(td, '::before').width,
          };
        }),
      );
      expect(cells[1]!.text).toBe(cells[0]!.text);
      expect(cells[0]!.text).toBeLessThan(cells[0]!.cell + 187);
      expect(cells[2]!.label).toBe('1px');
      expect(cells[2]!.text).toBeLessThan(cells[2]!.cell + 24);
      await page.close();
    });

    it('gives the labels the width asked for, and the values the rest', async () => {
      const page = await browser.newPage({
        viewport: { width: 390, height: 600 },
      });
      const html = await markup({
        responsive: true,
        columns: [
          { key: 'name', label: 'Name' },
          { key: 'email', label: 'E-mail' },
        ],
        rows: [
          {
            name: people[0].fullName,
            email: 'someone.with.a.long.name@example.com',
          },
        ],
      });
      const measure = async (width?: string) => {
        await page.setContent(
          `<style>${CSS}</style>` +
            `<div style="${width ? `--gt-table-label-width: ${width}` : ''}">${html}</div>`,
        );
        return page.$$eval('tbody td', tds =>
          tds.map(td => {
            const text = document.createRange();
            text.selectNodeContents(td);
            const box = text.getBoundingClientRect();
            const style = getComputedStyle(td);
            const room =
              td.clientWidth -
              parseFloat(style.paddingLeft) -
              parseFloat(style.paddingRight);
            return {
              share: parseFloat(getComputedStyle(td, '::before').width) / room,
              label: parseFloat(getComputedStyle(td, '::before').width),
              left: Math.round(box.left),
              height: box.height,
            };
          }),
        );
      };

      const standard = await measure();
      for (const cell of standard) expect(cell.share).toBeCloseTo(0.35, 2);

      const narrow = await measure('4rem');
      expect(narrow.map(cell => cell.label)).toEqual([64, 64]);
      expect(narrow[0]!.left).toBe(narrow[1]!.left);
      expect(narrow[1]!.height).toBeLessThan(standard[1]!.height);
      await page.close();
    });

    it('wraps a value and a label too long for the card', async () => {
      const long = people[0].fullName.replaceAll(' ', '.').repeat(6);
      const page = await browser.newPage({
        viewport: { width: 375, height: 600 },
      });
      await page.setContent(
        `<style>${CSS}</style>` +
          (await markup({
            responsive: true,
            columns: [
              { key: 'name', label: 'Name' },
              { key: 'role', label: 'A label with far more words than usual' },
            ],
            rows: [{ name: long, role: long }],
          })),
      );
      const widths = await page.$eval('.table-wrapper', el => [
        el.scrollWidth,
        el.clientWidth,
      ]);
      expect(widths[0]).toBe(widths[1]);
      await page.close();
    });

    it('makes the labels as wide as the longest of them when asked to', async () => {
      const page = await browser.newPage({
        viewport: { width: 390, height: 600 },
      });
      const measure = async (label: string, width: number) => {
        await page.setViewportSize({ width, height: 600 });
        const html = await markup({
          responsive: true,
          fitLabels: true,
          columns: [
            { key: 'name', label: 'Name' },
            { key: 'role', label },
            { key: 'menu', label: 'Actions', labelHidden: true },
          ],
          rows: people
            .slice(0, 2)
            .map(p => ({ name: p.fullName, role: 'Owner', menu: 'Edit' })),
        });
        await page.setContent(`<style>${CSS}</style>${html}`);
        return page.evaluate(() => {
          const round = (n: number) => Math.round(n);
          const row = document.querySelector('tbody tr')!;
          return {
            stacked: getComputedStyle(row).display === 'grid',
            row: row.getBoundingClientRect().width,
            labels: [...document.querySelectorAll('tbody td')].map(td =>
              round(parseFloat(getComputedStyle(td, '::before').width)),
            ),
            values: [...document.querySelectorAll('.table__value')].map(el => {
              const text = document.createRange();
              text.selectNodeContents(el);
              return round(text.getBoundingClientRect().left);
            }),
            overflow:
              document.querySelector('.table-wrapper')!.scrollWidth -
              document.querySelector('.table-wrapper')!.clientWidth,
          };
        });
      };

      const short = await measure('Role', 390);
      const long = await measure('Role in the band', 390);
      expect(short.stacked).toBe(true);
      expect(short.labels[0]).toBe(short.labels[1]);
      expect(short.labels[0]).toBeLessThan(long.labels[0]!);
      for (const { values } of [short, long]) {
        // The values of both rows line up; the hidden label takes no room.
        expect(new Set([values[0], values[1], values[3], values[4]]).size).toBe(
          1,
        );
        expect(values[2]).toBeLessThan(values[0]!);
      }

      const tooLong = await measure('A label with far more words', 320);
      expect(tooLong.labels[0]).toBeLessThanOrEqual(tooLong.row / 2);
      expect(tooLong.overflow).toBe(0);

      expect((await measure('Role', 800)).stacked).toBe(false);
      await page.close();
    });
  },
);
