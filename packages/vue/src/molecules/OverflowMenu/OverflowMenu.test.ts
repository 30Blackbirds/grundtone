import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import OverflowMenu from './OverflowMenu.vue';

const items = [
  { label: 'Edit', value: 'edit' },
  { label: 'Duplicate', value: 'duplicate' },
  { label: 'Delete', value: 'delete', danger: true },
];

function mountMenu(props = {}) {
  return mount(OverflowMenu, { props: { items, ...props } });
}

describe('OverflowMenu', () => {
  it('renders trigger button', () => {
    const wrapper = mountMenu();
    expect(wrapper.find('.gt-overflow-menu__trigger').exists()).toBe(true);
  });

  it('panel is hidden by default', () => {
    const wrapper = mountMenu();
    expect(wrapper.find('.gt-overflow-menu__panel').exists()).toBe(false);
  });

  it('opens on trigger click', async () => {
    const wrapper = mountMenu();
    await wrapper.find('.gt-overflow-menu__trigger').trigger('click');
    expect(wrapper.find('.gt-overflow-menu__panel').exists()).toBe(true);
    expect(wrapper.find('.gt-overflow-menu--open').exists()).toBe(true);
  });

  it('renders all items when open', async () => {
    const wrapper = mountMenu();
    await wrapper.find('.gt-overflow-menu__trigger').trigger('click');
    expect(wrapper.findAll('.gt-overflow-menu__link')).toHaveLength(3);
  });

  it('renders item labels', async () => {
    const wrapper = mountMenu();
    await wrapper.find('.gt-overflow-menu__trigger').trigger('click');
    const links = wrapper.findAll('.gt-overflow-menu__link');
    expect(links[0].text()).toBe('Edit');
    expect(links[2].text()).toBe('Delete');
  });

  it('emits select on item click', async () => {
    const wrapper = mountMenu();
    await wrapper.find('.gt-overflow-menu__trigger').trigger('click');
    await wrapper.findAll('.gt-overflow-menu__link')[0].trigger('click');
    expect(wrapper.emitted('select')![0][0]).toEqual(items[0]);
  });

  it('closes after selection', async () => {
    const wrapper = mountMenu();
    await wrapper.find('.gt-overflow-menu__trigger').trigger('click');
    await wrapper.findAll('.gt-overflow-menu__link')[0].trigger('click');
    expect(wrapper.find('.gt-overflow-menu__panel').exists()).toBe(false);
  });

  it('applies danger class', async () => {
    const wrapper = mountMenu();
    await wrapper.find('.gt-overflow-menu__trigger').trigger('click');
    expect(wrapper.findAll('.gt-overflow-menu__link')[2].classes()).toContain(
      'gt-overflow-menu__link--danger',
    );
  });

  it('applies active class', async () => {
    const activeItems = [
      { label: 'Newest', active: true },
      { label: 'Oldest' },
    ];
    const wrapper = mount(OverflowMenu, { props: { items: activeItems } });
    await wrapper.find('.gt-overflow-menu__trigger').trigger('click');
    expect(wrapper.findAll('.gt-overflow-menu__link')[0].classes()).toContain(
      'gt-overflow-menu__link--active',
    );
  });

  it('applies disabled class and aria-disabled', async () => {
    const disabledItems = [{ label: 'Locked', disabled: true }];
    const wrapper = mount(OverflowMenu, {
      props: { items: disabledItems },
    });
    await wrapper.find('.gt-overflow-menu__trigger').trigger('click');
    const link = wrapper.find('.gt-overflow-menu__link');
    expect(link.classes()).toContain('gt-overflow-menu__link--disabled');
    expect(link.attributes('aria-disabled')).toBe('true');
  });

  it('does not emit select for disabled items', async () => {
    const disabledItems = [{ label: 'Locked', disabled: true }];
    const wrapper = mount(OverflowMenu, {
      props: { items: disabledItems },
    });
    await wrapper.find('.gt-overflow-menu__trigger').trigger('click');
    await wrapper.find('.gt-overflow-menu__link').trigger('click');
    expect(wrapper.emitted('select')).toBeFalsy();
  });

  it('has aria-haspopup and aria-expanded', () => {
    const wrapper = mountMenu();
    const trigger = wrapper.find('.gt-overflow-menu__trigger');
    expect(trigger.attributes('aria-haspopup')).toBe('menu');
    expect(trigger.attributes('aria-expanded')).toBe('false');
  });

  it('renders custom label on trigger', () => {
    const wrapper = mountMenu({ label: 'Sortér' });
    expect(wrapper.find('.gt-overflow-menu__trigger').text()).toBe('Sortér');
  });

  it('accepts align prop', () => {
    const wrapper = mountMenu({ align: 'left' });
    expect(wrapper.exists()).toBe(true);
  });

  it('applies bordered class when label is provided', () => {
    const wrapper = mountMenu({ label: 'Sortér' });
    expect(wrapper.find('.gt-overflow-menu--bordered').exists()).toBe(true);
  });

  it('renders panel with role="menu"', async () => {
    const wrapper = mountMenu();
    await wrapper.find('.gt-overflow-menu__trigger').trigger('click');
    expect(wrapper.find('[role="menu"]').exists()).toBe(true);
  });

  it('renders links as <a> when href provided', async () => {
    const linkItems = [{ label: 'Go', href: '/page' }];
    const wrapper = mount(OverflowMenu, { props: { items: linkItems } });
    await wrapper.find('.gt-overflow-menu__trigger').trigger('click');
    expect(wrapper.find('.gt-overflow-menu__link').element.tagName).toBe('A');
  });

  it('closes on Escape key', async () => {
    const wrapper = mountMenu();
    await wrapper.find('.gt-overflow-menu__trigger').trigger('click');
    expect(wrapper.find('.gt-overflow-menu__panel').exists()).toBe(true);
    await wrapper
      .find('.gt-overflow-menu')
      .trigger('keydown', { key: 'Escape' });
    expect(wrapper.find('.gt-overflow-menu__panel').exists()).toBe(false);
  });

  describe('switcher items (description, avatar, current, dot)', () => {
    const places = [
      {
        label: 'North Studio',
        value: 'north',
        description: 'Studio 1 · Tenant',
        avatar: { name: 'North Studio', shape: 'square' as const },
        current: true,
      },
      {
        label: 'Harbour Hall',
        value: 'harbour',
        description: 'Owner',
        avatar: { name: 'Harbour Hall', src: '/logo.png' },
        dot: true,
      },
    ];

    async function openSwitcher(props = {}) {
      const wrapper = mount(OverflowMenu, {
        props: { items: places, label: 'North Studio', ...props },
        attachTo: document.body,
      });
      await wrapper.find('.gt-overflow-menu__trigger').trigger('click');
      await new Promise(r => setTimeout(r));
      return wrapper;
    }

    it('keeps plain items rendering only their label', async () => {
      const wrapper = mountMenu();
      await wrapper.find('.gt-overflow-menu__trigger').trigger('click');
      const link = wrapper.find('.gt-overflow-menu__link');
      expect(link.classes()).not.toContain('gt-overflow-menu__link--rich');
      expect(link.find('.gt-overflow-menu__text').exists()).toBe(false);
      expect(link.attributes('aria-current')).toBeUndefined();
      expect(link.attributes('aria-describedby')).toBeUndefined();
    });

    it('renders the description as the item description, not its name', async () => {
      const wrapper = await openSwitcher();
      const link = wrapper.findAll('.gt-overflow-menu__link')[0];
      const desc = link.find('.gt-overflow-menu__description');
      expect(desc.text()).toBe('Studio 1 · Tenant');
      expect(desc.attributes('aria-hidden')).toBe('true');
      expect(link.attributes('aria-describedby')).toBe(desc.attributes('id'));
      wrapper.unmount();
    });

    it('renders a decorative avatar', async () => {
      const wrapper = await openSwitcher();
      const avatars = wrapper.findAll('.gt-avatar');
      expect(avatars).toHaveLength(2);
      expect(avatars[0].classes()).toContain('gt-avatar--square');
      expect(avatars[0].attributes('aria-hidden')).toBe('true');
      expect(avatars[1].find('img').attributes('alt')).toBe('');
      wrapper.unmount();
    });

    it('marks the current item with aria-current and a hidden check', async () => {
      const wrapper = await openSwitcher();
      const [current, other] = wrapper.findAll('.gt-overflow-menu__link');
      expect(current.attributes('aria-current')).toBe('true');
      expect(current.attributes('role')).toBe('menuitem');
      expect(
        current.find('.gt-overflow-menu__check').attributes('aria-hidden'),
      ).toBe('true');
      expect(other.attributes('aria-current')).toBeUndefined();
      expect(other.find('.gt-overflow-menu__check').exists()).toBe(false);
      wrapper.unmount();
    });

    it('focuses the current item when the menu opens', async () => {
      const items = [places[1], places[0]];
      const wrapper = await openSwitcher({ items });
      expect(document.activeElement?.textContent).toContain('North Studio');
      wrapper.unmount();
    });

    it('renders the dot hidden with Danish screen-reader text', async () => {
      const wrapper = await openSwitcher();
      const link = wrapper.findAll('.gt-overflow-menu__link')[1];
      expect(
        link.find('.gt-overflow-menu__dot').attributes('aria-hidden'),
      ).toBe('true');
      expect(link.find('.sr-only').text()).toBe(', ny aktivitet');
      wrapper.unmount();
    });

    it('lets the dot text be overridden', async () => {
      const wrapper = await openSwitcher({ dotLabel: 'unread' });
      const link = wrapper.findAll('.gt-overflow-menu__link')[1];
      expect(link.find('.sr-only').text()).toBe(', unread');
      wrapper.unmount();
    });

    it('still emits the selected item', async () => {
      const wrapper = await openSwitcher();
      await wrapper.findAll('.gt-overflow-menu__link')[1].trigger('click');
      expect(wrapper.emitted('select')![0][0]).toEqual(places[1]);
      wrapper.unmount();
    });
  });
});
