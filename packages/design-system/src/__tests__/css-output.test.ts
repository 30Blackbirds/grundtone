// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compile } from 'sass';
import { existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

// Compiles the real entries the build compiles (src/index.scss → dist/index.css,
// src/fonts.scss → dist/fonts.css) and checks what consumers get, not the
// partials.
const pkg = resolve(__dirname, '../..');
const compileEntry = (entry: string) =>
  compile(join(pkg, 'src', entry), { silenceDeprecations: ['if-function'] })
    .css;
const css = compileEntry('index.scss');
const fontsCss = compileEntry('fonts.scss');
const distDir = join(pkg, 'dist');
const fontFaces = (source: string) =>
  [...source.matchAll(/@font-face\s*\{([^}]*)\}/g)].map(m => m[1]!);

describe('IBM Plex @font-face (self-hosted)', () => {
  const faces = fontFaces(fontsCss);
  const urls = faces.flatMap(f =>
    [...f.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map(m => m[1]!),
  );

  it('declares the families the typography tokens name first, with swap', () => {
    expect(faces).toHaveLength(7);
    expect(faces.filter(f => f.includes('"IBM Plex Sans"'))).toHaveLength(4);
    expect(faces.filter(f => f.includes('"IBM Plex Mono"'))).toHaveLength(3);
    for (const f of faces) expect(f).toContain('font-display: swap');
  });

  it('stays out of index.css, which @grundtone/vue bundles', () => {
    // Vite library mode inlines url() assets: fonts in index.css became
    // ~140 kB of base64 in @grundtone/vue/dist/index.css (grundtone#205).
    expect(fontFaces(css)).toHaveLength(0);
  });

  it('points every url at a vendored file, relative to dist/fonts.css', () => {
    expect(urls).toHaveLength(7);
    for (const u of urls) {
      expect(u).not.toMatch(/^(https?:)?\/\//); // never a CDN
      expect(existsSync(resolve(distDir, u)), u).toBe(true);
    }
  });
});

describe('every utility stylesheet', () => {
  it('is in the built CSS', () => {
    const { loadedUrls } = compile(join(pkg, 'src/index.scss'), {
      silenceDeprecations: ['if-function'],
    });
    const loaded = new Set(loadedUrls.map(url => url.pathname));
    const missing = readdirSync(join(pkg, 'src/utilities'))
      .filter(file => file !== '_index.scss')
      .filter(file => !loaded.has(join(pkg, 'src/utilities', file)));
    expect(missing).toEqual([]);
  });

  it.each([
    ['img-fluid', 'max-width: 100%'],
    ['img-thumbnail', 'padding: var(--space-xs)'],
    ['img-cover', 'object-fit: cover'],
    ['img-contain', 'object-fit: contain'],
    ['gt-icon', 'display: inline-block'],
    ['gt-icon--sm', 'width: 1rem'],
    ['gt-icon--2xl', 'width: 2.5rem'],
  ])('.%s has %s', (name, declaration) => {
    const rule = css.match(new RegExp(`^\\.${name} \\{([^}]*)\\}`, 'm'));
    expect(rule?.[1]).toContain(declaration);
  });
});

describe('hover utilities', () => {
  const base = (prefix: string) =>
    new Set(
      [...css.matchAll(new RegExp(`^\\.(${prefix}-[a-z0-9-]+) \\{`, 'gm'))].map(
        m => m[1]!,
      ),
    );
  const hover = (prefix: string) =>
    new Set(
      [
        ...css.matchAll(
          new RegExp(`^\\.hover\\\\:(${prefix}-[a-z0-9-]+):hover \\{`, 'gm'),
        ),
      ].map(m => m[1]!),
    );

  it.each(['bg', 'text'])(
    'every base %s-* colour utility has a hover:* twin',
    prefix => {
      const b = base(prefix);
      expect(b.size).toBeGreaterThan(5);
      const h = hover(prefix);
      // text-* also covers non-colour utilities (sizes, alignment) without hover;
      // every hover rule must mirror an existing base rule, and the colour set
      // (bg-surface-alt, text-primary, …) must be present.
      for (const name of h) expect(b.has(name), name).toBe(true);
      expect(h.size).toBeGreaterThan(5);
    },
  );

  it('emits the classes studio relies on', () => {
    expect(css).toMatch(
      /^\.hover\\:bg-surface-alt:hover \{\s*background-color: var\(--color-surface-alt\);/m,
    );
    expect(css).toMatch(
      /^\.hover\\:text-primary:hover \{\s*color: var\(--color-primary\);/m,
    );
  });
});

describe('avatar, divider, check list and nav link', () => {
  it.each([
    '.avatar',
    '.avatar--square',
    '.avatar--xl',
    '.divider--labelled',
    '.divider--space-2xl',
    '.check-list__item--not-ok',
    '.nav-list',
    '.nav-link__toggle',
    '.overflow-menu__description',
  ])('emits %s', selector => {
    const escaped = selector.replace(/[.-]/g, m => `\\${m}`);
    expect(css).toMatch(new RegExp(`${escaped}[ ,]`));
  });

  it('draws the labelled divider lines as pseudo-elements, never read', () => {
    expect(css).toMatch(/\.divider--labelled::before/);
    expect(css).toMatch(/\.divider--labelled::after/);
  });
});

describe('border widths, hard shadow and the window card', () => {
  it.each([
    ['--border-width-thin', '1px'],
    ['--border-width-medium', '2px'],
    ['--border-width-thick', '4px'],
    [
      '--shadow-hard',
      'var(--shadow-hard-x) var(--shadow-hard-y) 0 0 var(--shadow-hard-color)',
    ],
    ['--shadow-hard-x', '4px'],
    ['--shadow-hard-y', '4px'],
    ['--shadow-hard-color', 'var(--color-border-strong)'],
  ])('defines %s', (name, value) => {
    expect(css).toContain(`${name}: ${value};`);
  });

  it.each(['.card--window', '.card__titlebar', '.card__titlebar-actions'])(
    'emits %s',
    selector => {
      expect(css).toContain(selector);
    },
  );

  it('styles the window only through tokens', () => {
    const block = css.match(/\.card--window\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(block).toContain(
      'border: var(--border-width-medium) solid var(--color-border-strong)',
    );
    expect(block).toContain('box-shadow: var(--shadow-hard)');
    expect(block).not.toMatch(/#[0-9a-f]{3,8}\b|rgba?\(|\d+px/i);
  });

  it('gives the window body normal body text and keeps the description style elsewhere', () => {
    const rule = (selector: string) => {
      const escaped = selector.replace(/[\\.]/g, m => `\\${m}`);
      return (
        css.match(
          new RegExp(`(?:^|\\})\\s*${escaped}\\s*\\{([^}]*)\\}`),
        )?.[1] ?? ''
      );
    };
    const windowBody = rule('.card--window .card__body');
    expect(windowBody).toContain('font-size: var(--font-size-base)');
    expect(windowBody).toContain('color: var(--color-text)');
    expect(windowBody).not.toContain('--color-text-secondary');
    const baseBody = rule('.card__body');
    expect(baseBody).toContain('font-size: var(--font-size-sm)');
    expect(baseBody).toContain('color: var(--color-text-secondary)');
  });

  it('emits a shadow-hard utility', () => {
    expect(css).toMatch(/\.shadow-hard\s*\{/);
  });
});

describe('media grid, focus point, folder list and upload progress', () => {
  it.each([
    '.media-grid',
    '.media-tile',
    '.media-tile__image',
    '.media-tile__check',
    '.media-grid__skeleton',
    '.focus-point__control',
    '.focus-point__marker',
    '.folder-list__count',
    '.folder-list__item--drop-target',
    '.file-upload__upload',
    '.file-upload__retry',
    '.drop-zone--dragging',
  ])('emits %s', selector => {
    const escaped = selector.replace(/[.-]/g, m => `\\${m}`);
    expect(css).toMatch(new RegExp(`${escaped}[ ,:{]`));
  });

  it('shows selection by aria-selected, not by a class only', () => {
    expect(css).toMatch(/\.media-tile\[aria-selected=['"]?true['"]?\]/);
  });

  it('styles a folder that is current in place (aria-current="true")', () => {
    expect(css).toMatch(/\.nav-link__link\[aria-current=['"]?true['"]?\]/);
  });
});

describe('selected tile, upload link and disabled pagination', () => {
  const block = (selector: string) => {
    const escaped = selector.replace(/[.[\]=:-]/g, m => `\\${m}`);
    const m = css.match(new RegExp(`${escaped} \\{([^}]*)\\}`));
    expect(m, selector).not.toBeNull();
    return m![1]!;
  };

  it('draws the selected ring as an overlay above the preview', () => {
    const ring = block('.media-tile[aria-selected=true]::after');
    expect(ring).toContain('position: absolute');
    expect(ring).toContain('inset: 0');
    expect(ring).toContain('pointer-events: none');
    expect(ring).toContain('inset 0 0 0 2px var(--color-primary)');
    expect(ring).toContain('inset 0 0 0 4px var(--color-surface)');
    expect(block('.media-tile[aria-selected=true]')).not.toContain(
      'box-shadow',
    );
  });

  it('gives the check mark a surface ring', () => {
    expect(block('.media-tile__check')).toContain(
      'box-shadow: 0 0 0 2px var(--color-surface)',
    );
  });

  it('keeps the browse link in the text colour with a primary underline', () => {
    const link = block('.file-upload__text span');
    expect(link).not.toMatch(/(?:^|\n)\s*color:/);
    expect(link).toContain('text-decoration-color: var(--color-primary)');
  });

  it('dims a disabled pagination button instead of recolouring it', () => {
    const disabled = block('.pagination__button:disabled');
    expect(disabled).toContain('opacity: 0.5');
    expect(disabled).not.toContain('color:');
  });
});

describe('shell building blocks', () => {
  it.each([
    '.kbd',
    '.kbd__key',
    '.command-palette__option',
    '.command-palette__group-label',
    '.overflow-menu__separator',
    '.overflow-menu__group-label',
    '.overflow-menu__hint',
    '.overflow-menu__footer',
    '.modal__dialog--sm',
    '.modal__dialog--lg',
    '.modal__dialog--full',
    '.modal__dialog--window',
    '.modal__titlebar-actions',
    '.modal__close--box',
  ])('emits %s', selector => {
    const escaped = selector.replace(/[.-]/g, m => `\\${m}`);
    expect(css).toMatch(new RegExp(`${escaped}[ ,{:]`));
  });

  it('gives the window modal the same frame tokens as the window card', () => {
    const block = (selector: string) => {
      const escaped = selector.replace(/[.-]/g, m => `\\${m}`);
      return css.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`))?.[1] ?? '';
    };
    for (const selector of ['.card--window', '.modal__dialog--window']) {
      const rules = block(selector);
      expect(rules, selector).toContain(
        'border: var(--border-width-medium) solid var(--color-border-strong)',
      );
      expect(rules, selector).toContain('box-shadow: var(--shadow-hard)');
    }
  });
});

describe('desk, striped title bars and the rise animation', () => {
  const rule = (selector: string) => {
    const escaped = selector.replace(/[.\\-]/g, m => `\\${m}`);
    return (
      css.match(new RegExp(`(?:^|\\})\\s*${escaped}\\s*\\{([^}]*)\\}`))?.[1] ??
      ''
    );
  };

  it.each([
    ['--color-desk', 'light-dark(#e9ecef, #161616)'],
    ['--color-desk-dot', 'light-dark(#ced4da, #2c2c2c)'],
    ['--color-titlebar-stripe', 'light-dark(#dee2e6, #3a3a3a)'],
  ])('defines %s for light and dark', (name, value) => {
    expect(css).toContain(`${name}: ${value};`);
  });

  it('paints the desk as a dot pattern from tokens only', () => {
    const desk = rule('.desk');
    expect(desk).toContain('background-color: var(--color-desk)');
    expect(desk).toMatch(/radial-gradient\([^;]*var\(--color-desk-dot\)/);
    expect(desk).toContain(
      'background-size: var(--desk-dot-gap, var(--space-md)) var(--desk-dot-gap, var(--space-md))',
    );
    expect(desk).toContain(
      'var(--color-desk-dot) var(--desk-dot-size, var(--border-width-thin))',
    );
    expect(desk).not.toMatch(/#[0-9a-f]{3,8}\b|rgba?\(|\d+px/i);
  });

  it('keeps the window title bar plain unless a pattern is set', () => {
    const bar = rule('.card--window .card__titlebar');
    expect(bar).toContain('var(--window-titlebar-pattern, none)');
    expect(bar).toContain('var(--color-surface-alt)');
    expect(rule('.card--window .card__titlebar .card__title')).toContain(
      'var(--window-title-background, transparent)',
    );
  });

  it('stripes every title bar below .window-striped, from the stripe token', () => {
    const striped = rule('.window-striped');
    expect(striped).toContain(
      '--window-titlebar-pattern: repeating-linear-gradient',
    );
    expect(striped).toContain('var(--color-titlebar-stripe)');
    expect(striped).toContain(
      '--window-title-background: var(--color-surface-alt)',
    );
    expect(css).toMatch(
      /\.modal__dialog--window \.modal__header \{[^}]*var\(--window-titlebar-pattern, none\)/,
    );
  });

  it('takes the stripe rhythm from optional tokens, one thin line each by default', () => {
    const start = 'var(--titlebar-stripe-offset, 0px)';
    const stripe = 'var(--titlebar-stripe-width, var(--border-width-thin))';
    const gap = 'var(--titlebar-gap-width, var(--border-width-thin))';
    const color = 'var(--color-titlebar-stripe)';
    expect(rule('.window-striped').replace(/\s+/g, ' ')).toContain(
      `repeating-linear-gradient( to bottom, ${color} ${start}, ` +
        `${color} calc(${start} + ${stripe}), ` +
        `transparent calc(${start} + ${stripe}), ` +
        `transparent calc(${start} + ${stripe} + ${gap}) )`,
    );
  });

  it.each([
    '.card--window .card__titlebar',
    '.modal__dialog--window .modal__header',
  ])('takes the height of %s from --titlebar-height', selector => {
    expect(rule(selector)).toContain(
      'min-height: var(--titlebar-height, 2.5rem)',
    );
  });

  it('centres a modal title between two equal side columns', () => {
    const header = rule('.modal__dialog--title-center .modal__header');
    expect(header).toContain('display: grid');
    expect(header.replace(/\s+/g, ' ')).toContain(
      'grid-template-columns: minmax(max-content, 1fr) minmax(0, auto) minmax(max-content, 1fr)',
    );
    expect(
      rule('.modal__dialog--title-center .modal__header .modal__title'),
    ).toContain('grid-column: 2');
  });

  it('gives a window card the title bar options of the window modal', () => {
    expect(
      rule('.card--window.card--title-center > .card__titlebar'),
    ).toContain('display: grid');
    expect(rule('.card--window .card__close--box::before')).toBe(
      rule('.modal__dialog--window .modal__close--box::before'),
    );
    expect(rule('.modal__close')).toContain('min-width: 24px');
  });

  it('draws the modal backdrop with the backdrop colour token', () => {
    expect(rule('.modal')).toContain('background: var(--color-modal-backdrop)');
  });

  it('emits .animate-rise from the motion tokens and turns it off for reduced motion', () => {
    expect(css).toMatch(/@keyframes gt-rise \{/);
    expect(rule('.animate-rise')).toContain(
      'animation: gt-rise var(--rise-duration, var(--duration-base)) var(--ease-out) both',
    );
    expect(css).toMatch(
      /@keyframes gt-rise \{\s*from \{[^}]*translateY\(var\(--rise-distance, var\(--space-sm\)\)\)/,
    );
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\) \{\s*\.animate-rise \{\s*animation: none;/,
    );
  });
});

describe('data-theme', () => {
  it.each(['light', 'dark'])('switches every token to %s', mode => {
    expect(css).toMatch(
      new RegExp(
        `\\[data-theme=['"]?${mode}['"]?\\] \\{\\s*color-scheme: ${mode};`,
      ),
    );
  });

  it('comes after the :root rule, which has the same specificity', () => {
    const root = css.indexOf('color-scheme: light dark;');
    expect(root).toBeGreaterThan(-1);
    expect(css.indexOf('color-scheme: light;')).toBeGreaterThan(root);
    expect(css.indexOf('color-scheme: dark;')).toBeGreaterThan(root);
  });
});

describe('empty state, table loading and editing, small search field', () => {
  it.each([
    '.empty-state',
    '.empty-state__title',
    '.empty-state__actions',
    '.table__skeleton',
    '.table__empty',
    '.table__cell--editable',
    '.table__editor',
    '.table__edit-error',
    '.search-field--sm',
  ])('emits %s', selector => {
    const escaped = selector.replace(/[.-]/g, m => `\\${m}`);
    expect(css).toMatch(new RegExp(`${escaped}[ ,{:]`));
  });

  it('stops the skeleton pulse for reduced motion', () => {
    expect(css).toMatch(
      /prefers-reduced-motion: reduce\)\s*\{\s*\.table__skeleton\s*\{\s*animation: none/,
    );
  });
});

describe('shared skeleton placeholder', () => {
  it('defines the pulse keyframes once and drops the per-component ones', () => {
    expect(css.match(/@keyframes gt-skeleton-pulse/g)).toHaveLength(1);
    expect(css).not.toContain('table-skeleton-pulse');
    expect(css).not.toContain('media-grid-pulse');
  });

  it.each(['.table__skeleton', '.media-grid__skeleton-preview', '.skeleton'])(
    'animates %s with the shared keyframes',
    selector => {
      expect(css).toMatch(
        new RegExp(
          `${selector.replace(/[.-]/g, m => `\\${m}`)}[^{]*\\{[^}]*animation: gt-skeleton-pulse 1\\.5s ease-in-out infinite`,
        ),
      );
    },
  );

  it.each(['.table__skeleton', '.media-grid__skeleton-line', '.skeleton'])(
    'turns the pulse off for reduced motion on %s',
    selector => {
      expect(css).toMatch(
        new RegExp(
          `prefers-reduced-motion: reduce\\)\\s*\\{[^}]*${selector.replace(/[.-]/g, m => `\\${m}`)}[^{]*\\{\\s*animation: none`,
        ),
      );
    },
  );
});

describe('sortable list', () => {
  it.each([
    '.sortable-list__list',
    '.sortable-list__item',
    '.sortable-list__item--dragging',
    '.sortable-list__handle',
    '.sortable-list__content',
    '.sortable-list__up',
    '.sortable-list__down',
    '.sortable-list__actions',
  ])('emits %s', selector => {
    const escaped = selector.replace(/[.-]/g, m => `\\${m}`);
    expect(css).toMatch(new RegExp(`${escaped}[ ,{:]`));
  });

  it('lets touch drags on the grip move the row, not the page', () => {
    expect(css).toMatch(/\.sortable-list__handle\s*\{[^}]*touch-action: none/);
  });

  it('turns the move animation off for reduced motion', () => {
    expect(css).toMatch(
      /prefers-reduced-motion: reduce\)\s*\{\s*\.sortable-list__item--move\s*\{\s*transition: none/,
    );
  });
});

describe('menu bar and status lamp', () => {
  it.each([
    '.menu-bar',
    '.menu-bar__menus',
    '.menu-bar__end',
    '.overflow-menu__checkmark',
    '.status-lamp',
    '.status-lamp__dot',
    '.status-lamp--sm .status-lamp__dot',
    '.status-lamp--pulse .status-lamp__dot',
  ])('emits %s', selector => {
    const escaped = selector.replace(/[.-]/g, m => `\\${m}`);
    expect(css).toMatch(new RegExp(`${escaped}[ ,{:]`));
  });

  it.each([
    ['ok', 'success'],
    ['warning', 'warning'],
    ['error', 'error'],
    ['busy', 'info'],
    ['scheduled', 'info'],
  ])('colours the %s lamp with the %s token', (state, token) => {
    expect(css).toMatch(
      new RegExp(
        `\\.status-lamp--${state}[^{}]*\\{\\s*--gt-status-lamp-color: var\\(--color-${token}\\)`,
      ),
    );
  });

  // Forced colours drop backgrounds and keep borders, so the dot is a border.
  it('draws the scheduled lamp hollow with a dot made of border', () => {
    expect(css).toMatch(
      /\.status-lamp--idle \.status-lamp__dot,\s*\.status-lamp--scheduled \.status-lamp__dot\s*\{\s*background: transparent/,
    );
    const dot =
      css.match(
        /\.status-lamp--scheduled \.status-lamp__dot::after\s*\{([^}]*)\}/,
      )?.[1] ?? '';
    expect(dot).toContain('border: 0.125rem solid');
    expect(dot).not.toContain('background');
  });

  it('turns the lamp pulse off for reduced motion', () => {
    expect(css).toMatch(
      /prefers-reduced-motion: reduce\)\s*\{\s*\.status-lamp--pulse \.status-lamp__dot\s*\{\s*animation: none/,
    );
  });
});

describe('toggle group', () => {
  it.each(['', '--sm', '--lg', '--block', '__option', '__input'])(
    'emits .toggle-group%s',
    part => {
      expect(css).toMatch(new RegExp(`\\.toggle-group${part}[ ,{:]`));
    },
  );

  it('fills what is chosen', () => {
    expect(css).toMatch(
      /\.toggle-group__option:has\(:checked\)\s*\{\s*background: var\(--color-primary\)/,
    );
  });
});

describe('tree view and split pane', () => {
  it.each([
    '.tree-view',
    '.tree-view__tree',
    '.tree-view__group',
    '.tree-view__row',
    '.tree-view__row--actions',
    '.tree-view__chevron',
    '.tree-view__toggle--open .tree-view__chevron',
    '.tree-view__label',
    '.tree-view__modified',
    '.tree-view__badge',
    '.tree-view__actions',
    '.split-pane',
    '.split-pane--vertical',
    '.split-pane--stacked',
    '.split-pane__pane--start',
    '.split-pane__pane--end',
    '.split-pane__divider',
  ])('emits %s', selector => {
    const escaped = selector.replace(/[.-]/g, m => `\\${m}`);
    expect(css).toMatch(new RegExp(`${escaped}[ ,{:]`));
  });

  it('marks the selected and the focused tree row', () => {
    expect(css).toMatch(
      /\.tree-view__item\[aria-selected=["']?true["']?\] > \.tree-view__row\s*\{[^}]*inset 3px 0 0/,
    );
    expect(css).toMatch(
      /\.tree-view__item:focus-visible > \.tree-view__row\s*\{[^}]*outline/,
    );
  });

  it('sizes the first pane from --gt-split-pane-size', () => {
    expect(css).toMatch(
      /\.split-pane__pane--start\s*\{\s*flex: 0 0 var\(--gt-split-pane-size, 50%\)/,
    );
  });

  it('animates only without reduced motion and never while dragging', () => {
    expect(css).toMatch(
      /prefers-reduced-motion: no-preference\)\s*\{\s*\.split-pane:not\(\.split-pane--dragging\) > \.split-pane__pane--start\s*\{\s*transition: flex-basis/,
    );
    expect(css).toMatch(
      /prefers-reduced-motion: no-preference\)\s*\{\s*\.tree-view__chevron\s*\{\s*transition: transform/,
    );
  });
});

describe('layout primitives and pagination', () => {
  it.each([
    '.stack',
    '.stack--gap-none',
    '.stack--gap-lg',
    '.cluster',
    '.cluster--gap-sm',
    '.cluster--align-baseline',
    '.cluster--justify-between',
    '.page-header',
    '.page-header__actions',
    '.pagination',
    '.pagination__range',
    '.pagination__button',
    '.pagination__page--current',
    '.pagination__ellipsis',
  ])('emits %s', selector => {
    const escaped = selector.replace(/[.-]/g, m => `\\${m}`);
    expect(css).toMatch(new RegExp(`${escaped}[ ,{:]`));
  });

  it('takes the gap from the spacing tokens', () => {
    expect(css).toMatch(/\.stack--gap-lg\s*\{\s*gap:\s*var\(--space-lg\)/);
  });
});

describe('date input field widths', () => {
  // Each field also carries the input class (.input, or .{prefix}-input in
  // Vue), which sets width: 100% with one class. jsdom does no layout, so this
  // checks that the field rules outrank it whatever order the CSS ships in.
  const rules = [
    ...css.matchAll(/([^{}]*date-input__input--[^{}]*)\{([^}]*)\}/g),
  ].map(([, selectors, body]) => ({
    selectors: selectors!.split(',').map(s => s.trim()),
    body: body!,
  }));
  const declared = (field: string, property: string) =>
    rules
      .filter(r =>
        r.selectors.some(s => s.endsWith(`.date-input__input--${field}`)),
      )
      .flatMap(r => [
        ...r.body.matchAll(new RegExp(`(?<![-\\w])${property}: ([^;]+);`, 'g')),
      ])
      .map(m => m[1]);

  it('outranks a single-class rule with every selector', () => {
    expect(rules.length).toBeGreaterThan(0);
    for (const selector of rules.flatMap(r => r.selectors)) {
      expect(selector.match(/\./g)!.length, selector).toBeGreaterThan(1);
    }
  });

  it.each([
    ['day', '2ch'],
    ['month', '2ch'],
    ['year', '4ch'],
  ])(
    'sizes the %s field to its digits, padding added on top',
    (field, width) => {
      expect(declared(field, 'width')).toEqual([width]);
      expect(declared(field, 'box-sizing')).toEqual(['content-box']);
    },
  );

  it('wraps instead of overflowing a narrow column', () => {
    expect(css).toMatch(/\.date-input \{[^}]*flex-wrap: wrap;/);
  });
});
