// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  describeKey,
  isApplePlatform,
  isTypingTarget,
  keyLabel,
  matchesKeys,
  normaliseKey,
  parseKeys,
} from './keys';

const key = (init: KeyboardEventInit) => new KeyboardEvent('keydown', init);

describe('parseKeys', () => {
  it('splits a combination on +', () => {
    expect(parseKeys('mod+k')).toEqual(['mod', 'k']);
    expect(parseKeys(' mod + shift + p ')).toEqual(['mod', 'shift', 'p']);
  });

  it('treats a trailing + as the plus key', () => {
    expect(parseKeys('mod++')).toEqual(['mod', '+']);
    expect(parseKeys('+')).toEqual(['+']);
  });

  it('takes an array and drops empty keys', () => {
    expect(parseKeys(['mod', '', 'k'])).toEqual(['mod', 'k']);
    expect(parseKeys('')).toEqual([]);
  });
});

describe('normaliseKey', () => {
  it('maps aliases to one canonical name', () => {
    expect(normaliseKey('Cmd')).toBe('mod');
    expect(normaliseKey('Escape')).toBe('esc');
    expect(normaliseKey('ArrowUp')).toBe('up');
    expect(normaliseKey('Option')).toBe('alt');
    expect(normaliseKey('K')).toBe('k');
  });
});

describe('describeKey and keyLabel', () => {
  it('uses Apple symbols and names on Apple platforms', () => {
    expect(describeKey('mod', true)).toEqual({ symbol: '⌘', name: 'Command' });
    expect(describeKey('alt', true)).toEqual({ symbol: '⌥', name: 'Option' });
  });

  it('uses words elsewhere', () => {
    expect(describeKey('mod', false)).toEqual({ symbol: 'Ctrl', name: 'Ctrl' });
    expect(describeKey('shift', false).symbol).toBe('Shift');
  });

  it('shares symbols for named keys and capitalises letters', () => {
    expect(describeKey('enter', false).symbol).toBe('↵');
    expect(describeKey('Escape', true).symbol).toBe('Esc');
    expect(describeKey('k', false)).toEqual({ symbol: 'K', name: 'K' });
  });

  it('lets the caller name keys', () => {
    expect(describeKey('up', false, { up: 'Arrow up' }).name).toBe('Arrow up');
    expect(describeKey('space', false, { space: 'Space' }).symbol).toBe(
      'Space',
    );
  });

  it('keyLabel is the visible symbol', () => {
    expect(keyLabel('mod', true)).toBe('⌘');
    expect(keyLabel('mod', false)).toBe('Ctrl');
    expect(keyLabel('k', false)).toBe('K');
  });
});

describe('matchesKeys', () => {
  it('maps mod to Command on Apple and Ctrl elsewhere', () => {
    expect(matchesKeys(key({ key: 'k', metaKey: true }), 'mod+k', true)).toBe(
      true,
    );
    expect(matchesKeys(key({ key: 'k', ctrlKey: true }), 'mod+k', true)).toBe(
      false,
    );
    expect(matchesKeys(key({ key: 'k', ctrlKey: true }), 'mod+k', false)).toBe(
      true,
    );
  });

  it('requires modifiers that are not named to be up', () => {
    expect(
      matchesKeys(
        key({ key: 'k', ctrlKey: true, shiftKey: true }),
        'mod+k',
        false,
      ),
    ).toBe(false);
    expect(matchesKeys(key({ key: 'k' }), 'k', false)).toBe(true);
  });

  it('compares keys case-insensitively through aliases', () => {
    expect(
      matchesKeys(
        key({ key: 'P', ctrlKey: true, shiftKey: true }),
        'mod+shift+p',
        false,
      ),
    ).toBe(true);
    expect(matchesKeys(key({ key: 'Escape' }), 'esc', false)).toBe(true);
    expect(matchesKeys(key({ key: 'j', ctrlKey: true }), 'mod+k', false)).toBe(
      false,
    );
  });

  it('matches on modifiers alone when no main key is named', () => {
    expect(matchesKeys(key({ key: 'x', altKey: true }), 'alt', false)).toBe(
      true,
    );
  });
});

describe('isApplePlatform', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('detects Apple platforms from userAgentData, platform or user agent', () => {
    vi.stubGlobal('navigator', { userAgentData: { platform: 'macOS' } });
    expect(isApplePlatform()).toBe(true);
    vi.stubGlobal('navigator', { platform: 'iPhone' });
    expect(isApplePlatform()).toBe(true);
    vi.stubGlobal('navigator', { platform: '', userAgent: 'X11; Linux' });
    expect(isApplePlatform()).toBe(false);
  });

  it('is false without a navigator', () => {
    vi.stubGlobal('navigator', undefined);
    expect(isApplePlatform()).toBe(false);
  });
});

describe('isTypingTarget', () => {
  const el = (html: string): Element => {
    const host = document.createElement('div');
    host.innerHTML = html;
    document.body.append(host);
    return host.firstElementChild as Element;
  };
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it.each([
    '<input>',
    '<input type="text">',
    '<input type="email">',
    '<input type="search">',
    '<input type="number">',
    '<input type="PASSWORD">',
    '<textarea></textarea>',
    '<select></select>',
    '<div contenteditable></div>',
    '<div contenteditable="true"></div>',
    '<div contenteditable="plaintext-only"></div>',
    '<div role="textbox"></div>',
    '<div role="combobox"></div>',
    '<div contenteditable="true"><span id="in">x</span></div>',
  ])('is true for %s', html => {
    const root = el(html);
    expect(isTypingTarget(root.querySelector('#in') ?? root)).toBe(true);
  });

  it.each([
    '<input type="checkbox">',
    '<input type="radio">',
    '<input type="button">',
    '<input type="submit">',
    '<input type="range">',
    '<button></button>',
    '<a href="#">x</a>',
    '<div></div>',
    '<div contenteditable="false"></div>',
    '<div role="button"></div>',
  ])('is false for %s', html => {
    expect(isTypingTarget(el(html))).toBe(false);
  });

  it('is false for null, window and non-element targets', () => {
    expect(isTypingTarget(null)).toBe(false);
    expect(isTypingTarget(window)).toBe(false);
    expect(isTypingTarget(document)).toBe(false);
  });
});
