import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import { defineComponent, h, nextTick, reactive } from 'vue';
import {
  GTModal,
  GT_DIALOG_DEFAULTS_KEY,
  provideDialogDefaults,
  type DialogDefaults,
} from '.';

const BASE = 'gt-modal';

function mountModal(
  props: Record<string, unknown> = {},
  defaults?: DialogDefaults,
) {
  return mount(GTModal, {
    props: { open: true, title: 'Settings', ...props },
    slots: { titlebar: 'esc' },
    global: {
      stubs: { Teleport: true },
      provide: defaults ? { [GT_DIALOG_DEFAULTS_KEY as symbol]: defaults } : {},
    },
  });
}

type Wrapper = ReturnType<typeof mountModal>;
const headerOrder = (w: Wrapper) =>
  [...w.find(`.${BASE}__header`).element.children].map(c =>
    c.className.replace(`${BASE}__`, ''),
  );
const has = (w: Wrapper, modifier: string) =>
  w.find(`.${BASE}__dialog--${modifier}`).exists();
const transition = (w: Wrapper) =>
  w.findComponent({ name: 'Transition' }).props('name');

describe('GTModal title bar options', () => {
  it.each([
    [{}, ['title', 'titlebar-actions', 'close']],
    [{ closePosition: 'start' }, ['close', 'title', 'titlebar-actions']],
    [{ titleAlign: 'center' }, ['titlebar-actions', 'title', 'close']],
    [
      { closePosition: 'start', titleAlign: 'center' },
      ['close', 'title', 'titlebar-actions'],
    ],
  ])('window with %o orders the title bar %o', (props, order) => {
    const wrapper = mountModal({ variant: 'window', ...props });
    expect(headerOrder(wrapper)).toEqual(order);
    expect(has(wrapper, 'title-center')).toBe('titleAlign' in props);
  });

  it('ignores the title bar options in the default variant', () => {
    const wrapper = mountModal({
      closePosition: 'start',
      titleAlign: 'center',
    });
    expect(headerOrder(wrapper)).toEqual([
      'title',
      'titlebar-actions',
      'close',
    ]);
    expect(has(wrapper, 'title-center')).toBe(false);
  });

  it('still closes from a close button at the start', async () => {
    const wrapper = mountModal({ variant: 'window', closePosition: 'start' });
    await wrapper.find(`.${BASE}__close`).trigger('click');
    expect(wrapper.emitted('update:open')).toEqual([[false]]);
  });

  it('has no close button when persistent, wherever it would sit', () => {
    const wrapper = mountModal({
      variant: 'window',
      closePosition: 'start',
      persistent: true,
    });
    expect(headerOrder(wrapper)).toEqual(['title', 'titlebar-actions']);
  });

  it.each([
    [undefined, `${BASE}--scale`],
    ['rise', `${BASE}--rise`],
    ['none', undefined],
  ])('transition %s uses the name %s', (value, name) => {
    expect(transition(mountModal({ transition: value }))).toBe(name);
  });
});

describe('dialog defaults', () => {
  const look: DialogDefaults = {
    variant: 'window',
    transition: 'rise',
    closePosition: 'start',
    titleAlign: 'center',
  };

  it('apply to a modal that sets nothing', () => {
    const wrapper = mountModal({}, look);
    expect(has(wrapper, 'window')).toBe(true);
    expect(has(wrapper, 'title-center')).toBe(true);
    expect(headerOrder(wrapper)[0]).toBe('close');
    expect(transition(wrapper)).toBe(`${BASE}--rise`);
  });

  it('give way to props, also when a prop asks for the built-in value', () => {
    const wrapper = mountModal(
      { closePosition: 'end', titleAlign: 'start', transition: 'scale' },
      look,
    );
    expect(has(wrapper, 'window')).toBe(true);
    expect(has(wrapper, 'title-center')).toBe(false);
    expect(headerOrder(wrapper).at(-1)).toBe('close');
    expect(transition(wrapper)).toBe(`${BASE}--scale`);
    expect(has(mountModal({ variant: 'default' }, look), 'window')).toBe(false);
  });

  it('come from provideDialogDefaults and follow a reactive object', async () => {
    const defaults = reactive<DialogDefaults>({ variant: 'window' });
    const App = defineComponent({
      setup() {
        provideDialogDefaults(defaults);
        return () => h(GTModal, { open: true, title: 'Settings' });
      },
    });
    const wrapper = mount(App, { global: { stubs: { Teleport: true } } });
    const isWindow = () => wrapper.find(`.${BASE}__dialog--window`).exists();
    expect(isWindow()).toBe(true);
    defaults.variant = 'default';
    await nextTick();
    expect(isWindow()).toBe(false);
  });
});
