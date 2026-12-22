import { describe, expect, it } from 'vitest';
import { mount, type VueWrapper } from '@vue/test-utils';
import { h } from 'vue';
import FolderList from './FolderList.vue';
import { MEDIA_DRAG_MIME } from '../MediaGrid/drag';
import type { FolderItem } from './types';

const ITEMS: FolderItem[] = [
  { id: 1, name: 'Photos', count: 12 },
  { id: 2, name: 'Logos', count: 1 },
  { id: 3, name: 'Empty' },
];

function mountList(props: Record<string, unknown> = {}, slots = {}) {
  return mount(FolderList, {
    props: { items: ITEMS, ...props },
    slots,
    global: { stubs: { GTIcon: true } },
  });
}

const rows = (w: VueWrapper) => w.findAll('li');
const button = (w: VueWrapper, i: number) =>
  rows(w)[i]!.find('.gt-nav-link__link');

function transfer(types: Record<string, string>) {
  return {
    types: Object.keys(types),
    dropEffect: 'none',
    getData: (t: string) => types[t] ?? '',
  };
}

describe('FolderList', () => {
  it('renders a named list with "All" first', () => {
    const w = mountList();
    const ul = w.find('ul');
    expect(ul.attributes('role')).toBe('list');
    expect(ul.attributes('aria-label')).toBe('Folders');
    expect(rows(w)).toHaveLength(4);
    expect(button(w, 0).text()).toContain('All files');
    expect(button(w, 1).text()).toContain('Photos');
  });

  it('takes overridden labels', () => {
    const w = mountList({
      allLabel: 'All files',
      label: 'Folders',
      countLabel: (n: number) => `${n} files`,
    });
    expect(w.find('ul').attributes('aria-label')).toBe('Folders');
    expect(button(w, 0).text()).toContain('All files');
    expect(button(w, 1).find('.sr-only').text()).toBe(', 12 files');
  });

  it('items are buttons that never submit a form', () => {
    const w = mountList();
    rows(w).forEach((_, i) => {
      expect(button(w, i).element.tagName).toBe('BUTTON');
      expect(button(w, i).attributes('type')).toBe('button');
    });
  });

  it('marks the current folder with aria-current="true"', () => {
    const w = mountList({ current: 2 });
    expect(button(w, 2).attributes('aria-current')).toBe('true');
    expect(button(w, 0).attributes('aria-current')).toBeUndefined();
  });

  it('"All" is current when current is null', () => {
    const w = mountList();
    expect(button(w, 0).attributes('aria-current')).toBe('true');
  });

  it('shows counts with screen-reader text, English singular and plural', () => {
    const w = mountList({ allCount: 13 });
    expect(button(w, 0).find('.gt-folder-list__count').text()).toBe('13');
    expect(
      button(w, 0).find('.gt-folder-list__count').attributes('aria-hidden'),
    ).toBe('true');
    expect(button(w, 0).find('.sr-only').text()).toBe(', 13 files');
    expect(button(w, 2).find('.sr-only').text()).toBe(', 1 file');
    expect(button(w, 3).find('.gt-folder-list__count').exists()).toBe(false);
  });

  it('emits select with the id, or null for "All"', async () => {
    const w = mountList();
    await button(w, 1).trigger('click');
    await button(w, 0).trigger('click');
    expect(w.emitted('select')).toEqual([[1], [null]]);
  });

  it('renders the actions slot per folder, and its clicks do not select', async () => {
    const w = mountList(
      {},
      {
        actions: ({ item }: { item: FolderItem }) =>
          h('button', { type: 'button', class: 'act' }, `More ${item.name}`),
      },
    );
    const acts = w.findAll('.act');
    expect(acts).toHaveLength(3);
    // "All" has no actions.
    expect(rows(w)[0]!.find('.act').exists()).toBe(false);
    expect(acts[0]!.text()).toBe('More Photos');
    // The action sits beside the folder button, not inside it, so both stay
    // in the Tab order as separate controls.
    expect(button(w, 1).find('.act').exists()).toBe(false);
    await acts[0]!.trigger('click');
    expect(w.emitted('select')).toBeUndefined();
  });

  it('highlights a folder while media is dragged over it', async () => {
    const w = mountList();
    const dt = transfer({ [MEDIA_DRAG_MIME]: '{"ids":["a"]}' });
    await rows(w)[1]!.trigger('dragover', { dataTransfer: dt });
    expect(rows(w)[1]!.classes()).toContain(
      'gt-folder-list__item--drop-target',
    );
    expect(dt.dropEffect).toBe('move');
    await rows(w)[1]!.trigger('dragleave', { relatedTarget: null });
    expect(rows(w)[1]!.classes()).not.toContain(
      'gt-folder-list__item--drop-target',
    );
  });

  it('keeps the highlight while moving between its own children', async () => {
    const w = mountList();
    const dt = transfer({ [MEDIA_DRAG_MIME]: '{"ids":["a"]}' });
    await rows(w)[1]!.trigger('dragenter', { dataTransfer: dt });
    const inner = button(w, 1).element;
    await rows(w)[1]!.trigger('dragleave', { relatedTarget: inner });
    expect(rows(w)[1]!.classes()).toContain(
      'gt-folder-list__item--drop-target',
    );
  });

  it('ignores drags without the media type (files, text)', async () => {
    const w = mountList();
    await rows(w)[1]!.trigger('dragover', {
      dataTransfer: transfer({ 'text/plain': 'hi' }),
    });
    expect(rows(w)[1]!.classes()).not.toContain(
      'gt-folder-list__item--drop-target',
    );
  });

  it('emits drop with the folder id and the parsed payload', async () => {
    const w = mountList();
    const dt = transfer({ [MEDIA_DRAG_MIME]: '{"ids":["a","b"]}' });
    await rows(w)[2]!.trigger('dragover', { dataTransfer: dt });
    await rows(w)[2]!.trigger('drop', { dataTransfer: dt });
    await rows(w)[0]!.trigger('drop', { dataTransfer: dt });
    expect(w.emitted('drop')).toEqual([
      [{ folderId: 2, payload: { ids: ['a', 'b'] } }],
      [{ folderId: null, payload: { ids: ['a', 'b'] } }],
    ]);
    expect(rows(w)[2]!.classes()).not.toContain(
      'gt-folder-list__item--drop-target',
    );
  });

  it('does not emit drop for a malformed payload or when not droppable', async () => {
    const w = mountList();
    await rows(w)[1]!.trigger('drop', {
      dataTransfer: transfer({ [MEDIA_DRAG_MIME]: 'nope' }),
    });
    expect(w.emitted('drop')).toBeUndefined();

    const off = mountList({ droppable: false });
    const dt = transfer({ [MEDIA_DRAG_MIME]: '{"ids":["a"]}' });
    await rows(off)[1]!.trigger('dragover', { dataTransfer: dt });
    await rows(off)[1]!.trigger('drop', { dataTransfer: dt });
    expect(rows(off)[1]!.classes()).not.toContain(
      'gt-folder-list__item--drop-target',
    );
    expect(off.emitted('drop')).toBeUndefined();
  });
});
