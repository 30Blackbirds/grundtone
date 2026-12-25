import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { defineComponent, ref } from 'vue';
import ConfirmDialog from './ConfirmDialog.vue';
import { bands } from '../../../../../fixtures/rockfaker';
import { GTModal, GT_DIALOG_DEFAULTS_KEY } from '../Modal';

function mountDialog(props: Record<string, unknown> = {}) {
  return mount(ConfirmDialog, {
    props: { open: true, title: 'Slet nøgle?', ...props },
    global: { stubs: { Teleport: true } },
  });
}

function buttonByText(wrapper: ReturnType<typeof mountDialog>, text: string) {
  return wrapper.findAll('button').find(b => b.text().includes(text));
}

describe('ConfirmDialog', () => {
  it('renders title, message and both buttons when open', () => {
    const wrapper = mountDialog({ message: 'Handlingen kan ikke fortrydes.' });
    expect(wrapper.text()).toContain('Slet nøgle?');
    expect(wrapper.text()).toContain('Handlingen kan ikke fortrydes.');
    expect(buttonByText(wrapper, 'Confirm')).toBeTruthy();
    expect(buttonByText(wrapper, 'Cancel')).toBeTruthy();
  });

  it('uses custom labels', () => {
    const wrapper = mountDialog({
      confirmLabel: 'Slet',
      cancelLabel: 'Behold',
    });
    expect(buttonByText(wrapper, 'Slet')).toBeTruthy();
    expect(buttonByText(wrapper, 'Behold')).toBeTruthy();
  });

  it('names the close button, "Close" by default', () => {
    const closeName = (props?: Record<string, unknown>) =>
      mountDialog(props).get('.gt-modal__close').attributes('aria-label');
    expect(closeName()).toBe('Close');
    expect(closeName({ closeLabel: 'Luk' })).toBe('Luk');
  });

  it('declares closeLabel instead of relying on attribute fallthrough', () => {
    const wrapper = mountDialog({ closeLabel: 'Luk' });
    expect(wrapper.props('closeLabel')).toBe('Luk');
    expect(wrapper.vm.$attrs).not.toHaveProperty('closeLabel');
  });

  it('emits confirm (and does NOT close) on confirm click', async () => {
    const wrapper = mountDialog();
    await buttonByText(wrapper, 'Confirm')!.trigger('click');
    expect(wrapper.emitted('confirm')).toBeTruthy();
    // Parent controls closing (e.g. after an async action) — no update:open here.
    expect(wrapper.emitted('update:open')).toBeFalsy();
  });

  it('emits cancel + update:open(false) on cancel click', async () => {
    const wrapper = mountDialog();
    await buttonByText(wrapper, 'Cancel')!.trigger('click');
    expect(wrapper.emitted('cancel')).toBeTruthy();
    expect(wrapper.emitted('update:open')![0]).toEqual([false]);
  });

  it('confirm button is negative variant when destructive', () => {
    const confirm = buttonByText(
      mountDialog({ destructive: true }),
      'Confirm',
    )!;
    expect(confirm.classes()).toContain('gt-btn--negative');
  });

  it('confirm button is primary variant by default', () => {
    const confirm = buttonByText(mountDialog(), 'Confirm')!;
    expect(confirm.classes()).toContain('gt-btn--primary');
  });

  it('keeps confirm disabled until the parent allows it', async () => {
    const wrapper = mountDialog({ confirmDisabled: true });
    // Looked up again each time: the stubbed Teleport renders new elements
    const confirm = () => buttonByText(wrapper, 'Confirm')!;
    expect(confirm().attributes('disabled')).toBeDefined();
    await confirm().trigger('click');
    expect(wrapper.emitted('confirm')).toBeUndefined();

    await wrapper.setProps({ confirmDisabled: false });
    expect(confirm().attributes('disabled')).toBeUndefined();
    await confirm().trigger('click');
    expect(wrapper.emitted('confirm')).toHaveLength(1);
  });

  it('can be cancelled while confirm is disabled', async () => {
    const wrapper = mountDialog({ confirmDisabled: true });
    await buttonByText(wrapper, 'Cancel')!.trigger('click');
    expect(wrapper.emitted('cancel')).toHaveLength(1);
    expect(wrapper.emitted('update:open')).toEqual([[false]]);
  });

  it('enables confirm from a field in the default slot', async () => {
    const [{ name }] = bands;
    const wrapper = mount(
      defineComponent({
        components: { ConfirmDialog },
        setup: () => ({ name, typed: ref('') }),
        template: `<ConfirmDialog open title="Delete?" :confirm-disabled="typed !== name">
          <input v-model="typed" />
        </ConfirmDialog>`,
      }),
      { global: { stubs: { Teleport: true } } },
    );
    const confirm = wrapper
      .findAll('button')
      .find(b => b.text().includes('Confirm'))!;
    await wrapper.find('input').setValue(name.slice(0, -1));
    expect(confirm.attributes('disabled')).toBeDefined();
    await wrapper.find('input').setValue(name);
    expect(confirm.attributes('disabled')).toBeUndefined();
  });

  it('focuses the initialFocus element on open', async () => {
    const wrapper = mount(ConfirmDialog, {
      props: { open: false, title: 'Delete?', initialFocus: 'input' },
      slots: { default: '<input id="name" />' },
      attachTo: document.body,
    });
    await wrapper.setProps({ open: true });
    await new Promise(r => requestAnimationFrame(() => r(null)));
    expect(document.activeElement?.id).toBe('name');
    wrapper.unmount();
  });

  it('does not render when closed', () => {
    expect(mountDialog({ open: false }).text()).not.toContain('Slet nøgle?');
  });

  it('forwards the look to GTModal', () => {
    const look = {
      variant: 'window',
      transition: 'rise',
      closePosition: 'start',
      closeIcon: 'box',
      titleAlign: 'center',
    } as const;
    expect(mountDialog(look).findComponent(GTModal).props()).toMatchObject(
      look,
    );
  });

  it('keeps the default look when nothing is set', () => {
    const wrapper = mountDialog();
    expect(wrapper.find('.gt-modal__dialog--window').exists()).toBe(false);
    expect(wrapper.findComponent({ name: 'Transition' }).props('name')).toBe(
      'gt-modal--scale',
    );
  });

  it('follows the dialog defaults, and its own props win', () => {
    const mountWith = (props: Record<string, unknown>) =>
      mount(ConfirmDialog, {
        props: { open: true, title: 'Delete?', ...props },
        global: {
          stubs: { Teleport: true },
          provide: {
            [GT_DIALOG_DEFAULTS_KEY as symbol]: { variant: 'window' },
          },
        },
      });
    const isWindow = (w: ReturnType<typeof mountWith>) =>
      w.find('.gt-modal__dialog--window').exists();
    expect(isWindow(mountWith({}))).toBe(true);
    expect(isWindow(mountWith({ variant: 'default' }))).toBe(false);
  });
});
