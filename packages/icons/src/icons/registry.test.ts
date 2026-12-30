import { describe, expect, it } from 'vitest';
import { readdirSync, statSync } from 'node:fs';
import { join, basename } from 'node:path';
import { iconRegistry, type IconDefinition } from './registry.generated';
import { collectSvgs } from '../../scripts/svg-source';

const svgRoot = join(__dirname, 'svg');

function svgFiles(dir: string): string[] {
  return readdirSync(dir).flatMap(entry => {
    const full = join(dir, entry);
    return statSync(full).isDirectory()
      ? svgFiles(full)
      : entry.endsWith('.svg')
        ? [full]
        : [];
  });
}

// The registry keeps only viewBox and the inner body. The Icon components
// (vue atoms/Icon/Icon.vue, react-native components/Icon/Icon.tsx) apply the
// set's look on the root: stroke-width 1.5, round caps and joins, fill none.
// The attributes on each source file's own <svg> root are therefore NOT what
// renders (cookie.svg says stroke-width 2 and renders at 1.5). What would
// change the look is a BODY element carrying its own presentation attribute,
// e.g. a glyph pasted with stroke-width="2" on a path.
const PRESENTATION_ATTRS =
  /\s(stroke-width|stroke-linecap|stroke-linejoin|stroke|fill)=/;
describe('icon set', () => {
  const files = svgFiles(svgRoot);

  it('has a source file for every registry entry and vice versa', () => {
    expect(files.length).toBeGreaterThan(0);
    expect(files.map(f => basename(f, '.svg')).sort()).toEqual(
      Object.keys(iconRegistry).sort(),
    );
  });

  // 🔴 Name parity alone lets an edited SVG ship without regeneration: the
  // file name still matches, the committed registry still renders the old
  // drawing. CI's `test` job runs vitest on the committed registry (its build
  // artifact is dist/ only, so nothing regenerates it), so this cell sees what
  // was committed. It parses the sources with the generator's own parser.
  it('every registry entry matches its source file (body, viewBox, category)', () => {
    const sources = collectSvgs(svgRoot);
    expect(sources.length).toBe(files.length);
    const stale = sources
      .filter(src => {
        const entry = (iconRegistry as Record<string, IconDefinition>)[
          src.name
        ];
        return (
          !entry ||
          entry.body !== src.body ||
          entry.viewBox !== src.viewBox ||
          entry.category !== src.category
        );
      })
      .map(src => src.name);
    expect(stale, 'run `pnpm generate:icons` and commit the result').toEqual(
      [],
    );
  });

  it('includes the studio nav icons (Feather, [designer] 2026-09-17)', () => {
    for (const name of [
      'home',
      'folder',
      'users',
      'list',
      'key',
      'credit-card',
      'settings',
    ]) {
      const icon = iconRegistry[name as keyof typeof iconRegistry];
      expect(icon, name).toBeDefined();
      expect(icon.body.length, name).toBeGreaterThan(0);
      expect(icon.body, name).not.toMatch(/<svg|<\/svg>/);
    }
  });

  it('includes the app-shell icons, each in its category', () => {
    const expected: Record<string, string> = {
      plus: 'action',
      copy: 'action',
      'log-out': 'action',
      'sliders-horizontal': 'action',
      keyboard: 'action',
      mail: 'action',
      'message-square': 'action',
      tag: 'action',
      image: 'action',
      'chevron-down': 'navigation',
      'layout-grid': 'navigation',
      'book-open': 'navigation',
      'app-window': 'navigation',
      'help-circle': 'status',
      activity: 'status',
      user: 'object',
      box: 'object',
      'building-2': 'object',
      braces: 'object',
      rocket: 'object',
    };
    for (const [name, category] of Object.entries(expected)) {
      const icon = (iconRegistry as Record<string, IconDefinition>)[name];
      expect(icon?.category, name).toBe(category);
    }
  });

  it('includes globe, send and file-text, each in its category', () => {
    const expected: Record<string, string> = {
      globe: 'navigation',
      send: 'action',
      'file-text': 'action',
    };
    for (const [name, category] of Object.entries(expected)) {
      const icon = (iconRegistry as Record<string, IconDefinition>)[name];
      expect(icon?.category, name).toBe(category);
    }
  });

  it('includes the editing icons, each in its category', () => {
    const expected: Record<string, string> = {
      trash: 'action',
      refresh: 'action',
      link: 'action',
      maximize: 'action',
      minimize: 'action',
      pencil: 'action',
      play: 'action',
      download: 'action',
      'remove-formatting': 'action',
      'graduation-cap': 'object',
    };
    for (const [name, category] of Object.entries(expected)) {
      const icon = (iconRegistry as Record<string, IconDefinition>)[name];
      expect(icon?.category, name).toBe(category);
    }
  });

  it('includes the music, device and place icons, each in its category', () => {
    const expected: Record<string, string> = {
      undo: 'action',
      redo: 'action',
      filter: 'action',
      heart: 'action',
      bookmark: 'action',
      bell: 'action',
      camera: 'action',
      video: 'action',
      mic: 'action',
      'arrow-up': 'navigation',
      'arrow-down': 'navigation',
      'map-pin': 'navigation',
      clock: 'object',
      code: 'object',
      music: 'object',
      layers: 'object',
      monitor: 'object',
      tablet: 'object',
      smartphone: 'object',
      headphones: 'object',
      speaker: 'object',
      receipt: 'object',
      guitar: 'object',
      drum: 'object',
      amplifier: 'object',
      plug: 'object',
      door: 'object',
      parking: 'object',
      wifi: 'status',
    };
    for (const [name, category] of Object.entries(expected)) {
      const icon = (iconRegistry as Record<string, IconDefinition>)[name];
      expect(icon?.category, name).toBe(category);
    }
  });

  it('includes the list icons, each in its category', () => {
    for (const name of ['grip-vertical', 'more-horizontal']) {
      const icon = (iconRegistry as Record<string, IconDefinition>)[name];
      expect(icon?.category, name).toBe('action');
    }
  });

  it('includes the editor, theme, git and layout icons, each in its category', () => {
    const expected: Record<string, string> = {
      star: 'action',
      sun: 'action',
      moon: 'action',
      save: 'action',
      printer: 'action',
      'file-plus': 'action',
      files: 'action',
      'folder-plus': 'action',
      'more-vertical': 'action',
      minus: 'action',
      type: 'action',
      history: 'action',
      languages: 'action',
      'git-compare': 'action',
      columns: 'navigation',
      'panel-left': 'navigation',
      'panel-right': 'navigation',
      'git-branch': 'object',
      'git-commit': 'object',
      hash: 'object',
      lock: 'object',
      target: 'object',
    };
    for (const [name, category] of Object.entries(expected)) {
      const icon = (iconRegistry as Record<string, IconDefinition>)[name];
      expect(icon?.category, name).toBe(category);
    }
  });

  it.each(Object.entries(iconRegistry))(
    '%s renders with the set look (24px grid, no overrides)',
    (_, icon) => {
      expect(icon.viewBox).toBe('0 0 24 24');
      expect(icon.body).not.toMatch(PRESENTATION_ATTRS);
    },
  );
});
