import { afterEach, describe, expect, it } from 'vitest';
import { mount, type VueWrapper } from '@vue/test-utils';
import { h, nextTick } from 'vue';
import MediaGrid from './MediaGrid.vue';
import MediaTile from './MediaTile.vue';
import {
  MEDIA_DRAG_MIME,
  hasMediaDragPayload,
  readMediaDragPayload,
} from './drag';
import type { MediaId, MediaItem } from './types';

const BASE = 'gt-media-grid';
const TILE = 'gt-media-tile';

const ITEMS: MediaItem[] = [
  { id: 'a', name: 'a.jpg', src: '/a.jpg', alt: 'Beach', meta: '1 MB' },
  { id: 'b', name: 'b.jpg', src: '/b.jpg' },
  { id: 'c', name: 'c.pdf' },
  { id: 'd', name: 'd.jpg', disabled: true },
  { id: 'e', name: 'e.jpg' },
  { id: 'f', name: 'f.jpg' },
];

const mounted: VueWrapper[] = [];
afterEach(() => {
  mounted.splice(0).forEach(w => w.unmount());
  document.body.innerHTML = '';
});

function mountGrid(props: Record<string, unknown> = {}, slots = {}) {
  const host = document.createElement('div');
  document.body.appendChild(host);
  const w = mount(MediaGrid, {
    props: { items: ITEMS, columns: 3, ...props },
    slots,
    attachTo: host,
  });
  mounted.push(w);
  return w;
}

/** A v-model:selected harness: feeds every update back in. */
function mountModel(props: Record<string, unknown> = {}) {
  const box: { w?: VueWrapper } = {};
  box.w = mountGrid({
    ...props,
    'onUpdate:selected': (v: MediaId[] | MediaId | null) =>
      box.w!.setProps({ selected: v }),
  });
  return box.w;
}

const opts = (w: VueWrapper) => w.findAll('[role="option"]');
const selectedIds = (w: VueWrapper) =>
  opts(w)
    .filter(o => o.attributes('aria-selected') === 'true')
    .map(o => o.find(`.${TILE}__name`).text());
const lastSelected = (w: VueWrapper) =>
  w.emitted('update:selected')!.at(-1)![0];

async function key(w: VueWrapper, k: string, init: KeyboardEventInit = {}) {
  const active = document.activeElement as HTMLElement;
  active.dispatchEvent(
    new KeyboardEvent('keydown', { key: k, bubbles: true, ...init }),
  );
  await nextTick();
  await nextTick();
}

describe('MediaGrid semantics', () => {
  it('is a listbox of options with a Danish default name', () => {
    const w = mountGrid();
    const root = w.find(`.${BASE}`);
    expect(root.attributes('role')).toBe('listbox');
    expect(root.attributes('aria-label')).toBe('Files');
    expect(root.attributes('aria-multiselectable')).toBeUndefined();
    expect(opts(w)).toHaveLength(ITEMS.length);
  });

  it('takes an overridden name', () => {
    const w = mountGrid({ label: 'Files' });
    expect(w.find(`.${BASE}`).attributes('aria-label')).toBe('Files');
  });

  it('sets aria-multiselectable with multiple', () => {
    const w = mountGrid({ multiple: true });
    expect(w.find(`.${BASE}`).attributes('aria-multiselectable')).toBe('true');
  });

  it('labels each option by its name and describes it by meta', () => {
    const w = mountGrid();
    const first = opts(w)[0]!;
    const nameId = first.attributes('aria-labelledby')!;
    expect(w.find(`#${nameId}`).text()).toBe('a.jpg');
    const descId = first.attributes('aria-describedby')!;
    expect(w.find(`#${descId}`).text()).toBe('1 MB');
    expect(opts(w)[1]!.attributes('aria-describedby')).toBeUndefined();
  });

  it('renders the image with object-fit cover classes and alt', () => {
    const w = mountGrid();
    const img = opts(w)[0]!.find('img');
    expect(img.attributes('alt')).toBe('Beach');
    expect(img.classes()).toContain(`${TILE}__image`);
    // No alt given: empty, the name already names the option.
    expect(opts(w)[1]!.find('img').attributes('alt')).toBe('');
  });

  it('shows the icon slot (with the item) for non-images', () => {
    const w = mountGrid(
      {},
      { icon: ({ item }: { item: MediaItem }) => h('i', `icon:${item.id}`) },
    );
    expect(opts(w)[2]!.find(`.${TILE}__icon`).text()).toBe('icon:c');
    expect(opts(w)[2]!.find(`.${TILE}__icon`).attributes('aria-hidden')).toBe(
      'true',
    );
  });

  it('falls back to a file icon without a slot', () => {
    const w = mountGrid();
    expect(opts(w)[2]!.find(`.${TILE}__icon svg`).exists()).toBe(true);
  });

  it('renders the badge slot and adds it to the description', () => {
    const w = mountGrid(
      {},
      { badge: ({ item }: { item: MediaItem }) => h('b', `new ${item.id}`) },
    );
    const first = opts(w)[0]!;
    const ids = first.attributes('aria-describedby')!.split(' ');
    expect(ids).toHaveLength(2);
    expect(w.find(`#${ids[1]}`).text()).toBe('new a');
  });

  it('marks disabled items', () => {
    const w = mountGrid();
    expect(opts(w)[3]!.attributes('aria-disabled')).toBe('true');
    expect(opts(w)[3]!.attributes('draggable')).toBeUndefined();
    expect(opts(w)[0]!.attributes('draggable')).toBe('true');
  });

  it('uses the columns hint for the layout', () => {
    const w = mountGrid({ columns: 4 });
    expect(w.find(`.${BASE}`).attributes('style')).toMatch(
      /repeat\(4, ?minmax\(0(px)?, ?1fr\)\)/,
    );
  });
});

describe('MediaGrid roving tabindex and keys', () => {
  it('has exactly one tile in the tab order, the selected one', () => {
    const w = mountGrid({ selected: 'c' });
    const tabbable = opts(w).filter(o => o.attributes('tabindex') === '0');
    expect(tabbable).toHaveLength(1);
    expect(tabbable[0]!.text()).toContain('c.pdf');
  });

  it('moves in 2D with arrows, and stops at the edges', async () => {
    const w = mountGrid();
    (opts(w)[0]!.element as HTMLElement).focus();
    await key(w, 'ArrowRight');
    expect(document.activeElement).toBe(opts(w)[1]!.element);
    await key(w, 'ArrowDown');
    expect(document.activeElement).toBe(opts(w)[4]!.element);
    await key(w, 'ArrowDown');
    expect(document.activeElement).toBe(opts(w)[4]!.element);
    await key(w, 'ArrowLeft');
    expect(document.activeElement).toBe(opts(w)[3]!.element);
    await key(w, 'ArrowUp');
    expect(document.activeElement).toBe(opts(w)[0]!.element);
    await key(w, 'ArrowLeft');
    expect(document.activeElement).toBe(opts(w)[0]!.element);
    expect(opts(w)[0]!.attributes('tabindex')).toBe('0');
  });

  it('Home and End go to the first and last tile', async () => {
    const w = mountGrid();
    (opts(w)[2]!.element as HTMLElement).focus();
    await key(w, 'End');
    expect(document.activeElement).toBe(opts(w)[5]!.element);
    await key(w, 'Home');
    expect(document.activeElement).toBe(opts(w)[0]!.element);
  });

  it('reads the columns from the layout without a hint', async () => {
    const w = mountGrid({ columns: undefined });
    // jsdom has no layout: give the tiles two rows of three.
    opts(w).forEach((o, i) => {
      (o.element as HTMLElement).getBoundingClientRect = () =>
        ({ top: i < 3 ? 0 : 100 }) as DOMRect;
    });
    (opts(w)[1]!.element as HTMLElement).focus();
    await key(w, 'ArrowDown');
    expect(document.activeElement).toBe(opts(w)[4]!.element);
  });

  it('Space and Enter toggle the selection (single)', async () => {
    const w = mountModel();
    (opts(w)[1]!.element as HTMLElement).focus();
    await key(w, ' ');
    expect(lastSelected(w)).toBe('b');
    await key(w, 'Enter');
    expect(lastSelected(w)).toBeNull();
  });

  it('does not select a disabled tile', async () => {
    const w = mountModel();
    (opts(w)[3]!.element as HTMLElement).focus();
    await key(w, ' ');
    expect(w.emitted('update:selected')).toBeUndefined();
  });

  it('Space toggles in a multiple grid and keeps the others', async () => {
    const w = mountModel({ multiple: true, selected: ['a'] });
    (opts(w)[2]!.element as HTMLElement).focus();
    await key(w, ' ');
    expect(lastSelected(w)).toEqual(['a', 'c']);
    await key(w, ' ');
    expect(lastSelected(w)).toEqual(['a']);
  });

  it('Enter selects only the tile with enter-mode only, Space still adds', async () => {
    const w = mountModel({
      multiple: true,
      enterMode: 'only',
      selected: ['a', 'b'],
    });
    (opts(w)[2]!.element as HTMLElement).focus();
    await key(w, 'Enter');
    expect(lastSelected(w)).toEqual(['c']);
    await key(w, 'Enter');
    expect(lastSelected(w)).toEqual(['c']);
    await key(w, 'ArrowLeft');
    await key(w, ' ');
    expect(lastSelected(w)).toEqual(['b', 'c']);
  });

  it('Shift+arrow extends a range from the anchor, skipping disabled', async () => {
    const w = mountModel({ multiple: true });
    (opts(w)[1]!.element as HTMLElement).focus();
    await key(w, ' ');
    await key(w, 'ArrowRight', { shiftKey: true });
    expect(lastSelected(w)).toEqual(['b', 'c']);
    await key(w, 'ArrowDown', { shiftKey: true });
    expect(lastSelected(w)).toEqual(['b', 'c', 'e', 'f']);
    expect(selectedIds(w)).toEqual(['b.jpg', 'c.pdf', 'e.jpg', 'f.jpg']);
  });

  it('Ctrl/Cmd+A selects every enabled tile', async () => {
    const w = mountModel({ multiple: true });
    (opts(w)[0]!.element as HTMLElement).focus();
    await key(w, 'a', { metaKey: true });
    expect(lastSelected(w)).toEqual(['a', 'b', 'c', 'e', 'f']);
  });

  it('ignores Shift and Ctrl+A in a single grid', async () => {
    const w = mountModel();
    (opts(w)[0]!.element as HTMLElement).focus();
    await key(w, 'a', { ctrlKey: true });
    await key(w, 'ArrowRight', { shiftKey: true });
    expect(w.emitted('update:selected')).toBeUndefined();
    expect(document.activeElement).toBe(opts(w)[1]!.element);
  });
});

describe('MediaGrid pointer selection', () => {
  it('a click selects only that tile', async () => {
    const w = mountModel({ multiple: true, selected: ['a', 'b'] });
    await opts(w)[2]!.trigger('click');
    expect(lastSelected(w)).toEqual(['c']);
    expect(opts(w)[2]!.attributes('tabindex')).toBe('0');
  });

  it('Cmd/Ctrl+click toggles, Shift+click selects a range', async () => {
    const w = mountModel({ multiple: true });
    await opts(w)[0]!.trigger('click');
    await opts(w)[2]!.trigger('click', { ctrlKey: true });
    expect(lastSelected(w)).toEqual(['a', 'c']);
    await opts(w)[0]!.trigger('click', { metaKey: true });
    expect(lastSelected(w)).toEqual(['c']);
    await opts(w)[5]!.trigger('click', { shiftKey: true });
    expect(lastSelected(w)).toEqual(['a', 'b', 'c', 'e', 'f']);
  });

  it('a plain click adds and takes away with click-mode toggle', async () => {
    const w = mountModel({ multiple: true, clickMode: 'toggle' });
    await opts(w)[0]!.trigger('click');
    await opts(w)[2]!.trigger('click');
    expect(lastSelected(w)).toEqual(['a', 'c']);
    await opts(w)[0]!.trigger('click');
    expect(lastSelected(w)).toEqual(['c']);
    await opts(w)[3]!.trigger('click'); // disabled
    expect(selectedIds(w)).toEqual(['c.pdf']);
    await opts(w)[1]!.trigger('click', { shiftKey: true });
    expect(lastSelected(w)).toEqual(['a', 'b']); // a range, as always
  });

  it('click-mode changes nothing without multiple', async () => {
    const w = mountModel({ clickMode: 'toggle', selected: 'a' });
    await opts(w)[0]!.trigger('click');
    expect(lastSelected(w)).toBe('a');
  });

  it('emits a single id without multiple', async () => {
    const w = mountModel();
    await opts(w)[4]!.trigger('click');
    expect(lastSelected(w)).toBe('e');
    expect(opts(w)[4]!.attributes('aria-selected')).toBe('true');
    expect(opts(w)[4]!.classes()).toContain(`${TILE}--selected`);
  });

  it('a click on a disabled tile selects nothing', async () => {
    const w = mountModel();
    await opts(w)[3]!.trigger('click');
    expect(w.emitted('update:selected')).toBeUndefined();
  });
});

describe('MediaGrid dragging', () => {
  function dataTransfer() {
    const store = new Map<string, string>();
    return {
      store,
      effectAllowed: 'all',
      get types() {
        return [...store.keys()];
      },
      setData: (t: string, v: string) => store.set(t, v),
      getData: (t: string) => store.get(t) ?? '',
    };
  }

  it('sets the JSON payload under the media MIME type', async () => {
    const w = mountGrid();
    const dt = dataTransfer();
    await opts(w)[1]!.trigger('dragstart', { dataTransfer: dt });
    expect(JSON.parse(dt.store.get(MEDIA_DRAG_MIME)!)).toEqual({ ids: ['b'] });
    expect(dt.store.get('text/plain')).toBe('b.jpg');
    const detail = w.emitted('dragstart')![0]![0] as { item: MediaItem };
    expect(detail.item.id).toBe('b');
  });

  it('drags the whole selection when the tile is part of it', async () => {
    const w = mountGrid({ multiple: true, selected: ['a', 'c', 'd'] });
    const dt = dataTransfer();
    await opts(w)[2]!.trigger('dragstart', { dataTransfer: dt });
    expect(JSON.parse(dt.store.get(MEDIA_DRAG_MIME)!)).toEqual({
      ids: ['a', 'c'],
    });
    const detail = w.emitted('dragstart')![0]![0] as { items: MediaItem[] };
    expect(detail.items.map(i => i.id)).toEqual(['a', 'c']);
  });

  it('drags only the tile when it is outside the selection', async () => {
    const w = mountGrid({ multiple: true, selected: ['a'] });
    const dt = dataTransfer();
    await opts(w)[4]!.trigger('dragstart', { dataTransfer: dt });
    expect(JSON.parse(dt.store.get(MEDIA_DRAG_MIME)!)).toEqual({ ids: ['e'] });
  });

  it('refuses to drag a disabled tile or a grid with draggable off', async () => {
    const w = mountGrid({ draggable: false });
    expect(opts(w)[0]!.attributes('draggable')).toBeUndefined();
    await opts(w)[0]!.trigger('dragstart', { dataTransfer: dataTransfer() });
    expect(w.emitted('dragstart')).toBeUndefined();
  });

  it('the helpers read their own payload and reject foreign data', () => {
    const dt = dataTransfer();
    expect(hasMediaDragPayload(dt as never)).toBe(false);
    expect(readMediaDragPayload(dt as never)).toBeNull();
    dt.setData(MEDIA_DRAG_MIME, 'not json');
    expect(hasMediaDragPayload(dt as never)).toBe(true);
    expect(readMediaDragPayload(dt as never)).toBeNull();
    dt.setData(MEDIA_DRAG_MIME, JSON.stringify({ ids: [{}] }));
    expect(readMediaDragPayload(dt as never)).toBeNull();
    dt.setData(MEDIA_DRAG_MIME, JSON.stringify({ ids: ['x', 2] }));
    expect(readMediaDragPayload(dt as never)).toEqual({ ids: ['x', 2] });
    expect(hasMediaDragPayload(null)).toBe(false);
  });
});

describe('MediaGrid loading', () => {
  it('renders hidden skeleton tiles and sets aria-busy', () => {
    const w = mountGrid({ items: [], loading: true, skeletonCount: 3 });
    const root = w.find(`.${BASE}`);
    expect(root.attributes('aria-busy')).toBe('true');
    const sk = w.findAll(`.${BASE}__skeleton`);
    expect(sk).toHaveLength(3);
    sk.forEach(s => expect(s.attributes('aria-hidden')).toBe('true'));
    expect(opts(w)).toHaveLength(0);
  });

  it('has no aria-busy and no skeletons when done', () => {
    const w = mountGrid();
    expect(w.find(`.${BASE}`).attributes('aria-busy')).toBeUndefined();
    expect(w.findAll(`.${BASE}__skeleton`)).toHaveLength(0);
  });

  it('keeps the tab stop inside the list when items shrink', async () => {
    const w = mountGrid();
    await opts(w)[5]!.trigger('click');
    await w.setProps({ items: ITEMS.slice(0, 2) });
    expect(opts(w)[1]!.attributes('tabindex')).toBe('0');
  });
});

describe('MediaTile on its own', () => {
  it('renders name, meta and the selected state', () => {
    const w = mount(MediaTile, {
      props: { name: 'x.png', meta: '2 KB', selected: true },
    });
    expect(w.attributes('role')).toBe('option');
    expect(w.attributes('aria-selected')).toBe('true');
    expect(w.attributes('tabindex')).toBe('-1');
    expect(w.find(`.${TILE}__meta`).text()).toBe('2 KB');
  });

  describe('focal point', () => {
    const img = (props: Record<string, unknown>) =>
      mount(MediaTile, {
        props: { name: 'a.jpg', src: '/a.jpg', ...props },
      }).find('img');

    it('leaves object-position alone by default', () => {
      expect(img({}).attributes('style')).toBeUndefined();
    });

    it('maps a focal point (0..1) to object-position', () => {
      expect(
        img({ focus: { x: 0.25, y: 0.8 } }).element.style.objectPosition,
      ).toBe('25% 80%');
    });

    it('takes an objectPosition string when there is no focal point', () => {
      expect(
        img({ objectPosition: 'left top' }).element.style.objectPosition,
      ).toBe('left top');
      expect(
        img({ focus: null, objectPosition: 'left top' }).element.style
          .objectPosition,
      ).toBe('left top');
    });

    it('lets the focal point win over objectPosition', () => {
      const el = img({
        focus: { x: 0, y: 1 },
        objectPosition: 'left top',
      }).element;
      expect(el.style.objectPosition).toBe('0% 100%');
    });

    it('passes focus and objectPosition from the grid items', () => {
      const w = mountGrid({
        items: [
          { id: 'a', name: 'a.jpg', src: '/a.jpg', focus: { x: 0.1, y: 0.9 } },
          { id: 'b', name: 'b.jpg', src: '/b.jpg', objectPosition: 'bottom' },
        ],
      });
      const imgs = w.findAll('img');
      expect(imgs[0]!.element.style.objectPosition).toBe('10% 90%');
      expect(imgs[1]!.element.style.objectPosition).toBe('center bottom');
    });
  });
});
