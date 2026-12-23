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
    ['GTCommandPalette', 'molecule', ['transition', 'closeIcon']],
    ['GTConfirmDialog', 'molecule', ['variant', 'closeIcon']],
    ['GTModal', 'molecule', ['variant', 'closeIcon', 'size', 'initialFocus']],
    ['GTOverflowMenu', 'molecule', ['open', 'items', 'groups']],
    ['GTMenuBar', 'molecule', ['menus', 'ariaLabel']],
    [
      'GTTreeView',
      'molecule',
      ['items', 'expanded', 'selected', 'label', 'actionsLabel'],
    ],
    [
      'GTSplitPane',
      'molecule',
      ['orientation', 'size', 'unit', 'min', 'endMin', 'collapsible'],
    ],
    [
      'GTSortableList',
      'molecule',
      [
        'items',
        'modelValue',
        'itemKey',
        'itemText',
        'disabled',
        'ariaLabel',
        'moveUpLabel',
        'moveDownLabel',
        'handleLabel',
        'announce',
      ],
    ],
    [
      'GTStatusLamp',
      'atom',
      ['state', 'label', 'labelHidden', 'stateLabel', 'pulse', 'size'],
    ],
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
    ['GTPagination', 'molecule', ['page', 'pageSize', 'total', 'showPages']],
    ['GTPageHeader', 'molecule', ['title', 'description', 'level']],
    ['GTStack', 'atom', ['gap', 'as']],
    ['GTCluster', 'atom', ['gap', 'align', 'justify', 'as']],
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

  it('shows the dot props on GTOverflowMenu', () => {
    const names = byName.get('GTOverflowMenu')!.props.map(p => p.name);
    expect(names).toEqual(expect.arrayContaining(['dotLabel', 'triggerDot']));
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

  it('lists GTWeekCalendar as a molecule with its props', () => {
    const doc = byName.get('GTWeekCalendar');
    expect(doc).toBeDefined();
    expect(doc!.kind).toBe('molecule');
    expect(doc!.summary).toMatch(/calendar/i);
    expect(doc!.props.map(p => p.name)).toEqual(
      expect.arrayContaining(['events', 'date', 'view', 'timeZone', 'labels']),
    );
  });

  it('shows the upload progress props on GTFileUpload', () => {
    const names = byName.get('GTFileUpload')!.props.map(p => p.name);
    expect(names).toEqual(
      expect.arrayContaining(['uploads', 'retryLabel', 'uploadDoneLabel']),
    );
  });

  it('leaves slot scope types out of the props', () => {
    const names = byName.get('GTMenuBar')!.props.map(p => p.name);
    expect(names).toContain('menus');
    expect(names).not.toContain('open');
  });

  it("names the source folder, shared by a folder's components", () => {
    expect(byName.get('GTAccordion')!.folder).toBe('molecules/Accordion');
    expect(byName.get('GTAccordionItem')!.folder).toBe('molecules/Accordion');
    expect(byName.get('GTBadge')!.folder).toBe('atoms/Badge');
  });

  describe('tokens', () => {
    const groups = new Map(catalog.tokens.map(g => [g.category, g]));

    it.each([
      ['colors', 'color', 'primary'],
      ['space', 'space', 'md'],
      ['radius', 'radius', 'md'],
      ['shadow', 'shadow', 'md'],
      ['z-index', 'z', 'modal'],
      ['duration', 'duration', 'fast'],
      ['easing', '', 'ease-out'],
      ['font-family', 'font-family', 'mono'],
      ['font-size', 'font-size', 'base'],
      ['font-weight', 'font-weight', 'bold'],
      ['line-height', 'line-height', 'normal'],
      ['border-width', 'border-width', 'thin'],
    ])('lists the %s group', (category, prefix, key) => {
      const group = groups.get(category);
      expect(group, category).toBeDefined();
      expect(group!.cssVarPrefix).toBe(prefix);
      expect(Object.keys(group!.tokens)).toContain(key);
    });

    it('reads values from the generated defaults', () => {
      expect(groups.get('space')!.tokens.md).toBe('1rem');
      expect(groups.get('z-index')!.tokens.modal).toBe('1050');
      expect(groups.get('duration')!.tokens.fast).toBe('150ms');
      expect(groups.get('border-width')!.tokens.thin).toBe('1px');
    });

    it('lists the desk and title bar stripe colours with their light values', () => {
      const colors = groups.get('colors')!.tokens;
      expect(colors.desk).toBe('#e9ecef');
      expect(colors['desk-dot']).toBe('#ced4da');
      expect(colors['titlebar-stripe']).toBe('#dee2e6');
    });

    it('keeps commas inside parentheses: rgba and cubic-bezier values', () => {
      expect(groups.get('colors')!.tokens['surface-overlay']).toBe(
        'rgba(255, 255, 255, 0.95)',
      );
      expect(groups.get('colors')!.tokens['modal-backdrop']).toBe(
        'rgba(0, 0, 0, 0.5)',
      );
      expect(groups.get('easing')!.tokens['ease-out']).toBe(
        'cubic-bezier(0, 0, 0.2, 1)',
      );
    });

    it('lists the hard shadow parts, and builds the hard shadow from them', () => {
      const shadow = groups.get('shadow')!.tokens;
      expect(shadow['hard-x']).toBe('4px');
      expect(shadow['hard-y']).toBe('4px');
      expect(shadow['hard-color']).toBe('var(--color-border-strong)');
      expect(shadow.hard).toBe(
        'var(--shadow-hard-x) var(--shadow-hard-y) 0 0 var(--shadow-hard-color)',
      );
    });

    it('keeps multi-line values on one line', () => {
      const shadow = groups.get('shadow')!.tokens;
      expect(shadow.none).toBe('none');
      expect(shadow.md).toMatch(/^0 4px 6px -1px rgba\(0, 0, 0, 0\.1\), 0 2px/);
      expect(groups.get('font-family')!.tokens.mono).toBe(
        "'IBM Plex Mono', 'Courier New', monospace",
      );
    });

    it('has a value for every space key the CSS defines', () => {
      expect(Object.keys(groups.get('space')!.tokens)).toEqual([
        'xs',
        'sm',
        'md',
        'lg',
        'xl',
        '2xl',
        '3xl',
        '4xl',
      ]);
    });
  });
});
