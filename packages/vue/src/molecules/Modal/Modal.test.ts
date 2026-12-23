import { afterEach, describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { defineComponent, h, nextTick, ref } from 'vue';
import Modal from './Modal.vue';

const BASE = 'gt-modal';

function mountModal(props: Record<string, unknown> = {}) {
  return mount(Modal, {
    props: { open: true, title: 'Test Modal', ...props },
    slots: {
      default: '<p>Body content</p>',
      footer: '<button>OK</button>',
    },
    global: { stubs: { Teleport: true } },
  });
}

describe('Modal', () => {
  it('renders when open', () => {
    const wrapper = mountModal();
    expect(wrapper.find(`.${BASE}`).exists()).toBe(true);
    expect(wrapper.find(`.${BASE}__dialog`).exists()).toBe(true);
  });

  it('does not render when closed', () => {
    const wrapper = mountModal({ open: false });
    expect(wrapper.find(`.${BASE}`).exists()).toBe(false);
  });

  it('renders title', () => {
    const wrapper = mountModal({ title: 'Confirm delete' });
    expect(wrapper.find(`.${BASE}__title`).text()).toBe('Confirm delete');
  });

  it('has role="dialog" and aria-modal', () => {
    const wrapper = mountModal();
    const dialog = wrapper.find(`.${BASE}__dialog`);
    expect(dialog.attributes('role')).toBe('dialog');
    expect(dialog.attributes('aria-modal')).toBe('true');
  });

  it('has aria-labelledby pointing to title', () => {
    const wrapper = mountModal();
    const dialog = wrapper.find(`.${BASE}__dialog`);
    const titleId = wrapper.find(`.${BASE}__title`).attributes('id');
    expect(dialog.attributes('aria-labelledby')).toBe(titleId);
  });

  it('renders body slot', () => {
    const wrapper = mountModal();
    expect(wrapper.find(`.${BASE}__body`).text()).toContain('Body content');
  });

  it('renders footer slot', () => {
    const wrapper = mountModal();
    const footer = wrapper.find(`.${BASE}__footer`);
    expect(footer.exists()).toBe(true);
    expect(footer.text()).toContain('OK');
  });

  it('hides footer when no footer slot', () => {
    const wrapper = mount(Modal, {
      props: { open: true, title: 'No footer' },
      slots: { default: '<p>Body</p>' },
      global: { stubs: { Teleport: true } },
    });
    expect(wrapper.find(`.${BASE}__footer`).exists()).toBe(false);
  });

  // Close button
  it('shows close button in standard variant', () => {
    const wrapper = mountModal();
    expect(wrapper.find(`.${BASE}__close`).exists()).toBe(true);
  });

  it('hides close button in persistent variant', () => {
    const wrapper = mountModal({ persistent: true });
    expect(wrapper.find(`.${BASE}__close`).exists()).toBe(false);
  });

  it('emits update:open and close on close button click', async () => {
    const wrapper = mountModal();
    await wrapper.find(`.${BASE}__close`).trigger('click');
    expect(wrapper.emitted('update:open')).toBeTruthy();
    expect(wrapper.emitted('update:open')![0]).toEqual([false]);
    expect(wrapper.emitted('close')).toBeTruthy();
  });

  // Escape
  it('emits close on Escape key', async () => {
    const wrapper = mountModal();
    await wrapper.find(`.${BASE}`).trigger('keydown', { key: 'Escape' });
    expect(wrapper.emitted('update:open')![0]).toEqual([false]);
  });

  it('does not close on Escape when persistent', async () => {
    const wrapper = mountModal({ persistent: true });
    await wrapper.find(`.${BASE}`).trigger('keydown', { key: 'Escape' });
    expect(wrapper.emitted('update:open')).toBeFalsy();
  });

  // Backdrop click
  it('emits close on backdrop click', async () => {
    const wrapper = mountModal();
    // Click on the backdrop itself (not dialog)
    await wrapper.find(`.${BASE}`).trigger('click');
    expect(wrapper.emitted('update:open')![0]).toEqual([false]);
  });

  it('does not close on dialog click', async () => {
    const wrapper = mountModal();
    await wrapper.find(`.${BASE}__dialog`).trigger('click');
    expect(wrapper.emitted('update:open')).toBeFalsy();
  });

  it('does not close on backdrop click when persistent', async () => {
    const wrapper = mountModal({ persistent: true });
    await wrapper.find(`.${BASE}`).trigger('click');
    expect(wrapper.emitted('update:open')).toBeFalsy();
  });

  // CSS prefix
  it('uses gt- prefix', () => {
    const wrapper = mountModal();
    expect(wrapper.find(`.${BASE}`).exists()).toBe(true);
  });
});

describe('Modal variant, size and title bar', () => {
  it('defaults to the default variant and md size', () => {
    const dialog = mountModal().find(`.${BASE}__dialog`);
    expect(dialog.classes()).toContain(`${BASE}__dialog--md`);
    expect(dialog.classes()).not.toContain(`${BASE}__dialog--window`);
  });

  it.each(['sm', 'md', 'lg', 'full'] as const)('applies size %s', size => {
    const dialog = mountModal({ size }).find(`.${BASE}__dialog`);
    expect(dialog.classes()).toContain(`${BASE}__dialog--${size}`);
  });

  it('window variant keeps the title and the close button in the title bar', () => {
    const wrapper = mountModal({ variant: 'window' });
    const dialog = wrapper.find(`.${BASE}__dialog`);
    expect(dialog.classes()).toContain(`${BASE}__dialog--window`);
    const header = dialog.find(`.${BASE}__header`);
    expect(header.find('h2').text()).toBe('Test Modal');
    expect(header.find(`.${BASE}__close`).attributes('aria-label')).toBe(
      'Close',
    );
    expect(dialog.attributes('aria-labelledby')).toBe(
      header.find('h2').attributes('id'),
    );
  });

  it('renders the titlebar slot between title and close button', () => {
    const wrapper = mount(Modal, {
      props: { open: true, title: 'T', variant: 'window' },
      slots: { titlebar: '<span class="hint">esc</span>' },
      global: { stubs: { Teleport: true } },
    });
    const header = wrapper.find(`.${BASE}__header`);
    const children = [...header.element.children].map(c => c.className);
    expect(children).toEqual([
      `${BASE}__title`,
      `${BASE}__titlebar-actions`,
      `${BASE}__close`,
    ]);
    expect(header.find('.hint').text()).toBe('esc');
  });

  it('omits the titlebar wrapper without the slot', () => {
    expect(mountModal().find(`.${BASE}__titlebar-actions`).exists()).toBe(
      false,
    );
  });
});

describe('Modal Escape and stacking', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('stops Escape from reaching outer listeners', async () => {
    const outer = { count: 0 };
    const host = document.createElement('div');
    host.addEventListener('keydown', () => outer.count++);
    document.body.appendChild(host);
    const wrapper = mount(Modal, {
      props: { open: true, title: 'T' },
      global: { stubs: { Teleport: true } },
      attachTo: host,
    });
    await wrapper.find(`.${BASE}`).trigger('keydown', { key: 'Escape' });
    expect(wrapper.emitted('update:open')![0]).toEqual([false]);
    expect(outer.count).toBe(0);
    wrapper.unmount();
  });

  it('lets other keys through', async () => {
    const outer = { count: 0 };
    const host = document.createElement('div');
    host.addEventListener('keydown', () => outer.count++);
    document.body.appendChild(host);
    const wrapper = mount(Modal, {
      props: { open: true, title: 'T' },
      global: { stubs: { Teleport: true } },
      attachTo: host,
    });
    await wrapper.find(`.${BASE}`).trigger('keydown', { key: 'a' });
    expect(outer.count).toBe(1);
    wrapper.unmount();
  });

  function nested(teleport: boolean) {
    const outerOpen = ref(true);
    const innerOpen = ref(true);
    const Host = defineComponent({
      setup: () => () =>
        h(
          Modal,
          {
            open: outerOpen.value,
            title: 'Outer',
            'onUpdate:open': (v: boolean) => (outerOpen.value = v),
          },
          {
            default: () =>
              h(Modal, {
                open: innerOpen.value,
                title: 'Inner',
                'onUpdate:open': (v: boolean) => (innerOpen.value = v),
              }),
          },
        ),
    });
    const wrapper = mount(Host, {
      attachTo: document.body,
      global: teleport ? {} : { stubs: { Teleport: true } },
    });
    return { wrapper, outerOpen, innerOpen };
  }

  it.each([
    ['nested in the DOM', false],
    ['teleported to body', true],
  ])('closes nested modals one at a time (%s)', async (_n, teleport) => {
    const { wrapper, outerOpen, innerOpen } = nested(teleport);
    await nextTick();
    const dialogs = () =>
      [...document.querySelectorAll<HTMLElement>('[role="dialog"]')].map(
        d => d.querySelector('h2')!.textContent,
      );
    expect(dialogs()).toEqual(['Outer', 'Inner']);

    const inner = [...document.querySelectorAll<HTMLElement>(`.${BASE}`)].find(
      el =>
        el.querySelector('h2')?.textContent === 'Inner' &&
        !el.querySelector(`.${BASE} .${BASE}`),
    )!;
    inner
      .querySelector(`.${BASE}__dialog`)!
      .dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
      );
    await nextTick();
    expect(innerOpen.value).toBe(false);
    expect(outerOpen.value).toBe(true);

    document
      .querySelector(`.${BASE}__dialog`)!
      .dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
      );
    await nextTick();
    expect(outerOpen.value).toBe(false);
    wrapper.unmount();
  });

  it('keeps Escape inside a persistent modal', async () => {
    const outer = { count: 0 };
    const host = document.createElement('div');
    host.addEventListener('keydown', () => outer.count++);
    document.body.appendChild(host);
    const wrapper = mount(Modal, {
      props: { open: true, title: 'T', persistent: true },
      global: { stubs: { Teleport: true } },
      attachTo: host,
    });
    await wrapper.find(`.${BASE}`).trigger('keydown', { key: 'Escape' });
    expect(wrapper.emitted('update:open')).toBeFalsy();
    expect(outer.count).toBe(0);
    wrapper.unmount();
  });
});

describe('Modal initial focus', () => {
  it('focuses the initialFocus element on open', async () => {
    const wrapper = mount(Modal, {
      props: { open: false, title: 'T', initialFocus: '#target' },
      slots: { default: '<button>first</button><input id="target" />' },
      attachTo: document.body,
    });
    await wrapper.setProps({ open: true });
    await new Promise(r => requestAnimationFrame(() => r(null)));
    expect(document.activeElement?.id).toBe('target');
    wrapper.unmount();
  });
});
