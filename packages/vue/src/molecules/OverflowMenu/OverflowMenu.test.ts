import { describe, it, expect } from 'vitest';
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { h } from 'vue';
import { GT_ICON_REGISTRY_KEY } from '../../atoms/Icon/types';
import OverflowMenu from './OverflowMenu.vue';
import {
  people,
  places as fixturePlaces,
} from '../../../../../fixtures/rockfaker';

const [studio, association] = fixturePlaces;
const person = people[0];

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
        label: studio.name,
        value: 'studio',
        description: 'Studio 1 · Tenant',
        avatar: { name: studio.name, shape: 'square' as const },
        current: true,
      },
      {
        label: association.name,
        value: 'association',
        description: 'Owner',
        avatar: { name: association.name, src: '/logo.png' },
        dot: true,
      },
    ];

    async function openSwitcher(props = {}) {
      const wrapper = mount(OverflowMenu, {
        props: { items: places, label: studio.name, ...props },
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
      expect(document.activeElement?.textContent).toContain(studio.name);
      wrapper.unmount();
    });

    it('renders the dot hidden with English screen-reader text', async () => {
      const wrapper = await openSwitcher();
      const link = wrapper.findAll('.gt-overflow-menu__link')[1];
      expect(
        link.find('.gt-overflow-menu__dot').attributes('aria-hidden'),
      ).toBe('true');
      expect(link.find('.sr-only').text()).toBe(', new activity');
      wrapper.unmount();
    });

    it('lets the dot text be overridden', async () => {
      const wrapper = await openSwitcher({ dotLabel: 'unread' });
      const link = wrapper.findAll('.gt-overflow-menu__link')[1];
      expect(link.find('.sr-only').text()).toBe(', unread');
      wrapper.unmount();
    });

    describe('dot on the closed trigger', () => {
      const trigger = (w: ReturnType<typeof mount>) =>
        w.find('.gt-overflow-menu__trigger');
      const dot = (w: ReturnType<typeof mount>) =>
        trigger(w).find('.gt-overflow-menu__dot--trigger');

      it('is off unless asked for, also when an item has a dot', () => {
        const wrapper = mount(OverflowMenu, { props: { items: places } });
        expect(dot(wrapper).exists()).toBe(false);
        expect(trigger(wrapper).attributes('aria-label')).toBe('More options');
      });

      it('follows the items and adds the text to the accessible name', async () => {
        const wrapper = mount(OverflowMenu, {
          props: { items: places, triggerDot: true },
        });
        expect(dot(wrapper).attributes('aria-hidden')).toBe('true');
        expect(trigger(wrapper).attributes('aria-label')).toBe(
          'More options, new activity',
        );

        await wrapper.setProps({
          items: places.map(place => ({ ...place, dot: false })),
        });
        expect(dot(wrapper).exists()).toBe(false);
        expect(trigger(wrapper).attributes('aria-label')).toBe('More options');
      });

      it('reads the text after a visible label, and looks in groups', () => {
        const wrapper = mount(OverflowMenu, {
          props: {
            groups: [{ items: places }],
            label: studio.name,
            triggerDot: true,
            dotLabel: 'unread',
          },
        });
        expect(trigger(wrapper).attributes('aria-label')).toBeUndefined();
        expect(trigger(wrapper).text()).toBe(`${studio.name}, unread`);
      });

      it('leaves the trigger while the menu is open', async () => {
        const wrapper = mount(OverflowMenu, {
          props: { items: places, triggerDot: true },
        });
        await trigger(wrapper).trigger('click');
        expect(dot(wrapper).exists()).toBe(false);
        expect(wrapper.findAll('.gt-overflow-menu__dot')).toHaveLength(1);
        await trigger(wrapper).trigger('click');
        expect(dot(wrapper).exists()).toBe(true);
        wrapper.unmount();
      });
    });

    it('still emits the selected item', async () => {
      const wrapper = await openSwitcher();
      await wrapper.findAll('.gt-overflow-menu__link')[1].trigger('click');
      expect(wrapper.emitted('select')![0][0]).toEqual(places[1]);
      wrapper.unmount();
    });
  });
});

describe('OverflowMenu shell extensions', () => {
  const registry = {
    inbox: { body: '<path d="M0 0h1v1z"/>', viewBox: '0 0 16 16' },
  };

  async function open(props: Record<string, unknown> = {}, slots = {}) {
    const wrapper = mount(OverflowMenu, {
      props: { items, ...props },
      slots,
      attachTo: document.body,
      global: { provide: { [GT_ICON_REGISTRY_KEY as symbol]: registry } },
    });
    await wrapper.find('.gt-overflow-menu__trigger').trigger('click');
    await new Promise(r => setTimeout(r));
    return wrapper;
  }

  const key = (wrapper: ReturnType<typeof mount>, k: string) =>
    wrapper.find('.gt-overflow-menu').trigger('keydown', { key: k });

  describe('#trigger slot', () => {
    it('replaces the trigger content and keeps the real button', async () => {
      const wrapper = mount(OverflowMenu, {
        props: { items },
        slots: {
          trigger: ({ open }: { open: boolean }) =>
            h(
              'span',
              { class: 'me' },
              open ? `${person.firstName} (open)` : person.firstName,
            ),
        },
      });
      const trigger = wrapper.find('button.gt-overflow-menu__trigger');
      expect(trigger.find('.me').text()).toBe(person.firstName);
      expect(trigger.text()).not.toContain('\u22EF');
      expect(trigger.attributes('aria-haspopup')).toBe('menu');
      expect(trigger.attributes('aria-expanded')).toBe('false');
      // The slot content names the button, as `label` does.
      expect(trigger.attributes('aria-label')).toBeUndefined();
      await trigger.trigger('click');
      expect(trigger.attributes('aria-expanded')).toBe('true');
      expect(trigger.find('.me').text()).toBe(`${person.firstName} (open)`);
    });

    it('labels the menu with its trigger', async () => {
      const wrapper = await open();
      const trigger = wrapper.find('.gt-overflow-menu__trigger');
      const menu = wrapper.find('[role="menu"]');
      expect(menu.attributes('aria-labelledby')).toBe(trigger.attributes('id'));
      expect(trigger.attributes('aria-controls')).toBe(menu.attributes('id'));
      wrapper.unmount();
    });
  });

  describe('groups', () => {
    const groups = [
      {
        label: 'Account',
        items: [{ label: 'Profile' }, { label: 'Settings' }],
      },
      { items: [{ label: 'Help' }] },
      { label: 'Session', items: [{ label: 'Sign out', danger: true }] },
    ];

    it('renders labelled groups with separators between them', async () => {
      const wrapper = await open({ groups });
      const menu = wrapper.find('[role="menu"]');
      const groupEls = menu.findAll('[role="group"]');
      expect(groupEls).toHaveLength(3);
      const first = groupEls[0]!;
      const labelId = first.attributes('aria-labelledby')!;
      expect(document.getElementById(labelId)?.textContent?.trim()).toBe(
        'Account',
      );
      expect(document.getElementById(labelId)?.getAttribute('role')).toBe(
        'presentation',
      );
      expect(groupEls[1]!.attributes('aria-labelledby')).toBeUndefined();
      expect(menu.findAll('[role="separator"]')).toHaveLength(2);
      expect(menu.findAll('[role="menuitem"]')).toHaveLength(4);
      expect(
        menu.findAll('li').every(li => li.attributes('role') === 'none'),
      ).toBe(true);
      wrapper.unmount();
    });

    it('ignores items when groups are given', async () => {
      const wrapper = await open({ groups });
      expect(wrapper.text()).not.toContain('Duplicate');
      wrapper.unmount();
    });

    it('moves focus over items only, skipping labels and separators', async () => {
      const wrapper = await open({ groups });
      const focused = () => document.activeElement?.textContent?.trim();
      expect(focused()).toBe('Profile');
      await key(wrapper, 'ArrowDown');
      await key(wrapper, 'ArrowDown');
      expect(focused()).toBe('Help');
      await key(wrapper, 'ArrowDown');
      expect(focused()).toBe('Sign out');
      await key(wrapper, 'ArrowDown');
      expect(focused()).toBe('Profile');
      await key(wrapper, 'End');
      expect(focused()).toBe('Sign out');
      await key(wrapper, 'ArrowUp');
      expect(focused()).toBe('Help');
      wrapper.unmount();
    });

    it('keeps a flat items menu without group or separator roles', async () => {
      const wrapper = await open();
      expect(wrapper.find('[role="group"]').exists()).toBe(false);
      expect(wrapper.find('[role="separator"]').exists()).toBe(false);
      expect(wrapper.find('.gt-overflow-menu__panel').attributes('role')).toBe(
        'menu',
      );
      wrapper.unmount();
    });
  });

  describe('icon and hint', () => {
    it('renders a decorative leading icon', async () => {
      const wrapper = await open({
        items: [{ label: 'Inbox', icon: 'inbox' }],
      });
      const icon = wrapper.find('.gt-overflow-menu__link .gt-icon');
      expect(icon.exists()).toBe(true);
      expect(icon.attributes('aria-hidden')).toBe('true');
      wrapper.unmount();
    });

    it('reads the hint as the description, not in the name', async () => {
      const wrapper = await open({ items: [{ label: 'Inbox', hint: '3' }] });
      const link = wrapper.find('.gt-overflow-menu__link');
      const hint = link.find('.gt-overflow-menu__hint');
      expect(hint.text()).toBe('3');
      expect(hint.attributes('aria-hidden')).toBe('true');
      expect(link.attributes('aria-describedby')).toBe(hint.attributes('id'));
      wrapper.unmount();
    });

    it('describes the item with hintLabel when given', async () => {
      const wrapper = await open({
        items: [
          {
            label: 'Inbox',
            hint: '3',
            hintLabel: '3 unread',
            description: 'Mail',
          },
        ],
      });
      const link = wrapper.find('.gt-overflow-menu__link');
      const ids = link.attributes('aria-describedby')!.split(' ');
      expect(ids).toHaveLength(2);
      expect(ids.map(id => document.getElementById(id)?.textContent)).toEqual([
        'Mail',
        '3 unread',
      ]);
      wrapper.unmount();
    });
  });

  describe('#footer slot', () => {
    it('renders below the items, outside the menu and its focus order', async () => {
      const wrapper = await open(
        {},
        { footer: `<span class="ver">Signed in as ${person.email}</span>` },
      );
      const panel = wrapper.find('.gt-overflow-menu__panel');
      expect(panel.attributes('role')).toBeUndefined();
      const menu = panel.find('[role="menu"]');
      const footer = panel.find('.gt-overflow-menu__footer');
      expect(footer.text()).toContain(person.email);
      expect(menu.element.contains(footer.element)).toBe(false);
      expect(footer.find('[tabindex]').exists()).toBe(false);
      expect(menu.attributes('id')).toBe(
        wrapper.find('.gt-overflow-menu__trigger').attributes('aria-controls'),
      );
      await key(wrapper, 'End');
      expect(document.activeElement?.textContent).toBe('Delete');
      await key(wrapper, 'ArrowDown');
      expect(document.activeElement?.textContent).toBe('Edit');
      wrapper.unmount();
    });

    it('does not close when the footer is clicked', async () => {
      const wrapper = await open({}, { footer: '<span class="f">v1</span>' });
      (wrapper.find('.f').element as HTMLElement).click();
      await wrapper.vm.$nextTick();
      expect(wrapper.find('.gt-overflow-menu__panel').exists()).toBe(true);
      wrapper.unmount();
    });
  });

  describe('href items', () => {
    it('does not prevent navigation and still emits select', async () => {
      const item = { label: 'Docs', href: '#docs' };
      const wrapper = await open({ items: [item] });
      const event = new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
      });
      wrapper.find('a').element.dispatchEvent(event);
      expect(event.defaultPrevented).toBe(false);
      expect(wrapper.emitted('select')![0][0]).toEqual(item);
      wrapper.unmount();
    });

    it('prevents default for button items', async () => {
      const wrapper = await open();
      const event = new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
      });
      wrapper.find('.gt-overflow-menu__link').element.dispatchEvent(event);
      expect(event.defaultPrevented).toBe(true);
      wrapper.unmount();
    });

    it('sets target and a safe rel for _blank', async () => {
      const wrapper = await open({
        items: [
          { label: 'Ext', href: 'https://example.com', target: '_blank' },
          {
            label: 'Own',
            href: 'https://example.com',
            target: '_blank',
            rel: 'me',
          },
          { label: 'Mail', href: 'mailto:hi@example.com' },
        ],
      });
      const [ext, own, mail] = wrapper.findAll('a');
      expect(ext!.attributes('target')).toBe('_blank');
      expect(ext!.attributes('rel')).toBe('noopener noreferrer');
      expect(own!.attributes('rel')).toBe('me');
      expect(mail!.attributes('href')).toBe('mailto:hi@example.com');
      expect(mail!.attributes('rel')).toBeUndefined();
      expect(mail!.attributes('target')).toBeUndefined();
      wrapper.unmount();
    });

    it('does not navigate from a disabled link', async () => {
      const wrapper = await open({
        items: [
          { label: 'Off', href: '/off', disabled: true },
          { label: 'On' },
        ],
      });
      const link = wrapper.find('a');
      expect(link.attributes('href')).toBeUndefined();
      const event = new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
      });
      link.element.dispatchEvent(event);
      expect(event.defaultPrevented).toBe(true);
      expect(wrapper.emitted('select')).toBeFalsy();
      wrapper.unmount();
    });

    it('activates a link item with Space', async () => {
      const item = { label: 'Docs', href: '#docs' };
      const wrapper = await open({ items: [item] });
      expect(document.activeElement?.tagName).toBe('A');
      await key(wrapper, ' ');
      expect(wrapper.emitted('select')![0][0]).toEqual(item);
      wrapper.unmount();
    });
  });

  describe('Escape inside other layers', () => {
    it('stops Escape when it closes the menu', async () => {
      let outer = 0;
      const host = document.createElement('div');
      host.addEventListener('keydown', () => outer++);
      document.body.appendChild(host);
      const wrapper = mount(OverflowMenu, { props: { items }, attachTo: host });
      await wrapper.find('.gt-overflow-menu__trigger').trigger('click');
      await key(wrapper, 'Escape');
      expect(wrapper.find('.gt-overflow-menu__panel').exists()).toBe(false);
      expect(outer).toBe(0);
      // Closed: Escape belongs to the layer underneath again.
      await key(wrapper, 'Escape');
      expect(outer).toBe(1);
      wrapper.unmount();
      host.remove();
    });
  });
});

describe('OverflowMenu open state', () => {
  const isOpen = (w: VueWrapper) => w.find('.gt-overflow-menu__panel').exists();
  const trigger = (w: VueWrapper) => w.find('.gt-overflow-menu__trigger');

  function mountAttached(props: Record<string, unknown> = {}) {
    return mount(OverflowMenu, {
      props: { items, ...props },
      attachTo: document.body,
    });
  }

  it('keeps its own state and reports it when open is not given', async () => {
    const wrapper = mountAttached();
    await trigger(wrapper).trigger('click');
    expect(isOpen(wrapper)).toBe(true);
    await trigger(wrapper).trigger('click');
    expect(isOpen(wrapper)).toBe(false);
    expect(wrapper.emitted('update:open')).toEqual([[true], [false]]);
    wrapper.unmount();
  });

  it('only asks when open is controlled', async () => {
    const wrapper = mountAttached({ open: false });
    await trigger(wrapper).trigger('click');
    expect(wrapper.emitted('update:open')).toEqual([[true]]);
    expect(isOpen(wrapper)).toBe(false);
    await wrapper.setProps({ open: true });
    await flushPromises();
    expect(isOpen(wrapper)).toBe(true);
    expect(document.activeElement?.textContent).toBe('Edit');
    await wrapper.find('.gt-overflow-menu__link').trigger('click');
    expect(wrapper.emitted('update:open')).toEqual([[true], [false]]);
    expect(isOpen(wrapper)).toBe(true);
    wrapper.unmount();
  });

  it('opens on mount and closes on an outside click', async () => {
    const wrapper = mountAttached({ open: true });
    await flushPromises();
    expect(document.activeElement?.textContent).toBe('Edit');
    document.body.click();
    expect(wrapper.emitted('update:open')).toEqual([[false]]);
    wrapper.unmount();
  });

  it('hands focus back when the parent closes it from under the focus', async () => {
    const wrapper = mountAttached({ open: true });
    await flushPromises();
    await wrapper.setProps({ open: false });
    expect(document.activeElement).toBe(trigger(wrapper).element);
    wrapper.unmount();
  });

  it('is not closed by the click that opened it from another button', async () => {
    const button = document.body.appendChild(document.createElement('button'));
    const wrapper = mountAttached({
      open: false,
      'onUpdate:open': (open: boolean) => wrapper.setProps({ open }),
    });
    button.addEventListener('click', () => wrapper.setProps({ open: true }));
    // Real listeners run microtasks (Vue's flush) between them; so does this.
    button.click();
    await flushPromises();
    expect(isOpen(wrapper)).toBe(true);
    wrapper.unmount();
    button.remove();
  });

  it('does not take focus back from a field the outside click moved to', async () => {
    const field = document.body.appendChild(document.createElement('input'));
    const wrapper = mountAttached();
    await trigger(wrapper).trigger('click');
    await flushPromises();
    field.focus();
    field.click();
    await flushPromises();
    expect(isOpen(wrapper)).toBe(false);
    expect(document.activeElement).toBe(field);
    wrapper.unmount();
    field.remove();
  });

  it.each([
    ['ArrowDown', 'Edit'],
    ['ArrowUp', 'Delete'],
  ])('opens from the trigger with %s, on %s', async (key, label) => {
    const wrapper = mountAttached();
    await trigger(wrapper).trigger('keydown', { key });
    await flushPromises();
    expect(document.activeElement?.textContent).toBe(label);
    wrapper.unmount();
  });
});

describe('OverflowMenu checkable items', () => {
  it('uses menuitemcheckbox and a check column for the whole menu', async () => {
    const wrapper = mount(OverflowMenu, {
      props: {
        items: [
          { label: 'Ruler', checked: true },
          { label: 'Grid', checked: false },
          { label: 'Reset' },
        ],
      },
    });
    await wrapper.find('.gt-overflow-menu__trigger').trigger('click');
    const links = wrapper.findAll('.gt-overflow-menu__link');
    expect(links.map(l => l.attributes('role'))).toEqual([
      'menuitemcheckbox',
      'menuitemcheckbox',
      'menuitem',
    ]);
    expect(links.map(l => l.attributes('aria-checked'))).toEqual([
      'true',
      'false',
      undefined,
    ]);
    const marks = wrapper.findAll('.gt-overflow-menu__checkmark');
    expect(marks.map(m => m.text())).toEqual(['\u2713', '', '']);
    expect(marks[0]!.attributes('aria-hidden')).toBe('true');
  });

  it('has no check column without checkable items', async () => {
    const wrapper = mountMenu();
    await wrapper.find('.gt-overflow-menu__trigger').trigger('click');
    expect(wrapper.find('.gt-overflow-menu__checkmark').exists()).toBe(false);
  });

  it('closes when it is disabled, and stays closed after', async () => {
    const wrapper = mountMenu();
    const trigger = wrapper.find('button');
    await trigger.trigger('click');
    await wrapper.setProps({ disabled: true });
    expect(wrapper.find('[role="menu"]').exists()).toBe(false);
    expect(trigger.attributes('disabled')).toBeDefined();
    expect(wrapper.emitted('update:open')).toEqual([[true], [false]]);

    await wrapper.setProps({ disabled: false });
    expect(wrapper.find('[role="menu"]').exists()).toBe(false);
  });

  it('gives the trigger another look', () => {
    const wrapper = mountMenu({ triggerClass: 'gt-btn gt-btn--sm' });
    expect(wrapper.find('button').classes()).toEqual(['gt-btn', 'gt-btn--sm']);
  });
});
