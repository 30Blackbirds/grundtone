import { describe, expect, it } from 'vitest';
import { mount, type VueWrapper } from '@vue/test-utils';
import FocusPoint from './FocusPoint.vue';
import { focusToObjectPosition, pointFromEvent } from './focus-point';
import type { FocusPointValue } from './types';

const BASE = 'gt-focus-point';

function mountPoint(props: Record<string, unknown> = {}) {
  const box: { w?: VueWrapper } = {};
  box.w = mount(FocusPoint, {
    props: {
      src: '/photo.jpg',
      alt: 'Harbour at dusk',
      'onUpdate:modelValue': (v: FocusPointValue | null) =>
        box.w!.setProps({ modelValue: v }),
      ...props,
    },
  });
  return box.w;
}

const slider = (w: VueWrapper) => w.find('[role="slider"]');
const last = (w: VueWrapper) =>
  w.emitted('update:modelValue')?.at(-1)?.[0] as FocusPointValue | null;

describe('FocusPoint', () => {
  it('keeps the image and its alt outside the slider', () => {
    const w = mountPoint();
    const img = w.find('img');
    expect(img.attributes('alt')).toBe('Harbour at dusk');
    expect(slider(w).find('img').exists()).toBe(false);
  });

  it('names and describes the slider with the English defaults', () => {
    const w = mountPoint();
    const s = slider(w);
    expect(s.attributes('tabindex')).toBe('0');
    expect(w.find(`#${s.attributes('aria-labelledby')}`).text()).toBe(
      'Focal point',
    );
    expect(w.find(`#${s.attributes('aria-describedby')}`).text()).toContain(
      'arrow keys',
    );
    expect(s.attributes('aria-valuetext')).toBe('No focal point');
    expect(s.attributes('aria-valuenow')).toBeUndefined();
  });

  it('takes overridden label, hint and value text', () => {
    const w = mountPoint({
      label: 'Focal point',
      hint: 'Click to set',
      valueText: (v: FocusPointValue | null) =>
        v ? `x ${v.x}, y ${v.y}` : 'None',
      modelValue: { x: 0.25, y: 0.75 },
    });
    const s = slider(w);
    expect(w.find(`#${s.attributes('aria-labelledby')}`).text()).toBe(
      'Focal point',
    );
    expect(w.find(`#${s.attributes('aria-describedby')}`).text()).toBe(
      'Click to set',
    );
    expect(s.attributes('aria-valuetext')).toBe('x 0.25, y 0.75');
  });

  it('describes a set point in words and percent', () => {
    const w = mountPoint({ modelValue: { x: 0.4, y: 0.6 } });
    expect(slider(w).attributes('aria-valuetext')).toBe(
      '40 % from the left, 60 % from the top',
    );
    expect(slider(w).attributes('aria-valuenow')).toBe('40');
    const marker = w.find(`.${BASE}__marker`);
    expect(marker.attributes('style')).toContain('left: 40%');
    expect(marker.attributes('style')).toContain('top: 60%');
    expect(marker.attributes('aria-hidden')).toBe('true');
  });

  it('places the point where it is clicked, relative to the image', async () => {
    const w = mountPoint();
    (slider(w).element as HTMLElement).getBoundingClientRect = () =>
      ({ left: 100, top: 50, width: 200, height: 100 }) as DOMRect;
    await slider(w).trigger('click', { clientX: 150, clientY: 125 });
    expect(last(w)).toEqual({ x: 0.25, y: 0.75 });
  });

  it('ignores a click on an element without layout', async () => {
    const w = mountPoint();
    await slider(w).trigger('click', { clientX: 1, clientY: 1 });
    expect(w.emitted('update:modelValue')).toBeUndefined();
  });

  it('moves by 0.01 with arrows and 0.1 with Shift', async () => {
    const w = mountPoint({ modelValue: { x: 0.5, y: 0.5 } });
    await slider(w).trigger('keydown', { key: 'ArrowRight' });
    expect(last(w)).toEqual({ x: 0.51, y: 0.5 });
    await slider(w).trigger('keydown', { key: 'ArrowUp' });
    expect(last(w)).toEqual({ x: 0.51, y: 0.49 });
    await slider(w).trigger('keydown', { key: 'ArrowDown', shiftKey: true });
    expect(last(w)).toEqual({ x: 0.51, y: 0.59 });
    await slider(w).trigger('keydown', { key: 'ArrowLeft', shiftKey: true });
    expect(last(w)).toEqual({ x: 0.41, y: 0.59 });
  });

  it('clamps to the image edges', async () => {
    const w = mountPoint({ modelValue: { x: 0.95, y: 0.02 } });
    await slider(w).trigger('keydown', { key: 'ArrowRight', shiftKey: true });
    await slider(w).trigger('keydown', { key: 'ArrowUp', shiftKey: true });
    expect(last(w)).toEqual({ x: 1, y: 0 });
  });

  it('starts from the centre when there is no point', async () => {
    const w = mountPoint();
    await slider(w).trigger('keydown', { key: 'ArrowRight' });
    expect(last(w)).toEqual({ x: 0.51, y: 0.5 });
  });

  it('Enter places a missing point in the centre, and only then', async () => {
    const w = mountPoint();
    await slider(w).trigger('keydown', { key: 'Enter' });
    expect(last(w)).toEqual({ x: 0.5, y: 0.5 });
    await slider(w).trigger('keydown', { key: ' ' });
    expect(w.emitted('update:modelValue')).toHaveLength(1);
  });

  it('Delete and Backspace clear to null', async () => {
    const w = mountPoint({ modelValue: { x: 0.3, y: 0.3 } });
    await slider(w).trigger('keydown', { key: 'Delete' });
    expect(last(w)).toBeNull();
    await w.setProps({ modelValue: { x: 0.3, y: 0.3 } });
    await slider(w).trigger('keydown', { key: 'Backspace' });
    expect(last(w)).toBeNull();
    expect(w.find(`.${BASE}__marker`).exists()).toBe(false);
  });

  it('leaves other keys (Tab) alone', async () => {
    const w = mountPoint();
    await slider(w).trigger('keydown', { key: 'Tab' });
    expect(w.emitted('update:modelValue')).toBeUndefined();
  });

  it('is read-only when disabled, yet still focusable', async () => {
    const w = mountPoint({ disabled: true, modelValue: { x: 0.2, y: 0.2 } });
    const s = slider(w);
    expect(s.attributes('aria-readonly')).toBe('true');
    expect(s.attributes('tabindex')).toBe('0');
    (s.element as HTMLElement).getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 100, height: 100 }) as DOMRect;
    await s.trigger('click', { clientX: 50, clientY: 50 });
    await s.trigger('keydown', { key: 'ArrowRight' });
    await s.trigger('keydown', { key: 'Delete' });
    expect(w.emitted('update:modelValue')).toBeUndefined();
  });

  it('uses an explicit id on the control', () => {
    const w = mountPoint({ id: 'focal' });
    expect(slider(w).attributes('id')).toBe('focal');
  });
});

describe('focus point helpers', () => {
  it('focusToObjectPosition gives a CSS position, centre without a point', () => {
    expect(focusToObjectPosition({ x: 0.5, y: 0.3 })).toBe('50% 30%');
    expect(focusToObjectPosition({ x: 0.123456, y: 1.5 })).toBe(
      '12.3456% 100%',
    );
    expect(focusToObjectPosition(null)).toBe('50% 50%');
    expect(focusToObjectPosition(undefined)).toBe('50% 50%');
  });

  it('pointFromEvent is relative to the rect and clamped to 0..1', () => {
    const rect = { left: 100, top: 50, width: 200, height: 100 };
    expect(pointFromEvent({ clientX: 150, clientY: 125 }, rect)).toEqual({
      x: 0.25,
      y: 0.75,
    });
    expect(pointFromEvent({ clientX: 0, clientY: 500 }, rect)).toEqual({
      x: 0,
      y: 1,
    });
  });

  it('pointFromEvent gives the centre for a rect without size', () => {
    const rect = { left: 0, top: 0, width: 0, height: 0 };
    expect(pointFromEvent({ clientX: 5, clientY: 5 }, rect)).toEqual({
      x: 0.5,
      y: 0.5,
    });
  });
});
