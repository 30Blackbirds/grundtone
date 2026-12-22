import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import { createSSRApp, h } from 'vue';
import { renderToString } from '@vue/server-renderer';
import Kbd from './Kbd.vue';
import { describeKey, matchesKeys, parseKeys } from '@grundtone/utils';

function setPlatform(platform: string) {
  vi.spyOn(navigator, 'platform', 'get').mockReturnValue(platform);
}

afterEach(() => {
  vi.restoreAllMocks();
});

const caps = (w: ReturnType<typeof mount>) =>
  w.findAll('.gt-kbd__key').map(k => k.text());
const name = (w: ReturnType<typeof mount>) => w.find('.sr-only').text();

describe('parseKeys', () => {
  it('splits a string combination', () => {
    expect(parseKeys('mod+k')).toEqual(['mod', 'k']);
    expect(parseKeys('mod + shift + p')).toEqual(['mod', 'shift', 'p']);
  });

  it('keeps a trailing plus as the plus key', () => {
    expect(parseKeys('mod++')).toEqual(['mod', '+']);
    expect(parseKeys('+')).toEqual(['+']);
  });

  it('takes an array as it is', () => {
    expect(parseKeys(['up', 'down'])).toEqual(['up', 'down']);
  });
});

describe('describeKey', () => {
  it('uses symbols and Apple names on Apple platforms', () => {
    expect(describeKey('mod', true)).toEqual({ symbol: '⌘', name: 'Command' });
    expect(describeKey('shift', true).symbol).toBe('⇧');
    expect(describeKey('alt', true)).toEqual({ symbol: '⌥', name: 'Option' });
    expect(describeKey('ctrl', true)).toEqual({ symbol: '⌃', name: 'Control' });
  });

  it('uses words elsewhere', () => {
    expect(describeKey('mod', false)).toEqual({ symbol: 'Ctrl', name: 'Ctrl' });
    expect(describeKey('alt', false).symbol).toBe('Alt');
    expect(describeKey('shift', false).symbol).toBe('Shift');
  });

  it('upper-cases letters and accepts aliases', () => {
    expect(describeKey('k', false)).toEqual({ symbol: 'K', name: 'K' });
    expect(describeKey('Cmd', true).symbol).toBe('⌘');
    expect(describeKey('Escape', false)).toEqual({
      symbol: 'Esc',
      name: 'Escape',
    });
  });

  it('has English default names for arrows, overridable', () => {
    expect(describeKey('up', false)).toEqual({ symbol: '↑', name: 'Up arrow' });
    expect(describeKey('up', false, { up: 'Arrow up' }).name).toBe('Arrow up');
  });
});

describe('matchesKeys', () => {
  const ev = (init: KeyboardEventInit) => new KeyboardEvent('keydown', init);

  it('treats mod as Meta on Apple and Ctrl elsewhere', () => {
    expect(matchesKeys(ev({ key: 'k', metaKey: true }), 'mod+k', true)).toBe(
      true,
    );
    expect(matchesKeys(ev({ key: 'k', ctrlKey: true }), 'mod+k', true)).toBe(
      false,
    );
    expect(matchesKeys(ev({ key: 'K', ctrlKey: true }), 'mod+k', false)).toBe(
      true,
    );
  });

  it('rejects extra modifiers', () => {
    expect(
      matchesKeys(
        ev({ key: 'k', ctrlKey: true, shiftKey: true }),
        'mod+k',
        false,
      ),
    ).toBe(false);
  });
});

describe('GTKbd', () => {
  it('renders a <kbd> with one keycap per key', () => {
    const w = mount(Kbd, { props: { keys: 'mod+k', platform: 'other' } });
    expect(w.element.tagName).toBe('KBD');
    expect(caps(w)).toEqual(['Ctrl', 'K']);
  });

  it('hides the keycaps and gives a readable name', () => {
    const w = mount(Kbd, { props: { keys: ['mod', 'k'], platform: 'other' } });
    expect(w.find('.gt-kbd__keys').attributes('aria-hidden')).toBe('true');
    expect(name(w)).toBe('Ctrl K');
  });

  it('shows Apple symbols with platform="apple"', () => {
    const w = mount(Kbd, { props: { keys: 'mod+shift+p', platform: 'apple' } });
    expect(caps(w)).toEqual(['⌘', '⇧', 'P']);
    expect(name(w)).toBe('Command Shift P');
  });

  it('detects an Apple platform after mount', async () => {
    setPlatform('MacIntel');
    const w = mount(Kbd, { props: { keys: 'mod+k' } });
    await nextTick();
    expect(caps(w)).toEqual(['⌘', 'K']);
    expect(name(w)).toBe('Command K');
  });

  it('stays on Ctrl elsewhere', async () => {
    setPlatform('Win32');
    const w = mount(Kbd, { props: { keys: 'mod+k' } });
    await nextTick();
    expect(caps(w)).toEqual(['Ctrl', 'K']);
  });

  it('renders the neutral non-Apple form on the server', async () => {
    setPlatform('MacIntel');
    const html = await renderToString(
      createSSRApp({ render: () => h(Kbd, { keys: 'mod+k' }) }),
    );
    expect(html).toContain('Ctrl');
    expect(html).not.toContain('⌘');
  });

  it('lets the accessible name be overridden', () => {
    const w = mount(Kbd, {
      props: { keys: 'mod+k', platform: 'other', label: 'Open search' },
    });
    expect(name(w)).toBe('Open search');
  });

  it('applies the size class', () => {
    const w = mount(Kbd, { props: { keys: 'esc', size: 'sm' } });
    expect(w.classes()).toContain('gt-kbd--sm');
  });
});
