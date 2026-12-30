// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { resolve } from 'node:path';
import { buildCatalog } from './catalog';
import { classesIn, commentAbove, publishedClasses } from './css-classes';
import { publishedScss } from './scss-api';
import { publishedExports } from './ts-exports';

// The catalog is generated from the vue source at publish time. These cells
// read the real repo, so a component that the scanner cannot see turns red
// here instead of being silently missing from the published server.
const root = resolve(__dirname, '../../..');
const catalog = buildCatalog(root);
const byName = new Map(catalog.components.map(c => [c.name, c]));

// These two compile the stylesheet and type check the sources once more, which
// takes seconds in a coverage run on a slow machine. Read here, like the
// catalog, they do not count against the time limit of a single test.
const classNames = publishedClasses(root);
const exportNames = publishedExports(root);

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

    it('has the dark value of each colour that changes in dark mode', () => {
      const { tokens, dark } = groups.get('colors')!;
      expect(dark!.desk).toMatch(/^#/);
      expect(Object.keys(dark!).length).toBeGreaterThan(20);
      for (const [key, value] of Object.entries(dark!)) {
        expect(tokens, key).toHaveProperty(key);
        expect(value, key).not.toBe(tokens[key]);
      }
    });
  });

  describe('CSS classes', () => {
    const classes = new Map(
      catalog.css.flatMap(g => g.classes.map(c => [c.name, c])),
    );
    const group = (name: string, kind: string) =>
      catalog.css.find(g => g.name === name && g.kind === kind)!;

    it('has every class of the published stylesheet', () => {
      expect(classNames.size).toBeGreaterThan(4000);
      const listed = new Set(
        [...classes.values()].flatMap(c => [
          c.name,
          ...(c.variants ?? []).map(v => `${v}:${c.name}`),
        ]),
      );
      expect([...classNames].filter(name => !listed.has(name))).toEqual([]);
      expect([...listed].filter(name => !classNames.has(name))).toEqual([]);
    });

    it('gives a utility its declarations and prefixes', () => {
      expect(classes.get('p-4')).toMatchObject({
        css: 'padding: 1rem',
        variants: expect.arrayContaining(['sm', '2xl', 'cq-md']),
      });
      expect(classes.get('bg-surface-alt')!.variants).toContain('hover');
    });

    it('takes the description from the comment above the rule', () => {
      expect(classes.get('card--fill')!.description).toMatch(
        /as high as the container/,
      );
      // Written with :is() and with a nested selector
      expect(classes.get('btn-raised')!.description).toMatch(/Raises one/);
      expect(classes.get('buttons-raised')!.description).toMatch(/Raises one/);
      // "Sizes" only heads the rules that follow
      expect(classes.get('input--sm')!.description).toBeUndefined();
    });

    it('lists the optional custom properties, not the tokens', () => {
      expect(group('button', 'element').cssVars).toEqual([
        { name: '--button-raise', default: '2px' },
      ]);
      expect(
        catalog.css.flatMap(g => g.cssVars).map(v => v.name),
      ).not.toContain('--color-primary');
    });

    it('links the docs page of a group that has one', () => {
      expect(group('card', 'component').docsUrl).toBe(
        'https://docs.grundtone.dev/web/c-card.html',
      );
      expect(group('button', 'element').docsUrl).toBe(
        'https://docs.grundtone.dev/web/el-button.html',
      );
    });

    it('reads escaped class names', () => {
      expect(classesIn('.w-1\\/2:hover')).toEqual(['w-1/2']);
      expect(classesIn('.\\32 xl\\:p-4 > .cq-md\\:p-4')).toEqual([
        '2xl:p-4',
        'cq-md:p-4',
      ]);
    });

    it('stops a comment at a ruler', () => {
      expect(
        commentAbove(['// --- Section ---', '// Two', '// lines', '.a {'], 4),
      ).toBe('Two lines');
    });
  });

  describe('SCSS mixins and functions', () => {
    const scss = new Map(catalog.scss.map(d => [`${d.kind} ${d.name}`, d]));

    it('has every mixin and function of scss/lib', () => {
      const published = publishedScss(root);
      expect(published.mixin.length).toBeGreaterThan(30);
      expect(published.function.length).toBeGreaterThan(20);
      expect([...scss.keys()].sort()).toEqual(
        (['mixin', 'function'] as const)
          .flatMap(kind => published[kind].map(name => `${kind} ${name}`))
          .sort(),
      );
    });

    it('describes each one', () => {
      expect(catalog.scss.filter(d => !d.description).map(d => d.name)).toEqual(
        [],
      );
    });

    it('gives the parameters with their defaults', () => {
      expect(scss.get('mixin button-raised')!.signature).toBe(
        "($line: 'border-strong')",
      );
      expect(scss.get('mixin media-breakpoint-between')!.signature).toBe(
        '($lower, $upper, $breakpoints: $grid-breakpoints)',
      );
      expect(scss.get('mixin sr-only')!.signature).toBe('()');
    });
  });

  describe('exports', () => {
    const exports = new Map(catalog.exports.map(e => [e.name, e]));

    it('has every export of core, utils and vue that is not a component', () => {
      const missing = [...exportNames].filter(
        name => !exports.has(name) && !byName.has(name),
      );
      expect(missing).toEqual([]);
      expect(catalog.exports.length).toBeGreaterThan(300);
    });

    it('describes each function and constant', () => {
      expect(
        catalog.exports
          .filter(e => e.kind !== 'type' && !e.description)
          .map(e => e.name),
      ).toEqual([]);
    });

    it('gives signature and import path', () => {
      expect(exports.get('createFocusTrap')).toMatchObject({
        kind: 'function',
        importPath: '@grundtone/utils',
        signature:
          '(container: HTMLElement, options?: FocusTrapOptions): FocusTrap',
      });
      expect(exports.get('useTheme')).toMatchObject({
        kind: 'function',
        importPath: '@grundtone/vue',
        signature: '(): ThemeProviderContext',
      });
      expect(exports.get('MenuBarMenu')!.signature).toMatch(
        /^interface MenuBarMenu \{[^]*items: MenuBarEntry\[\]/,
      );
    });

    it('lists a re-export once, from the package that defines it', () => {
      const required = catalog.exports.filter(e => e.name === 'required');
      expect(required.map(e => e.importPath)).toEqual(['@grundtone/utils']);
    });
  });
});
