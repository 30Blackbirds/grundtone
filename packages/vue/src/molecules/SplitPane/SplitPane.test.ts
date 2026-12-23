import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { renderToString } from '@vue/server-renderer';
import { createSSRApp, h } from 'vue';
import SplitPane from './SplitPane.vue';
import { paneBounds, readSplit, writeSplit } from './split-pane';
import { bands, venues } from '../../../../../fixtures/rockfaker';

const KEY = `split-${bands[0]!.name}`;

let wrapper: VueWrapper;
beforeEach(() => localStorage.clear());
afterEach(() => {
  wrapper?.unmount();
  vi.restoreAllMocks();
});

function mountPane(props: Record<string, unknown> = {}) {
  wrapper = mount(SplitPane, {
    props,
    slots: {
      start: () => h('p', bands[1]!.name),
      end: () => h('p', venues[0]!.name),
    },
    attachTo: document.body,
  });
  return wrapper;
}

const divider = () => wrapper.find('[role="separator"]');
const start = () => wrapper.find('.gt-split-pane__pane--start');
const sizes = () => wrapper.emitted('update:size')?.map(e => e[0]) ?? [];

/** Gives the root a layout box; jsdom has none. */
function stubRect(width: number, height = 400) {
  vi.spyOn(
    wrapper.element as HTMLElement,
    'getBoundingClientRect',
  ).mockReturnValue({
    left: 0,
    top: 0,
    width,
    height,
    right: width,
    bottom: height,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  });
}

function pointer(type: string, init: Record<string, number> = {}) {
  const e = new MouseEvent(type, { bubbles: true, ...init }) as PointerEvent;
  Object.defineProperty(e, 'pointerId', { value: 1 });
  return e;
}

describe('paneBounds', () => {
  it('combines the first pane limits with what the second pane needs', () => {
    expect(paneBounds({ total: 100 })).toEqual({ lo: 0, hi: 100 });
    expect(paneBounds({ total: 100, min: 20, endMin: 30 })).toEqual({
      lo: 20,
      hi: 70,
    });
    expect(paneBounds({ total: 1000, endMax: 600, max: 500 })).toEqual({
      lo: 400,
      hi: 500,
    });
  });

  it('ignores the second pane until the container is measured', () => {
    expect(paneBounds({ total: 0, min: 120, endMin: 200 })).toEqual({
      lo: 120,
      hi: Infinity,
    });
  });
});

describe('split storage', () => {
  it('round-trips and rejects junk', () => {
    writeSplit(KEY, { size: 30, collapsed: true });
    expect(readSplit(KEY)).toEqual({ size: 30, collapsed: true });
    localStorage.setItem(KEY, '{"size":"wide"}');
    expect(readSplit(KEY)).toBeNull();
    localStorage.setItem(KEY, 'not json');
    expect(readSplit(KEY)).toBeNull();
  });
});

describe('SplitPane', () => {
  it('renders a separator for the first pane with its value', () => {
    mountPane({ size: 30, min: 10, max: 80 });
    expect(divider().attributes()).toMatchObject({
      tabindex: '0',
      'aria-orientation': 'vertical',
      'aria-controls': start().attributes('id'),
      'aria-label': 'Resize panes',
      'aria-valuenow': '30',
      'aria-valuemin': '10',
      'aria-valuemax': '80',
      'aria-valuetext': '30%',
    });
    expect(start().attributes('style')).toContain('--gt-split-pane-size: 30%');
    expect(wrapper.text()).toContain(bands[1]!.name);
    expect(wrapper.text()).toContain(venues[0]!.name);
  });

  it('turns the separator for a vertical split', () => {
    mountPane({ orientation: 'vertical' });
    expect(wrapper.classes()).toContain('gt-split-pane--vertical');
    expect(divider().attributes('aria-orientation')).toBe('horizontal');
  });

  it('steps with arrows and goes to the limits with Home and End', async () => {
    mountPane({ min: 20, max: 70 });
    await divider().trigger('keydown', { key: 'ArrowRight' });
    await divider().trigger('keydown', { key: 'ArrowDown' });
    await divider().trigger('keydown', { key: 'ArrowLeft' });
    await divider().trigger('keydown', { key: 'Home' });
    await divider().trigger('keydown', { key: 'End' });
    await divider().trigger('keydown', { key: 'ArrowRight' });
    expect(sizes()).toEqual([55, 60, 55, 20, 70]);
    expect(divider().attributes('aria-valuenow')).toBe('70');
  });

  it('leaves shortcuts with a modifier to the browser', async () => {
    mountPane();
    await divider().trigger('keydown', { key: 'ArrowLeft', altKey: true });
    expect(sizes()).toEqual([]);
  });

  it('uses the step prop and px units', async () => {
    mountPane({ unit: 'px', defaultSize: 240, step: 8, min: 200 });
    await divider().trigger('keydown', { key: 'ArrowLeft' });
    expect(sizes()).toEqual([232]);
    expect(divider().attributes('aria-valuetext')).toBe('232 px');
    expect(start().attributes('style')).toContain('232px');
  });

  it('collapses and restores with Enter when collapsible', async () => {
    mountPane({ collapsible: true, size: 40, collapsedText: 'Hidden' });
    await divider().trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('update:collapsed')).toEqual([[true]]);
    expect(start().attributes('hidden')).toBeDefined();
    expect(divider().attributes('aria-valuenow')).toBe('0');
    expect(divider().attributes('aria-valuetext')).toBe('Hidden');
    await divider().trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('update:collapsed')).toEqual([[true], [false]]);
    expect(start().attributes('hidden')).toBeUndefined();
    expect(divider().attributes('aria-valuenow')).toBe('40');
  });

  it('ignores Enter when not collapsible', async () => {
    mountPane();
    await divider().trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('update:collapsed')).toBeUndefined();
  });

  it('resets to defaultSize on double-click', async () => {
    mountPane({ defaultSize: 35, collapsible: true });
    await divider().trigger('keydown', { key: 'End' });
    await divider().trigger('keydown', { key: 'Enter' });
    await divider().trigger('dblclick');
    expect(sizes().at(-1)).toBe(35);
    expect(wrapper.emitted('update:collapsed')!.at(-1)).toEqual([false]);
  });

  it('follows a pointer drag with pointer capture', async () => {
    mountPane({ min: 10, max: 90 });
    stubRect(800);
    const el = divider().element as HTMLElement;
    el.setPointerCapture = vi.fn();
    el.releasePointerCapture = vi.fn();
    el.dispatchEvent(pointer('pointerdown', { clientX: 400, button: 0 }));
    await flushPromises();
    expect(el.setPointerCapture).toHaveBeenCalledWith(1);
    expect(wrapper.classes()).toContain('gt-split-pane--dragging');
    el.dispatchEvent(pointer('pointermove', { clientX: 200 }));
    el.dispatchEvent(pointer('pointermove', { clientX: 20 }));
    el.dispatchEvent(pointer('pointerup', { clientX: 20 }));
    await flushPromises();
    expect(sizes()).toEqual([25, 10]);
    expect(el.releasePointerCapture).toHaveBeenCalledWith(1);
    el.dispatchEvent(pointer('pointermove', { clientX: 600 }));
    expect(sizes()).toHaveLength(2);
  });

  it('drags in px along the vertical axis', async () => {
    mountPane({ orientation: 'vertical', unit: 'px', endMin: 100 });
    stubRect(800, 400);
    const el = divider().element as HTMLElement;
    el.dispatchEvent(pointer('pointerdown', { clientY: 100, button: 0 }));
    el.dispatchEvent(pointer('pointermove', { clientY: 380 }));
    await flushPromises();
    // 400 high, the end pane keeps 100.
    expect(sizes()).toEqual([300]);
  });

  it('remembers the split under persistKey', async () => {
    mountPane({ persistKey: KEY, collapsible: true });
    await divider().trigger('keydown', { key: 'ArrowLeft' });
    expect(readSplit(KEY)).toEqual({ size: 45, collapsed: false });
    wrapper.unmount();

    writeSplit(KEY, { size: 25, collapsed: true });
    mountPane({ persistKey: KEY, collapsible: true });
    await flushPromises();
    expect(sizes()).toEqual([25]);
    expect(wrapper.emitted('update:collapsed')).toEqual([[true]]);
    expect(start().attributes('hidden')).toBeDefined();
  });

  it('does not write while dragging, only when the drag ends', async () => {
    mountPane({ persistKey: KEY });
    stubRect(1000);
    const el = divider().element as HTMLElement;
    el.dispatchEvent(pointer('pointerdown', { clientX: 500, button: 0 }));
    el.dispatchEvent(pointer('pointermove', { clientX: 300 }));
    await flushPromises();
    expect(readSplit(KEY)).toBeNull();
    el.dispatchEvent(pointer('pointerup', { clientX: 300 }));
    await flushPromises();
    expect(readSplit(KEY)).toEqual({ size: 30, collapsed: false });
  });

  it('stacks without a divider below stackBelow', async () => {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(
      new DOMRect(0, 0, 375, 600),
    );
    mountPane({ stackBelow: 600 });
    await flushPromises();
    expect(wrapper.classes()).toContain('gt-split-pane--stacked');
    expect(divider().exists()).toBe(false);
    expect(start().attributes('style')).toBeUndefined();
  });

  it('renders on the server without touching storage', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () => h(SplitPane, { size: 30, persistKey: KEY }),
      }),
    );
    expect(html).toContain('role="separator"');
    expect(html).toContain('aria-valuenow="30"');
  });
});
