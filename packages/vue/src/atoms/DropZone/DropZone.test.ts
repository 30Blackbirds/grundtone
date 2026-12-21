import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import DropZone from './DropZone.vue';
import { MEDIA_DRAG_MIME } from '../../molecules/MediaGrid/drag';

const BASE = 'gt-drop-zone';
const fileDrag = () => ({ types: ['Files'], files: [], dropEffect: 'none' });

function mountZone(props: Record<string, unknown> = {}) {
  return mount(DropZone, {
    props,
    slots: {
      default: `<template #default="{ dragging }">
        <button type="button">Upload</button><span class="state">{{ dragging }}</span>
      </template>`,
    },
  });
}

describe('DropZone', () => {
  it('wraps its content and renders the chosen element', () => {
    const w = mountZone({ as: 'section' });
    expect(w.element.tagName).toBe('SECTION');
    expect(w.classes()).toContain(BASE);
    expect(w.find('button').text()).toBe('Upload');
  });

  it('shows the dragging state for a file drag, also in the slot', async () => {
    const w = mountZone();
    const dt = fileDrag();
    await w.trigger('dragenter', { dataTransfer: dt });
    await w.trigger('dragover', { dataTransfer: dt });
    expect(w.classes()).toContain(`${BASE}--dragging`);
    expect(w.find('.state').text()).toBe('true');
    expect(dt.dropEffect).toBe('copy');
  });

  it('counts enter and leave, so children do not flicker it', async () => {
    const w = mountZone();
    await w.trigger('dragenter', { dataTransfer: fileDrag() });
    await w.find('button').trigger('dragenter', { dataTransfer: fileDrag() });
    await w.trigger('dragleave');
    expect(w.classes()).toContain(`${BASE}--dragging`);
    await w.trigger('dragleave');
    expect(w.classes()).not.toContain(`${BASE}--dragging`);
    await w.trigger('dragleave');
    expect(w.classes()).not.toContain(`${BASE}--dragging`);
  });

  it('ignores drags without files (media tiles, text)', async () => {
    const w = mountZone();
    for (const types of [[MEDIA_DRAG_MIME], ['text/plain']]) {
      await w.trigger('dragenter', { dataTransfer: { types } });
      await w.trigger('dragover', { dataTransfer: { types } });
    }
    expect(w.classes()).not.toContain(`${BASE}--dragging`);
    await w.trigger('drop', { dataTransfer: { types: [MEDIA_DRAG_MIME] } });
    expect(w.emitted('files')).toBeUndefined();
  });

  it('emits accepted files and rejects the rest by accept', async () => {
    const w = mountZone({ accept: 'image/*,.pdf' });
    const png = new File(['x'], 'a.png', { type: 'image/png' });
    const pdf = new File(['x'], 'b.PDF', { type: '' });
    const txt = new File(['x'], 'c.txt', { type: 'text/plain' });
    await w.trigger('dragenter', { dataTransfer: fileDrag() });
    await w.trigger('drop', { dataTransfer: { files: [png, pdf, txt] } });
    expect(w.emitted('files')).toEqual([[[png, pdf]]]);
    expect(w.emitted('rejected')).toEqual([[[txt]]]);
    expect(w.classes()).not.toContain(`${BASE}--dragging`);
  });

  it('does not emit files when nothing matches', async () => {
    const w = mountZone({ accept: '.pdf' });
    const txt = new File(['x'], 'c.txt', { type: 'text/plain' });
    await w.trigger('drop', { dataTransfer: { files: [txt] } });
    expect(w.emitted('files')).toBeUndefined();
    expect(w.emitted('rejected')).toEqual([[[txt]]]);
  });

  it('does nothing while disabled', async () => {
    const w = mountZone({ disabled: true });
    expect(w.classes()).toContain(`${BASE}--disabled`);
    await w.trigger('dragenter', { dataTransfer: fileDrag() });
    expect(w.classes()).not.toContain(`${BASE}--dragging`);
    const f = new File(['x'], 'a.png', { type: 'image/png' });
    await w.trigger('drop', { dataTransfer: { files: [f] } });
    expect(w.emitted('files')).toBeUndefined();
  });
});
