import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount, type VueWrapper } from '@vue/test-utils';
import { createSSRApp, h, nextTick } from 'vue';
import { renderToString } from '@vue/server-renderer';
import Countdown from './Countdown.vue';
import { formatCountdown } from './format';

const BASE = 'gt-countdown';

const display = (w: VueWrapper) => w.find(`.${BASE}__display`).text();
const live = (w: VueWrapper) => w.find('[aria-live="polite"]').text();

async function advance(ms: number) {
  await vi.advanceTimersByTimeAsync(ms);
  await nextTick();
}

describe('formatCountdown', () => {
  it('formats minutes and seconds', () => {
    expect(formatCountdown(0)).toBe('0:00');
    expect(formatCountdown(65)).toBe('1:05');
    expect(formatCountdown(600)).toBe('10:00');
  });

  it('adds hours from one hour', () => {
    expect(formatCountdown(3605)).toBe('1:00:05');
  });

  it('treats negative input as zero', () => {
    expect(formatCountdown(-4)).toBe('0:00');
  });
});

describe('Countdown', () => {
  const mounted: VueWrapper[] = [];

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-01-01T12:00:00Z'));
  });

  afterEach(() => {
    mounted.splice(0).forEach(w => w.unmount());
    vi.useRealTimers();
  });

  function make(props: Record<string, unknown>, slots = {}) {
    const w = mount(Countdown, { props, slots });
    mounted.push(w);
    return w;
  }

  it('renders the starting time as m:ss', () => {
    const w = make({ seconds: 90 });
    expect(display(w)).toBe('1:30');
  });

  it('counts down once per second', async () => {
    const w = make({ seconds: 90 });
    await advance(1000);
    expect(display(w)).toBe('1:29');
    await advance(5000);
    expect(display(w)).toBe('1:24');
  });

  it('marks the visible time as a timer, which is not live', () => {
    const w = make({ seconds: 5 });
    const el = w.find(`.${BASE}__display`);
    expect(el.attributes('role')).toBe('timer');
    expect(el.attributes('aria-live')).toBeUndefined();
  });

  it('has a polite, atomic live region', () => {
    const w = make({ seconds: 5 });
    const region = w.find('[aria-live]');
    expect(region.attributes('aria-live')).toBe('polite');
    expect(region.attributes('aria-atomic')).toBe('true');
  });

  it('announces at the start, shortly after mount', async () => {
    const w = make({ seconds: 90 });
    expect(live(w)).toBe('');
    await advance(200);
    expect(live(w)).toBe('1:30');
  });

  it('does not announce every second', async () => {
    const w = make({ seconds: 200, announceAt: [] });
    await advance(200);
    const seen = new Set<string>();
    for (let i = 0; i < 15; i++) {
      await advance(1000);
      seen.add(live(w));
    }
    // Start announcement, then cleared; never one value per second.
    expect([...seen].filter(Boolean).length).toBeLessThanOrEqual(1);
  });

  it('announces on whole minutes and at the announceAt points', async () => {
    const w = make({ seconds: 62 });
    await advance(2000);
    expect(live(w)).toBe('1:00');
    await advance(30_000);
    expect(live(w)).toBe('0:30');
    await advance(20_000);
    expect(live(w)).toBe('0:10');
  });

  it('announces zero and emits done once', async () => {
    const w = make({ seconds: 3 });
    await advance(3000);
    expect(display(w)).toBe('0:00');
    expect(live(w)).toBe('0:00');
    expect(w.emitted('done')).toHaveLength(1);
    await advance(5000);
    expect(w.emitted('done')).toHaveLength(1);
  });

  it('emits tick with the seconds left', async () => {
    const w = make({ seconds: 3 });
    await advance(1000);
    expect(w.emitted('tick')![0]).toEqual([2]);
  });

  it('passes time and remaining to the default slot, in both places', async () => {
    const w = make(
      { seconds: 65 },
      {
        default: ({ time }: { time: string }) => `Prøv igen om ${time}`,
      },
    );
    expect(display(w)).toBe('Prøv igen om 1:05');
    await advance(200);
    expect(live(w)).toBe('Prøv igen om 1:05');
  });

  it('shows the done slot at zero', async () => {
    const w = make({ seconds: 1 }, { done: () => 'Du kan prøve igen nu' });
    await advance(1000);
    expect(display(w)).toBe('Du kan prøve igen nu');
    expect(live(w)).toBe('Du kan prøve igen nu');
  });

  it('counts to an until date', async () => {
    const w = make({ until: new Date(Date.now() + 120_000) });
    expect(display(w)).toBe('2:00');
    await advance(60_000);
    expect(display(w)).toBe('1:00');
  });

  it('stops while paused and resumes where it stopped', async () => {
    const w = make({ seconds: 10 });
    await advance(2000);
    await w.setProps({ paused: true });
    await advance(5000);
    expect(display(w)).toBe('0:08');
    await w.setProps({ paused: false });
    await advance(1000);
    expect(display(w)).toBe('0:07');
  });

  it('restarts when seconds changes', async () => {
    const w = make({ seconds: 10 });
    await advance(3000);
    await w.setProps({ seconds: 30 });
    expect(display(w)).toBe('0:30');
  });

  it('stops ticking while the page is hidden and catches up after', async () => {
    const w = make({ seconds: 60 });
    const state = vi.spyOn(document, 'visibilityState', 'get');
    state.mockReturnValue('hidden');
    document.dispatchEvent(new Event('visibilitychange'));
    await advance(10_000);
    expect(display(w)).toBe('1:00');
    state.mockReturnValue('visible');
    document.dispatchEvent(new Event('visibilitychange'));
    await nextTick();
    // Real time kept running: the clock shows the time actually left.
    expect(display(w)).toBe('0:50');
    expect(live(w)).toBe('0:50');
    state.mockRestore();
  });

  it('emits done at mount when there is no time left', async () => {
    const w = make({ seconds: 0 });
    await nextTick();
    expect(w.emitted('done')).toHaveLength(1);
  });

  it('clears its timers on unmount', async () => {
    const w = make({ seconds: 10 });
    await advance(200);
    w.unmount();
    mounted.splice(mounted.indexOf(w), 1);
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe('Countdown SSR', () => {
  it('renders the start time and starts no timer on the server', async () => {
    vi.useFakeTimers();
    const app = createSSRApp({ render: () => h(Countdown, { seconds: 75 }) });
    const html = await renderToString(app);
    expect(html).toContain('1:15');
    expect(vi.getTimerCount()).toBe(0);
    vi.useRealTimers();
  });
});
