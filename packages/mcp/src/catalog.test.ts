// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { resolve } from 'node:path';
import { buildCatalog } from './catalog';

// The catalog is generated from the vue source at publish time. These cells
// read the real repo, so a component that the scanner cannot see turns red
// here instead of being silently missing from the published server.
const root = resolve(__dirname, '../../..');
const catalog = buildCatalog(root);
const byName = new Map(catalog.components.map(c => [c.name, c]));

describe('mcp catalog', () => {
  it('reads the vue package version', () => {
    expect(catalog.vueVersion).toMatch(/^\d+\.\d+\.\d+/);
  });

  it.each([
    ['GTAvatar', 'atom', ['name', 'src', 'size', 'shape', 'decorative']],
    ['GTCheckList', 'atom', ['items', 'okLabel', 'notOkLabel']],
    ['GTCountdown', 'atom', ['seconds', 'until', 'paused']],
    ['GTDivider', 'atom', ['label', 'spacing']],
    ['GTNavLink', 'molecule', ['href', 'to', 'as', 'current', 'dot']],
    ['GTNavList', 'molecule', []],
    ['GTKbd', 'atom', ['keys', 'label', 'keyNames', 'platform', 'size']],
    [
      'GTCommandPalette',
      'molecule',
      ['open', 'groups', 'query', 'filter', 'loading', 'error', 'emptyText'],
    ],
    ['GTModal', 'molecule', ['variant', 'size', 'initialFocus']],
    ['GTOverflowMenu', 'molecule', ['items', 'groups']],
    [
      'GTEmptyState',
      'molecule',
      ['title', 'text', 'icon', 'headingLevel', 'live'],
    ],
    [
      'GTTable',
      'molecule',
      ['loading', 'skeletonRows', 'loadingLabel', 'emptyText', 'editLabel'],
    ],
    ['GTSearchField', 'molecule', ['size', 'debounce']],
  ])('lists %s as a %s with its props', (name, kind, props) => {
    const doc = byName.get(name);
    expect(doc, name).toBeDefined();
    expect(doc!.kind).toBe(kind);
    const names = doc!.props.map(p => p.name);
    for (const prop of props) expect(names, `${name}.${prop}`).toContain(prop);
  });

  it('describes the GTCard window variant', () => {
    const variant = byName.get('GTCard')!.props.find(p => p.name === 'variant');
    expect(variant?.type).toBe('CardVariant');
    expect(variant?.description).toMatch(/\bwindow\b/);
    expect(variant?.description).toMatch(/titlebar/);
  });

  it('shows the dot label on GTOverflowMenu', () => {
    const names = byName.get('GTOverflowMenu')!.props.map(p => p.name);
    expect(names).toContain('dotLabel');
  });

  it.each([
    ['GTDropZone', 'atom', ['accept', 'disabled', 'as']],
    ['GTFocusPoint', 'atom', ['modelValue', 'src', 'alt', 'label', 'hint']],
    ['GTFolderList', 'molecule', ['items', 'current', 'allLabel', 'droppable']],
    ['GTMediaGrid', 'molecule', ['items', 'selected', 'multiple', 'loading']],
    ['GTMediaTile', 'molecule', ['name', 'src', 'selected']],
  ])('lists the media component %s as a %s', (name, kind, props) => {
    const doc = byName.get(name);
    expect(doc, name).toBeDefined();
    expect(doc!.kind).toBe(kind);
    const names = doc!.props.map(p => p.name);
    for (const prop of props) expect(names, `${name}.${prop}`).toContain(prop);
  });

  it('shows the upload progress props on GTFileUpload', () => {
    const names = byName.get('GTFileUpload')!.props.map(p => p.name);
    expect(names).toEqual(
      expect.arrayContaining(['uploads', 'retryLabel', 'uploadDoneLabel']),
    );
  });
});
