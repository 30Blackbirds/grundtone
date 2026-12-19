// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

// The window card holds forms and content, so its body is normal body text
// (base size, --color-text). The other variants keep the small muted
// description style. Measured on the BUILT CSS (dist/index.css), which is what
// consumers get. It needs dist/ (turbo builds before test).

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

describe('GTCard body text', () => {
  it('uses body text tokens in the window variant', () => {
    const body = declarations('.gt-card--window .gt-card__body');
    expect(body).toMatch(/font-size:\s*var\(--font-size-base\)/);
    expect(body).toMatch(/color:\s*var\(--color-text\)(?!-)/);
  });

  it('keeps the small muted description style for the other variants', () => {
    const body = declarations('.gt-card__body');
    expect(body).toMatch(/font-size:\s*var\(--font-size-sm\)/);
    expect(body).toMatch(/color:\s*var\(--color-text-secondary\)/);
    for (const variant of ['raised', 'bordered', 'flat']) {
      expect(CSS).not.toContain(`.gt-card--${variant} .gt-card__body`);
    }
  });
});
