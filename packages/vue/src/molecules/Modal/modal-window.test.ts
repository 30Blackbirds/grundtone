// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

// The window modal must look like the window card: same frame and title bar,
// from the same mixins, so a theme restyles both through tokens. Measured on
// the BUILT CSS (dist/index.css), which is what consumers get. It needs dist/
// (turbo builds before test).

const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);

const declarations = (selector: string): string => {
  const escaped = selector
    .replace(/[\\.]/g, m => `\\${m}`)
    .replace(/\s+/g, '\\s*');
  const match = CSS.match(
    new RegExp(`(?:^|[}\\s])${escaped}\\s*\\{([^}]*)\\}`),
  );
  return match?.[1] ?? '';
};

const FRAME = [
  /background:\s*var\(--color-surface-raised\)/,
  /border:\s*var\(--border-width-medium\) solid var\(--color-border-strong\)/,
  /box-shadow:\s*var\(--shadow-hard\)/,
];

const TITLEBAR = [
  /background:\s*var\(--color-surface-alt\)/,
  /border-bottom:\s*var\(--border-width-medium\) solid var\(--color-border-strong\)/,
];

describe('GTModal window variant', () => {
  it('uses the window card frame tokens', () => {
    const card = declarations('.gt-card--window');
    const modal = declarations('.gt-modal__dialog--window');
    for (const rule of FRAME) {
      expect(card).toMatch(rule);
      expect(modal).toMatch(rule);
    }
    expect(modal).toMatch(/border-radius:\s*var\(--radius-lg\)/);
  });

  it('uses the window card title bar tokens', () => {
    const card = declarations('.gt-card__titlebar');
    const modal = declarations('.gt-modal__dialog--window .gt-modal__header');
    for (const rule of TITLEBAR) {
      expect(card).toMatch(rule);
      expect(modal).toMatch(rule);
    }
  });

  it('rises for as long as the backdrop fades, from the rise tokens', () => {
    const timing =
      /(gt-[a-z-]+) var\(--rise-duration,\s*var\(--duration-base\)\) var\(--ease-out\)/;
    const animation = (selector: string) =>
      declarations(selector).match(timing)?.[1];
    expect(animation('.gt-modal--rise-enter-active')).toBe('gt-fade-in');
    expect(animation('.gt-modal--rise-enter-active .gt-modal__dialog')).toBe(
      'gt-rise',
    );
  });

  it.each(['.gt-modal', '.modal'])(
    '%s: the close button is 24px or more, however small the box is',
    base => {
      const button = declarations(`${base}__close`);
      expect(button).toMatch(/min-width:\s*24px/);
      expect(button).toMatch(/min-height:\s*24px/);
      const box = declarations(
        `${base}__dialog--window ${base}__close--box:before`,
      );
      expect(box).toMatch(/width:\s*var\(--titlebar-close-size,\s*\.75rem\)/);
      expect(box).toMatch(
        /border:\s*var\(--border-width-medium\) solid var\(--color-text\)/,
      );
    },
  );

  it('keeps the default dialog unchanged', () => {
    const dialog = declarations('.gt-modal__dialog');
    expect(dialog).toMatch(/max-width:\s*32rem/);
    expect(dialog).toMatch(/box-shadow:\s*var\(--shadow-lg\)/);
  });
});
