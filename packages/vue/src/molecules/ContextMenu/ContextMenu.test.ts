import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import GTContextMenu from './ContextMenu.vue';

enableAutoUnmount(afterEach);
afterEach(() => vi.useRealTimers());

const items = [
  { label: 'Rename', value: 'rename' },
  { label: 'Delete', value: 'delete', danger: true },
];

function setup(props = {}) {
  const wrapper = mount(GTContextMenu, {
    props: { items, ...props },
    slots: { default: '<a href="#" class="row">A</a><input class="field" />' },
    attachTo: document.body,
  });
  const menu = () => wrapper.find('[role="menu"]');
  /** Whether the browser's own menu was held back. */
  const press = async (selector: string, type = 'contextmenu', init = {}) => {
    const event = new MouseEvent(type, {
      bubbles: true,
      cancelable: true,
      clientX: 10,
      clientY: 20,
      ...init,
    });
    wrapper.find(selector).element.dispatchEvent(event);
    await flushPromises();
    return event.defaultPrevented;
  };
  return { wrapper, menu, press };
}

describe('GTContextMenu', () => {
  it('opens in place of the browser menu, with a name', async () => {
    const { wrapper, menu, press } = setup();
    expect(await press('.row')).toBe(true);
    expect(menu().attributes('aria-label')).toBe('Actions');
    expect(document.activeElement?.textContent).toContain('Rename');
    expect(wrapper.emitted('open')).toEqual([[wrapper.find('.row').element]]);
  });

  it('leaves the browser menu in text fields, and when disabled', async () => {
    const { wrapper, menu, press } = setup();
    expect(await press('.field')).toBe(false);
    await wrapper.setProps({ disabled: true });
    expect(await press('.row')).toBe(false);
    expect(menu().exists()).toBe(false);
  });

  it('shows the items set when it opens', async () => {
    const { wrapper, menu, press } = setup({
      onOpen: () => void wrapper.setProps({ items: [{ label: 'New' }] }),
    });
    await press('.row');
    expect(menu().text()).toBe('New');
  });

  it('sends the chosen item, and gives focus back', async () => {
    const { wrapper, menu, press } = setup();
    const row = wrapper.find<HTMLElement>('.row').element;
    row.focus();
    await press('.row');
    await menu().findAll('[role="menuitem"]')[1]!.trigger('click');
    expect(wrapper.emitted('select')).toEqual([[items[1]]]);
    expect(wrapper.emitted('close')).toHaveLength(1);
    expect(menu().exists()).toBe(false);
    expect(document.activeElement).toBe(row);
  });

  it.each([{ key: 'F10', shiftKey: true }, { key: 'ContextMenu' }])(
    'opens with $key',
    async init => {
      const { wrapper, menu } = setup();
      await wrapper.find('.field').trigger('keydown', init);
      expect(menu().exists()).toBe(false);
      await wrapper.find('.row').trigger('keydown', init);
      expect(menu().exists()).toBe(true);
    },
  );

  it('lets the innermost menu answer', async () => {
    const wrapper = mount({
      components: { GTContextMenu },
      data: () => ({ items }),
      template: `<GTContextMenu :items="items" aria-label="Outer">
        <GTContextMenu :items="items" aria-label="Inner"><b>x</b></GTContextMenu>
      </GTContextMenu>`,
    });
    await wrapper.find('b').trigger('contextmenu');
    expect(
      wrapper.findAll('[role="menu"]').map(m => m.attributes('aria-label')),
    ).toEqual(['Inner']);
  });

  describe('a long press', () => {
    const touch = { pointerType: 'touch', isPrimary: true };
    async function hold(end?: [string, object]) {
      vi.useFakeTimers();
      const { wrapper, menu } = setup();
      const row = wrapper.find('.row');
      await row.trigger('pointerdown', { ...touch, clientX: 5, clientY: 5 });
      if (end) await row.trigger(...end);
      await vi.advanceTimersByTimeAsync(800);
      return { row, menu };
    }

    it('opens the menu, and the lifted finger does not click', async () => {
      const { row, menu } = await hold();
      expect(menu().exists()).toBe(true);
      const click = new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
      });
      row.element.dispatchEvent(click);
      expect(click.defaultPrevented).toBe(true);
      expect(menu().exists()).toBe(true);
      await row.trigger('click');
      expect(menu().exists()).toBe(false);
    });

    it.each<[string, object]>([
      ['pointerup', {}],
      ['pointercancel', {}],
      ['pointermove', { clientX: 5, clientY: 40 }],
    ])('is not one after %s', async (type, init) => {
      const { menu } = await hold([type, init]);
      expect(menu().exists()).toBe(false);
    });
  });
});
