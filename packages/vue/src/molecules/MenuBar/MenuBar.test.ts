import { afterEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { renderToString } from '@vue/server-renderer';
import { createSSRApp, h } from 'vue';
import MenuBar from './MenuBar.vue';
import type { MenuBarMenu } from './types';
import { bands } from '../../../../../fixtures/rockfaker';

const onNew = vi.fn();
const menus: MenuBarMenu[] = [
  {
    label: 'File',
    value: 'file',
    items: [
      { separator: true },
      {
        label: 'New',
        shortcut: '⌘N',
        shortcutLabel: 'Command N',
        onSelect: onNew,
      },
      { label: 'Save', disabled: true },
      { separator: true },
      { separator: true },
      { label: bands[0]!.name, value: 'band' },
    ],
  },
  {
    label: 'View',
    items: [
      { label: 'Ruler', checked: true },
      { label: 'Grid', checked: false },
      { separator: true },
      { label: 'Reset' },
    ],
  },
  { label: 'Help', items: [{ label: 'Guide', href: '#guide' }] },
];

let wrapper: VueWrapper;
afterEach(() => {
  wrapper?.unmount();
  onNew.mockClear();
});

function mountBar(options = {}) {
  wrapper = mount(MenuBar, {
    props: { menus },
    attachTo: document.body,
    ...options,
  });
  return wrapper;
}

const triggers = () => wrapper.findAll('[aria-haspopup]');
const openMenus = () => wrapper.findAll('[role="menu"]');
const expanded = () => triggers().map(t => t.attributes('aria-expanded'));
/** Label of the focused element, without check mark and shortcut. */
const focused = () =>
  [...(document.activeElement?.childNodes ?? [])]
    .filter(n => n.nodeType === Node.TEXT_NODE)
    .map(n => n.textContent!.trim())
    .join('');

async function press(key: string, init: KeyboardEventInit = {}) {
  // Vue drops a bubbling event that starts in the millisecond its listener was
  // attached, so a key pressed straight after mount could be lost.
  const mounted = Date.now();
  while (Date.now() === mounted) await flushPromises();
  const event = new KeyboardEvent('keydown', {
    key,
    bubbles: true,
    cancelable: true,
    ...init,
  });
  document.activeElement!.dispatchEvent(event);
  await flushPromises();
  return event;
}

async function openMenu(i: number) {
  await triggers()[i]!.trigger('click');
  await flushPromises();
}

const focusTrigger = (i: number) =>
  (triggers()[i]!.element as HTMLElement).focus();

describe('MenuBar roles', () => {
  it('is a labelled menubar of menuitems that own a menu', async () => {
    mountBar();
    const bar = wrapper.find('[role="menubar"]');
    expect(bar.attributes('aria-label')).toBe('Menulinje');
    expect(triggers().map(t => t.attributes('role'))).toEqual([
      'menuitem',
      'menuitem',
      'menuitem',
    ]);
    // Nothing with a role of its own between the bar and its items.
    expect(
      [...bar.element.children].every(el => el.getAttribute('role') === 'none'),
    ).toBe(true);
    await openMenu(0);
    expect(openMenus()[0]!.attributes('aria-labelledby')).toBe(
      triggers()[0]!.attributes('id'),
    );
  });

  it('is one tab stop that follows focus', async () => {
    mountBar();
    const stops = () => triggers().map(t => t.attributes('tabindex'));
    expect(stops()).toEqual(['0', '-1', '-1']);
    focusTrigger(0);
    await press('ArrowRight');
    expect(stops()).toEqual(['-1', '0', '-1']);
  });

  it('keeps start and end outside the menubar', () => {
    mountBar({ slots: { start: 'logo', end: 'lamp' } });
    expect(wrapper.find('.gt-menu-bar__start').text()).toBe('logo');
    expect(wrapper.find('.gt-menu-bar__end').text()).toBe('lamp');
    expect(wrapper.find('[role="menubar"]').text()).toBe('FileViewHelp');
  });

  it('passes the menu and its state to the label slot', async () => {
    mountBar({
      slots: {
        label: ({ menu, open }: { menu: MenuBarMenu; open: boolean }) =>
          h('i', `${menu.label}${open ? '!' : ''}`),
      },
    });
    await openMenu(1);
    expect(triggers().map(t => t.text())).toEqual(['File', 'View!', 'Help']);
  });

  it('renders on the server with every menu closed', async () => {
    const html = await renderToString(
      createSSRApp({ render: () => h(MenuBar, { menus }) }),
    );
    expect(html).toContain('role="menubar"');
    expect(html).not.toContain('__panel');
  });
});

describe('MenuBar items', () => {
  it('turns separators into groups, ignoring empty ones', async () => {
    mountBar();
    await openMenu(0);
    expect(wrapper.findAll('[role="group"]')).toHaveLength(2);
    expect(wrapper.findAll('[role="separator"]')).toHaveLength(1);
  });

  it('shows the shortcut and reads its label as the description', async () => {
    mountBar();
    await openMenu(0);
    const item = wrapper.find('[role="group"] [role="menuitem"]');
    expect(item.find('.gt-overflow-menu__hint').text()).toBe('⌘N');
    const description = document.getElementById(
      item.attributes('aria-describedby')!,
    );
    expect(description?.textContent).toBe('Command N');
  });

  it('marks checked items', async () => {
    mountBar();
    await openMenu(1);
    const items = wrapper.findAll('[role="menuitemcheckbox"]');
    expect(items.map(i => i.attributes('aria-checked'))).toEqual([
      'true',
      'false',
    ]);
  });

  it('calls onSelect, emits the original item and menu, and closes', async () => {
    mountBar();
    await openMenu(0);
    (document.activeElement as HTMLElement).click();
    await flushPromises();
    expect(onNew).toHaveBeenCalledOnce();
    const [item, menu] = wrapper.emitted('select')![0]!;
    expect(item).toEqual(menus[0]!.items[1]);
    expect(menu).toEqual(menus[0]);
    expect(openMenus()).toHaveLength(0);
    expect(document.activeElement).toBe(triggers()[0]!.element);
  });

  it('does not select a disabled item', async () => {
    mountBar();
    await openMenu(0);
    await wrapper.find('[aria-disabled="true"]').trigger('click');
    expect(wrapper.emitted('select')).toBeUndefined();
    expect(openMenus()).toHaveLength(1);
  });
});

describe('MenuBar keyboard, closed', () => {
  it('moves over the top-level items and wraps, without opening', async () => {
    mountBar();
    focusTrigger(0);
    await press('ArrowRight');
    expect(focused()).toBe('View');
    await press('End');
    expect(focused()).toBe('Help');
    await press('ArrowRight');
    expect(focused()).toBe('File');
    await press('ArrowLeft');
    expect(focused()).toBe('Help');
    await press('Home');
    expect(focused()).toBe('File');
    expect(openMenus()).toHaveLength(0);
  });

  it('opens on the first item with Down and on the last with Up', async () => {
    mountBar();
    focusTrigger(1);
    await press('ArrowDown');
    expect(expanded()).toEqual(['false', 'true', 'false']);
    expect(focused()).toBe('Ruler');
    await press('Escape');
    await press('ArrowUp');
    expect(focused()).toBe('Reset');
  });

  it('jumps to a top-level item by letter', async () => {
    mountBar();
    focusTrigger(0);
    await press('h');
    expect(focused()).toBe('Help');
    const miss = await press('x');
    expect(focused()).toBe('Help');
    expect(miss.defaultPrevented).toBe(false);
  });

  it('leaves key combinations and Tab to the page', async () => {
    mountBar();
    focusTrigger(0);
    const combo = await press('h', { metaKey: true });
    const tab = await press('Tab');
    expect(combo.defaultPrevented || tab.defaultPrevented).toBe(false);
    expect(focused()).toBe('File');
  });
});

describe('MenuBar keyboard, open', () => {
  it('moves inside the menu, skipping disabled items and separators', async () => {
    mountBar();
    await openMenu(0);
    expect(focused()).toBe('New');
    await press('ArrowDown');
    expect(focused()).toBe(bands[0]!.name);
    await press('ArrowDown');
    expect(focused()).toBe('New');
    await press('End');
    expect(focused()).toBe(bands[0]!.name);
    await press('Home');
    expect(focused()).toBe('New');
  });

  it('opens the next or previous menu with Right and Left, one at a time', async () => {
    mountBar();
    await openMenu(0);
    await press('ArrowRight');
    expect(expanded()).toEqual(['false', 'true', 'false']);
    expect(openMenus()).toHaveLength(1);
    expect(focused()).toBe('Ruler');
    await press('ArrowLeft');
    await press('ArrowLeft');
    expect(expanded()).toEqual(['false', 'false', 'true']);
    expect(focused()).toBe('Guide');
  });

  it('closes with Escape, back on the top-level item it now belongs to', async () => {
    mountBar();
    await openMenu(0);
    await press('ArrowRight');
    await press('Escape');
    expect(openMenus()).toHaveLength(0);
    expect(focused()).toBe('View');
  });

  it('closes with Tab and leaves from the top-level item', async () => {
    mountBar();
    await openMenu(1);
    const event = await press('Tab');
    expect(event.defaultPrevented).toBe(false);
    expect(openMenus()).toHaveLength(0);
    expect(focused()).toBe('View');
  });

  it('jumps to an item by letter', async () => {
    mountBar();
    await openMenu(1);
    await press('r');
    expect(focused()).toBe('Reset');
    await press('G');
    expect(focused()).toBe('Grid');
  });
});

describe('MenuBar pointer', () => {
  const enter = async (i: number, pointerType = 'mouse') => {
    const event = new Event('pointerenter');
    Object.assign(event, { pointerType });
    wrapper.findAll('.gt-menu-bar__menu')[i]!.element.dispatchEvent(event);
    await flushPromises();
  };

  it('does not open on hover while the bar is closed', async () => {
    mountBar();
    await enter(1);
    expect(openMenus()).toHaveLength(0);
  });

  it('switches menus on hover once one is open', async () => {
    mountBar();
    await openMenu(0);
    await enter(2);
    expect(expanded()).toEqual(['false', 'false', 'true']);
    expect(openMenus()).toHaveLength(1);
  });

  it('keeps a menu opened by pointing open on the first click', async () => {
    mountBar();
    await openMenu(0);
    await enter(1);
    await openMenu(1);
    expect(expanded()).toEqual(['false', 'true', 'false']);
    await openMenu(1);
    expect(openMenus()).toHaveLength(0);
  });

  it('leaves switching to the tap on touch', async () => {
    mountBar();
    await openMenu(0);
    await enter(1, 'touch');
    expect(expanded()).toEqual(['true', 'false', 'false']);
    await openMenu(1);
    expect(expanded()).toEqual(['false', 'true', 'false']);
  });

  it('closes on a second click and on a click outside', async () => {
    mountBar();
    await openMenu(0);
    await openMenu(0);
    expect(openMenus()).toHaveLength(0);
    await openMenu(0);
    document.body.click();
    await flushPromises();
    expect(openMenus()).toHaveLength(0);
  });
});

describe('MenuBar with changing menus', () => {
  it('closes and resets the tab stop when the open menu goes away', async () => {
    mountBar();
    await openMenu(2);
    await wrapper.setProps({ menus: menus.slice(0, 2) });
    expect(openMenus()).toHaveLength(0);
    expect(triggers()[0]!.attributes('tabindex')).toBe('0');
  });

  it('keeps the menu open when an item changes', async () => {
    mountBar();
    await openMenu(1);
    const changed = structuredClone(
      menus.map(m => ({
        ...m,
        items: m.items.map(i => ({ ...i, onSelect: undefined })),
      })),
    ) as unknown as MenuBarMenu[];
    Object.assign(changed[1]!.items[1]!, { checked: true });
    await wrapper.setProps({ menus: changed });
    expect(openMenus()).toHaveLength(1);
    expect(
      wrapper
        .findAll('[role="menuitemcheckbox"]')
        .map(i => i.attributes('aria-checked')),
    ).toEqual(['true', 'true']);
  });
});
