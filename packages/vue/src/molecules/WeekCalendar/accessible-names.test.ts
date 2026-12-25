// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import type axe from 'axe-core';
import { chromium, type Browser } from 'playwright';
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import WeekCalendar from './WeekCalendar.vue';
import type { WeekCalendarEvent, WeekCalendarProps } from './types';
import { bands, people } from '../../../../../fixtures/rockfaker';

// WCAG 2.5.3: the visible text of a control is part of its accessible name.
// axe never reports this rule in jsdom, which has no layout, so it runs in
// chromium with the built CSS. Needs dist/, like built-css.test.ts.
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);
const AXE = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];
const RULE = 'label-content-name-mismatch';

const hasChromium = existsSync(chromium.executablePath());
if (!hasChromium)
  console.warn(
    'accessible-names.test.ts: chromium is not installed, SKIPPED ' +
      '(pnpm exec playwright install chromium).',
  );

const at = (iso: string) => new Date(iso);
const NOW = at('2026-12-15T13:30:00Z');
const events: WeekCalendarEvent[] = [
  {
    id: 'first-slot', // shares its cell with the marker
    start: at('2026-12-15T08:00:00Z'),
    end: at('2026-12-15T10:00:00Z'),
    title: bands[0].name,
    subtitle: people[0].fullName,
    tag: 'External',
  },
  {
    id: 'half-hours',
    start: at('2026-12-15T11:30:00Z'),
    end: at('2026-12-15T13:00:00Z'),
    title: bands[1].name,
    tag: 'Loan',
    state: 'pending',
  },
  {
    id: 'no-title',
    start: at('2026-12-15T15:00:00Z'),
    end: at('2026-12-15T16:00:00Z'),
    state: 'held',
  },
];

describe.skipIf(!hasChromium)('GTWeekCalendar names in chromium', () => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await chromium.launch();
  }, 60_000);
  afterAll(async () => {
    await browser?.close();
  });

  async function check(props: Partial<WeekCalendarProps>, width = 1200) {
    const html = await renderToString(
      createSSRApp(WeekCalendar, {
        events,
        date: NOW,
        now: NOW,
        timeZone: 'UTC',
        dayMarker: () => 'Free',
        ...props,
      }),
    );
    const page = await browser.newPage({ viewport: { width, height: 1000 } });
    await page.setContent(
      `<html lang="en"><title>t</title><style>${CSS}</style><main>${html}</main></html>`,
    );
    await page.addScriptTag({ path: AXE });
    const result = await page.evaluate(async tags => {
      const { axe: run } = window as unknown as { axe: typeof axe };
      const { violations, passes, incomplete } = await run.run('main', {
        runOnly: tags,
        rules: { 'color-contrast': { enabled: false } },
      });
      const brief = (list: typeof violations) =>
        list.map(v => `${v.id}: ${v.nodes.map(n => n.html).join('\n')}`);
      return {
        violations: brief(violations),
        incomplete: brief(incomplete),
        passes: passes.map(v => v.id),
      };
    }, TAGS);
    await page.close();
    return result;
  }

  it.each([
    ['day', 1200],
    ['week', 1200],
    ['month', 1200],
    ['day', 400],
    ['week', 400],
  ] as const)('%s view, %i px wide', async (view, width) => {
    const { violations, incomplete, passes } = await check({ view }, width);
    expect(violations).toEqual([]);
    expect(incomplete.filter(id => id.startsWith(RULE))).toEqual([]);
    // The rule did look at something.
    expect(passes).toContain(RULE);
  });

  it('eventLabel can build a matching name from the time it is given', async () => {
    const { violations } = await check({
      eventLabel: (e, time) =>
        ['Booking', time, e.title, e.subtitle, e.tag].filter(Boolean).join(' '),
    });
    expect(violations).toEqual([]);
  });

  it('negative control: a name without the visible text is reported', async () => {
    const { violations } = await check({ eventLabel: () => 'Booking' });
    expect(violations.join()).toContain(RULE);
  });
});
