// Reads the pixel set: one text file per icon in src/icons/pixel, 16 lines of 16
// characters, `#` for a pixel and `.` for none. Repo-side tooling like
// svg-source.ts, shared by the generator and the tests.

import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { ParsedIcon } from './svg-source';

export const PIXEL_GRID = 16;

/** The rows of one drawing. Throws when it is not 16 by 16 of `#` and `.`. */
export function parsePixels(raw: string, name: string): string[] {
  const rows = raw.trimEnd().split(/\r?\n/);
  const valid =
    rows.length === PIXEL_GRID &&
    rows.every(row => row.length === PIXEL_GRID && /^[#.]+$/.test(row));
  if (!valid) {
    throw new Error(
      `Pixel icon "${name}" must be ${PIXEL_GRID} lines of ${PIXEL_GRID} characters, "#" or "."`,
    );
  }
  return rows;
}

/**
 * One horizontal stroke per run of pixels. A stroke, not a filled shape: the
 * icon components put the colour on the root's `stroke`, so the pixels follow
 * the `color` prop on every platform. Width and caps are set here because the
 * root's 1.5 and round caps would blur the grid.
 */
export function pixelBody(rows: string[]): string {
  const d = rows
    .flatMap((row, y) =>
      [...row.matchAll(/#+/g)].map(
        run => `M${run.index} ${y}.5h${run[0].length}`,
      ),
    )
    .join('');
  return `<path d="${d}" stroke-width="1" stroke-linecap="butt" shape-rendering="crispEdges"/>`;
}

/**
 * The pixel drawing of every icon in `icons`, in the same order. Throws when an
 * icon has no drawing or a drawing has no icon, so the two sets stay equal.
 */
export function collectPixelIcons(
  dir: string,
  icons: ParsedIcon[],
): ParsedIcon[] {
  const drawings = new Set(
    readdirSync(dir)
      .filter(file => file.endsWith('.txt'))
      .map(file => file.slice(0, -'.txt'.length)),
  );
  const names = new Set(icons.map(icon => icon.name));
  const missing = [...names].filter(name => !drawings.has(name));
  const unknown = [...drawings].filter(name => !names.has(name));
  if (missing.length || unknown.length) {
    throw new Error(
      `The pixel set must match the line set. Missing: ${missing.join(', ') || 'none'}. Without a line icon: ${unknown.join(', ') || 'none'}.`,
    );
  }
  return icons.map(({ name, category }) => ({
    name,
    category,
    viewBox: `0 0 ${PIXEL_GRID} ${PIXEL_GRID}`,
    body: pixelBody(
      parsePixels(readFileSync(resolve(dir, `${name}.txt`), 'utf-8'), name),
    ),
  }));
}
