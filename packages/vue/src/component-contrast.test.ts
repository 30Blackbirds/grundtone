// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { chip, contrast, hex, tokens } from './atoms/Badge/badge-contrast';

// Contrast and paint order of three component rules, computed on the BUILT
// CSS that ships (dist/index.css), in light and dark mode. Needs `dist/`
// (turbo runs `build` before `test`).
//
// - File upload: the browse link sits on --color-surface-alt. A theme whose
//   primary passes 4.5:1 on --color-surface only (e.g. #eb536c on #2b2823,
//   4.18:1) failed there, so the link text is --color-text and the underline
//   carries the primary colour.
// - Media tile: the preview paints over an inset shadow on the tile, so the
//   selected ring is an overlay, and the check mark has its own surface ring.
// - Pagination: a disabled button dims with opacity, like Button and Input,
//   not with --color-text-tertiary (close to the normal colour in dark mode).

const css = readFileSync(
  fileURLToPath(new URL('../dist/index.css', import.meta.url)),
  'utf8',
);
const t = tokens(css);
const modes = ['light', 'dark'] as const;
const rule = (selector: string) => {
  const esc = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const m = css.match(new RegExp(`(?:^|[}\\s,])${esc}\\{([^}]*)\\}`));
  if (!m) throw new Error(`rule not found: ${selector}`);
  return m[1]!;
};
const color = (name: string, mode: (typeof modes)[number]) => {
  const v = t.get(name)?.[mode];
  if (!v) throw new Error(`--color-${name} not found`);
  return v;
};

describe('file upload browse link', () => {
  it.each(['.gt-file-upload__text', '.file-upload__text'])(
    '%s: link keeps the text colour, the underline is primary',
    sel => {
      expect(rule(`${sel} span`)).not.toMatch(/(?:^|;)color:/);
      expect(rule(`${sel} span`)).toMatch(
        /(?:^|;)text-decoration-color:var\(--color-primary\)/,
      );
      expect(rule(sel)).toContain('color:var(--color-text)');
    },
  );

  it.each(modes)(
    'text is >= 4.5:1 on the drop zone, also drag-over (%s)',
    mode => {
      const text = color('text', mode);
      const alt = color('surface-alt', mode);
      const dragover = chip(color('primary', mode), 6, alt);
      expect(contrast(text, alt)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(text, dragover)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(color('primary', mode), alt)).toBeGreaterThanOrEqual(3);
    },
  );

  it('positive control: primary text on surface-alt fails for a theme that passes on surface', () => {
    expect(contrast(hex('#eb536c'), hex('#2b2823'))).toBeLessThan(4.5);
  });
});

describe('media tile selected state', () => {
  it.each(['.gt-media-tile', '.media-tile'])(
    '%s: the ring is an overlay above the preview and takes no space',
    base => {
      const after =
        base === '.media-tile'
          ? '.media-tile[aria-selected=true]:after'
          : '.gt-media-tile--selected:after';
      const r = rule(after);
      expect(r).toContain('position:absolute');
      expect(r).toContain('inset:0');
      expect(r).toContain('pointer-events:none');
      expect(r).toMatch(/box-shadow:inset 0 0 0 2px var\(--color-primary\)/);
      expect(r).toContain('inset 0 0 0 4px var(--color-surface)');
      const selected =
        base === '.media-tile'
          ? '.media-tile[aria-selected=true]'
          : '.gt-media-tile--selected';
      expect(rule(selected)).not.toContain('box-shadow');
    },
  );

  it.each(['.gt-media-tile__check', '.media-tile__check'])(
    '%s has a surface ring',
    sel => {
      expect(rule(sel)).toContain('box-shadow:0 0 0 2px var(--color-surface)');
    },
  );

  it.each(modes)('ring and check mark are >= 3:1 (%s)', mode => {
    const primary = color('primary', mode);
    expect(contrast(primary, color('surface', mode))).toBeGreaterThanOrEqual(3);
    expect(contrast(color('on-primary', mode), primary)).toBeGreaterThanOrEqual(
      3,
    );
  });
});

describe('pagination disabled button', () => {
  it.each(['.gt-pagination__button', '.pagination__button'])(
    '%s dims with opacity, not with a text colour',
    sel => {
      const r = rule(`${sel}:disabled`);
      expect(r).toContain('opacity:.5');
      expect(r).toContain('cursor:not-allowed');
      expect(r).not.toContain('color:');
    },
  );
});
