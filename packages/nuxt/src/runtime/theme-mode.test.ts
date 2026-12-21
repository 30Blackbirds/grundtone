// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';

import {
  applyThemeAttribute,
  themeModeScript,
  toThemeMode,
  type ThemeModeConfig,
} from './theme-mode';

const root = document.documentElement;
const attribute = () => root.getAttribute('data-theme');

beforeEach(() => root.removeAttribute('data-theme'));

describe('toThemeMode', () => {
  it.each(['system', 'light', 'dark'] as const)('keeps %s', mode => {
    expect(toThemeMode(mode, 'light')).toBe(mode);
  });

  it.each([undefined, null, '', 'auto', 'DARK', 1, true, { mode: 'dark' }])(
    'falls back for %s',
    value => {
      expect(toThemeMode(value, 'dark')).toBe('dark');
    },
  );
});

describe('applyThemeAttribute', () => {
  it('sets light and dark, and has no attribute for system', () => {
    applyThemeAttribute('dark');
    expect(attribute()).toBe('dark');
    applyThemeAttribute('light');
    expect(attribute()).toBe('light');
    applyThemeAttribute('system');
    expect(root.hasAttribute('data-theme')).toBe(false);
  });
});

describe('themeModeScript', () => {
  function run(cookie: string, config: Partial<ThemeModeConfig> = {}) {
    const script = themeModeScript({
      cookieName: 'mode',
      default: 'system',
      ...config,
    });
    new Function('document', script)({ cookie, documentElement: root });
    return attribute();
  }

  it('applies the cookie, wherever it is in the list', () => {
    expect(run('mode=dark')).toBe('dark');
    expect(run('a=1; mode=light; b=2')).toBe('light');
  });

  it('ignores cookies whose name only ends or starts the same', () => {
    expect(run('my-mode=dark; mode2=dark')).toBeNull();
  });

  it('uses the default without a cookie or with an invalid one', () => {
    expect(run('')).toBeNull();
    expect(run('', { default: 'dark' })).toBe('dark');
    expect(run('mode=%3Cb%3E', { default: 'light' })).toBe('light');
  });

  it('removes a rendered attribute when the person chose system', () => {
    root.setAttribute('data-theme', 'dark');
    expect(run('mode=system', { default: 'dark' })).toBeNull();
  });

  it('uses the default when the browser refuses access to cookies', () => {
    const script = themeModeScript({ cookieName: 'mode', default: 'dark' });
    new Function('document', script)({
      documentElement: root,
      get cookie(): string {
        throw new Error('SecurityError');
      },
    });
    expect(attribute()).toBe('dark');
  });

  it('cannot be closed early by the cookie name', () => {
    expect(
      themeModeScript({ cookieName: '</script>', default: 'system' }),
    ).not.toContain('</script>');
  });
});
