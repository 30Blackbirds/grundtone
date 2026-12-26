import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, type VueWrapper } from '@vue/test-utils';
import { h, nextTick, ref, type VNode } from 'vue';
import { GTAutocomplete } from '../../atoms/Autocomplete';
import { GTTooltip } from '../../atoms/Tooltip';
import { GTDatePicker } from '../DatePicker';
import { GTDrawer } from '../Drawer';
import { GTSearchField } from '../SearchField';
import { GTModal } from '.';
import { bands } from '../../../../../fixtures/rockfaker';

// Escape closes one layer per press: what is open inside a modal, then the
// modal itself.
const { name } = bands[0]!;

let wrapper: VueWrapper;
afterEach(() => {
  wrapper?.unmount();
  document.body.innerHTML = '';
  vi.restoreAllMocks();
});

interface Layer {
  render: () => VNode;
  open: () => Promise<unknown>;
  shown: string;
  from: string;
}

const layers: Record<string, Layer> = {
  'the list of an autocomplete': {
    render: () =>
      h(GTAutocomplete, {
        modelValue: name,
        minChars: 1,
        suggestions: [{ value: '1', label: name }],
      }),
    open: () => wrapper.get('input').trigger('focus'),
    shown: '[role="listbox"]',
    from: 'input',
  },
  'the list of a search field': {
    render: () =>
      h(GTSearchField, {
        modelValue: '',
        minChars: 1,
        suggestions: [{ value: name, label: name }],
      }),
    open: () => wrapper.get('input').setValue(name),
    shown: '[role="listbox"]',
    from: 'input',
  },
  'a tooltip': {
    render: () => h(GTTooltip, { content: name, trigger: 'click' }),
    open: () => wrapper.get('.gt-tooltip-trigger__icon').trigger('click'),
    shown: '[role="tooltip"]',
    from: '.gt-tooltip-trigger__icon',
  },
  'the calendar of a date picker': {
    render: () => h(GTDatePicker, { label: 'Date' }),
    open: () => wrapper.get('.gt-date-picker__icon-btn').trigger('click'),
    shown: '.gt-date-picker__calendar',
    from: '.gt-date-picker__day:not([disabled])',
  },
  'a drawer': {
    render: () => {
      const open = ref(true);
      return h(() =>
        h(GTDrawer, {
          open: open.value,
          'onUpdate:open': (value: boolean) => (open.value = value),
        }),
      );
    },
    open: () => Promise.resolve(),
    shown: '.gt-drawer',
    from: '.gt-drawer__panel',
  },
};

describe('Escape inside a modal', () => {
  it.each(Object.entries(layers))(
    'closes %s first, then the modal',
    async (_, { render, open, shown, from }) => {
      const inner = render();
      wrapper = mount(GTModal, {
        props: { open: true, title: 'Band' },
        slots: { default: () => inner },
        global: { stubs: { teleport: true, transition: true } },
        attachTo: document.body,
      });
      await open();
      expect(wrapper.find(shown).exists()).toBe(true);

      const target = wrapper.get<HTMLElement>(from);
      target.element.focus();
      await target.trigger('keydown', { key: 'Escape' });
      expect(wrapper.find(shown).exists()).toBe(false);
      expect(wrapper.emitted('update:open')).toBeUndefined();

      // Focus is still inside, or the next press would reach nothing.
      const dialog = wrapper.get('.gt-modal__dialog');
      if (shown !== '.gt-drawer')
        expect(dialog.element.contains(document.activeElement)).toBe(true);
      await dialog.trigger('keydown', { key: 'Escape' });
      expect(wrapper.emitted('update:open')).toEqual([[false]]);
    },
  );
});

describe('Escape before the first frame', () => {
  it.each([
    ['a modal', GTModal, { title: name }],
    ['a drawer', GTDrawer, { ariaLabel: name }],
    ['a non-modal drawer', GTDrawer, { ariaLabel: name, modal: false }],
  ])('closes %s', async (_, component, props) => {
    vi.spyOn(window, 'requestAnimationFrame').mockReturnValue(0);
    document.body.innerHTML = '<button id="opener">Open</button>';
    const opener = document.querySelector<HTMLElement>('#opener')!;
    opener.focus();
    wrapper = mount(component as typeof GTModal, {
      props: { open: false, ...props } as { open: boolean; title: string },
      slots: { default: () => h('button', 'Save') },
      global: { stubs: { teleport: true, transition: true } },
      attachTo: document.body,
    });
    await wrapper.setProps({ open: true });
    await nextTick();

    // On the panel, not on a button in it: the key that opened it may still be
    // on its way.
    const active = document.activeElement!;
    expect(active.getAttribute('role')).toBe('dialog');
    active.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    );
    expect(wrapper.emitted('update:open')).toEqual([[false]]);

    await wrapper.setProps({ open: false });
    expect(document.activeElement).toBe(opener);
  });
});
