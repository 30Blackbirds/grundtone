import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import BarChart from './BarChart.vue';
import { niceTicks } from './scale';
import type { BarChartProps } from './types';

const BASE = '.gt-bar-chart';
const days = (values: number[], tick = true) =>
  values.map((value, i) => ({
    label: `${i + 1} December`,
    value,
    ...(tick && { tick: `${i + 1}/12` }),
  }));
const render = (props: Partial<BarChartProps> = {}) =>
  mount(BarChart, {
    props: { label: 'Requests per day', items: days([10, 0, 1200]), ...props },
  });
type Chart = ReturnType<typeof render>;
const plot = (w: Chart) => w.get('[role=slider]');
const valueText = (w: Chart) => plot(w).attributes('aria-valuetext');
const tooltip = (w: Chart) => {
  const el = w.find(`${BASE}__tooltip`);
  return el.exists() ? el.text() : null;
};
const texts = (w: Chart, selector: string) =>
  w.findAll(selector).map(el => el.text());

describe('niceTicks', () => {
  it.each([
    [4210, true, [0, 1500, 3000, 4500]],
    [3, true, [0, 1, 2, 3]],
    [1, true, [0, 1]],
    [4, true, [0, 2, 4]],
    [0.6, false, [0, 0.2, 0.4, 0.6]],
    [30, true, [0, 10, 20, 30]],
  ])('%s gives round values that reach it', (max, whole, ticks) => {
    expect(niceTicks(max, whole)).toEqual(ticks);
  });

  it.each([0, -1, NaN, Infinity])('has only zero for %s', max => {
    expect(niceTicks(max, true)).toEqual([0]);
  });
});

describe('GTBarChart', () => {
  it('has the numbers in a table for screen readers', () => {
    const w = render({ labelHeader: 'Date', valueHeader: 'Requests' });
    const table = w.get('.sr-only table');
    expect(table.get('caption').text()).toBe('Requests per day');
    expect(texts(w, 'thead th')).toEqual(['Date', 'Requests']);
    expect(texts(w, 'tbody tr')).toEqual([
      '1 December10',
      '2 December0',
      '3 December1,200',
    ]);
  });

  it('writes the values in the locale, or with formatValue', () => {
    expect(texts(render({ locale: 'da-DK' }), 'td')).toContain('1.200');
    const w = render({ formatValue: v => `${v} MB` });
    expect(texts(w, 'td')).toContain('1200 MB');
    expect(texts(w, `${BASE}__values span`)[0]).toBe('0 MB');
  });

  it('draws a day with nothing as its own kind of bar', () => {
    const bars = render({ marked: 2 }).findAll(`${BASE}__bar`);
    expect(bars).toHaveLength(3);
    expect(bars.map(b => b.classes('gt-bar-chart__bar--zero'))).toEqual([
      false,
      true,
      false,
    ]);
    expect(bars.map(b => b.classes('gt-bar-chart__bar--marked'))).toEqual([
      false,
      false,
      true,
    ]);
  });

  it('is measured from zero to the uppermost line, or the highest bar', () => {
    const heights = (axis: boolean) =>
      render({ items: days([5, 30, 25]), axis })
        .findAll<HTMLElement>(`${BASE}__bar`)
        .map(b => Math.round(parseFloat(b.element.style.height)));
    expect(heights(true)).toEqual([17, 100, 83]);
    expect(render({ axis: false }).find(`${BASE}__values`).exists()).toBe(
      false,
    );
    expect(heights(false)).toEqual([17, 100, 83]);
  });

  it('says so when every day is zero, and when there are no days', () => {
    const zero = render({ items: days([0, 0]), emptyText: 'No requests' });
    expect(zero.get(`${BASE}__empty`).text()).toBe('No requests');
    expect(zero.findAll(`${BASE}__bar`)).toHaveLength(2);
    expect(zero.find(`${BASE}__values`).exists()).toBe(false);
    const none = render({ items: [] });
    expect(none.get(`${BASE}__empty`).text()).toBe('Nothing yet');
    expect(none.find('[role=slider], table').exists()).toBe(false);
    expect(render().find(`${BASE}__empty`).exists()).toBe(false);
  });

  it('counts a value below zero or without a number as nothing', () => {
    const w = render({ items: days([-5, NaN, 5]) });
    expect(w.findAll(`${BASE}__bar--zero`)).toHaveLength(2);
  });

  it('thins the texts under many bars, and keeps the last', () => {
    const w = render({ items: days(Array(28).fill(1)) });
    const shown = texts(w, `${BASE}__tick`);
    expect(shown.length).toBeLessThanOrEqual(10);
    expect(shown[shown.length - 1]).toBe('28/12');
    const narrow = w.findAll(`${BASE}__tick:not(${BASE}__tick--wide)`);
    expect(narrow.length).toBeLessThanOrEqual(5);
    expect(narrow[narrow.length - 1]!.text()).toBe('28/12');
  });

  it('thins them also when some bars have no text', () => {
    const items = days(Array(28).fill(1)).map((item, i) =>
      i % 9 === 0 ? { ...item, tick: undefined } : item,
    );
    const w = render({ items });
    const shown = texts(w, `${BASE}__tick`);
    const all = items.flatMap(({ tick }, i) => (tick ? [{ tick, i }] : []));
    const at = shown.map(text => all.find(({ tick }) => tick === text)!.i);
    expect(shown.length).toBeLessThanOrEqual(10);
    expect(at[at.length - 1]).toBe(all[all.length - 1]!.i);
    expect(at.slice(1).every((i, n) => i - at[n]! >= 3)).toBe(true);
    const narrow = w.findAll(`${BASE}__tick:not(${BASE}__tick--wide)`);
    expect(narrow.length).toBeLessThanOrEqual(5);
  });

  it('keeps a few texts, however close they are', () => {
    const items = days(Array(28).fill(1)).map((item, i) =>
      i > 23 ? item : { ...item, tick: undefined },
    );
    const w = render({ items });
    expect(texts(w, `${BASE}__tick`)).toHaveLength(4);
    expect(w.find(`${BASE}__tick--wide`).exists()).toBe(false);
  });

  it('shows the texts that were given, or the first and last label', () => {
    const items = days(Array(28).fill(1), false);
    expect(texts(render({ items }), `${BASE}__tick`)).toEqual([
      '1 December',
      '28 December',
    ]);
    const chosen = items.map((item, i) =>
      i === 4 ? { ...item, tick: 'moved' } : item,
    );
    expect(texts(render({ items: chosen }), `${BASE}__tick`)).toEqual([
      'moved',
    ]);
  });
});

describe('the value of a bar in GTBarChart', () => {
  it('shows on hover and goes again', async () => {
    const w = render();
    expect(tooltip(w)).toBeNull();
    await w.findAll(`${BASE}__slot`)[1]!.trigger('pointerenter');
    expect(tooltip(w)).toBe('0 2 December');
    await plot(w).trigger('pointerleave');
    expect(tooltip(w)).toBeNull();
  });

  it('shows on focus, from the marked bar or the last', async () => {
    const w = render({ marked: 0 });
    await plot(w).trigger('focus');
    expect(tooltip(w)).toBe('10 1 December');
    await plot(w).trigger('blur');
    expect(tooltip(w)).toBeNull();
    expect(valueText(render())).toBe('3 December: 1,200');
  });

  it('follows the arrow keys, Home and End, and stops at the ends', async () => {
    const w = render();
    await plot(w).trigger('focus');
    const press = async (key: string) => {
      await plot(w).trigger('keydown', { key });
      return valueText(w);
    };
    expect(await press('ArrowRight')).toBe('3 December: 1,200');
    expect(await press('ArrowLeft')).toBe('2 December: 0');
    expect(tooltip(w)).toBe('0 2 December');
    expect(await press('Home')).toBe('1 December: 10');
    expect(await press('ArrowLeft')).toBe('1 December: 10');
    expect(await press('End')).toBe('3 December: 1,200');
  });

  it('is closed with Escape, which then goes no further', async () => {
    let heard = 0;
    const w = render();
    w.element.addEventListener('keydown', () => heard++);
    await plot(w).trigger('focus');
    await plot(w).trigger('keydown', { key: 'Escape' });
    expect(tooltip(w)).toBeNull();
    expect(heard).toBe(0);
    await plot(w).trigger('keydown', { key: 'Escape' });
    expect(heard).toBe(1);
  });

  it('stays after a tap', async () => {
    const w = render();
    await w.findAll(`${BASE}__slot`)[0]!.trigger('click');
    await plot(w).trigger('pointerleave');
    expect(tooltip(w)).toBe('10 1 December');
  });

  it('survives that the bars become fewer', async () => {
    const w = render();
    await plot(w).trigger('focus');
    await w.setProps({ items: days([7]) });
    expect(valueText(w)).toBe('1 December: 7');
    await w.setProps({ items: [] });
    expect(tooltip(w)).toBeNull();
  });
});
