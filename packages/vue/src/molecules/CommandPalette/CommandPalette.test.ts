import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { defineComponent, h, nextTick, ref } from 'vue';
import { iconRegistry } from '@grundtone/icons';
import { GT_ICON_REGISTRY_KEY } from '../../atoms/Icon/types';
import CommandPalette from './CommandPalette.vue';
import { useCommandPaletteShortcut } from './useCommandPaletteShortcut';
import type { CommandPaletteGroup } from './types';

const groups: CommandPaletteGroup[] = [
  {
    label: 'Pages',
    items: [
      { id: 'home', title: 'Home', detail: 'Start page' },
      { id: 'bookings', title: 'Bookings', detail: 'Calendar and requests' },
      { id: 'archive', title: 'Archive', disabled: true },
    ],
  },
  {
    label: 'Actions',
    items: [
      { id: 'new', title: 'New booking' },
      { id: 'logout', title: 'Sign out' },
    ],
  },
];

const mounted: VueWrapper[] = [];
afterEach(() => {
  mounted.splice(0).forEach(w => w.unmount());
  document.body.innerHTML = '';
});

async function render(props: Record<string, unknown> = {}, slots = {}) {
  const w = mount(CommandPalette, {
    props: { open: true, groups, ...props },
    slots,
    attachTo: document.body,
    global: {
      provide: { [GT_ICON_REGISTRY_KEY as symbol]: iconRegistry },
    },
  });
  mounted.push(w);
  await flushPromises();
  await new Promise(r => requestAnimationFrame(() => r(null)));
  return w;
}

const input = () =>
  document.querySelector<HTMLInputElement>('[role="combobox"]')!;
const options = () => [
  ...document.querySelectorAll<HTMLElement>('[role="option"]'),
];
const titles = () =>
  options().map(
    o => o.querySelector('.gt-command-palette__title')!.textContent,
  );
const active = () => {
  const id = input().getAttribute('aria-activedescendant');
  return id ? document.getElementById(id) : null;
};
const activeTitle = () =>
  active()?.querySelector('.gt-command-palette__title')?.textContent;

async function press(key: string, init: KeyboardEventInit = {}) {
  input().dispatchEvent(
    new KeyboardEvent('keydown', { key, bubbles: true, ...init }),
  );
  await nextTick();
}

async function type(text: string) {
  input().value = text;
  input().dispatchEvent(new Event('input', { bubbles: true }));
  await nextTick();
}

describe('GTCommandPalette', () => {
  it('renders a combobox inside a modal dialog and focuses it', async () => {
    await render();
    const dialog = document.querySelector('[role="dialog"]')!;
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(dialog.querySelector('h2')!.textContent).toBe('Kommandoer');
    expect(document.activeElement).toBe(input());
  });

  it('wires the combobox to the listbox (APG)', async () => {
    await render();
    const listbox = document.querySelector('[role="listbox"]')!;
    expect(input().getAttribute('aria-controls')).toBe(listbox.id);
    expect(input().getAttribute('aria-autocomplete')).toBe('list');
    expect(input().getAttribute('aria-expanded')).toBe('true');
    expect(input().getAttribute('aria-label')).toBe('Søg efter en kommando');
    expect(listbox.getAttribute('aria-label')).toBe('Kommandoer');
  });

  it('renders groups as labelled listbox groups with presentation headings', async () => {
    await render();
    const groupEls = [...document.querySelectorAll('[role="group"]')];
    expect(groupEls).toHaveLength(2);
    const heading = document.getElementById(
      groupEls[0]!.getAttribute('aria-labelledby')!,
    )!;
    expect(heading.textContent!.trim()).toBe('Pages');
    expect(heading.getAttribute('role')).toBe('presentation');
    expect(groupEls[0]!.querySelectorAll('[role="option"]')).toHaveLength(3);
  });

  it('starts on the first option and marks it selected', async () => {
    await render();
    expect(activeTitle()).toBe('Home');
    expect(active()!.getAttribute('aria-selected')).toBe('true');
    expect(
      options().filter(o => o.getAttribute('aria-selected') === 'true'),
    ).toHaveLength(1);
  });

  it('moves with the arrow keys, skips disabled options and wraps', async () => {
    await render();
    await press('ArrowDown');
    expect(activeTitle()).toBe('Bookings');
    await press('ArrowDown');
    expect(activeTitle()).toBe('New booking');
    await press('ArrowDown');
    expect(activeTitle()).toBe('Sign out');
    await press('ArrowDown');
    expect(activeTitle()).toBe('Home');
    await press('ArrowUp');
    expect(activeTitle()).toBe('Sign out');
  });

  it('goes to the first and last option with Home and End', async () => {
    await render();
    await press('End');
    expect(activeTitle()).toBe('Sign out');
    await press('Home');
    expect(activeTitle()).toBe('Home');
  });

  it('marks a disabled option with aria-disabled', async () => {
    await render();
    const archive = options().find(o => o.textContent!.includes('Archive'))!;
    expect(archive.getAttribute('aria-disabled')).toBe('true');
  });

  it('moves the active option on hover, not onto disabled ones', async () => {
    await render();
    options()[3]!.dispatchEvent(new MouseEvent('mousemove', { bubbles: true }));
    await nextTick();
    expect(activeTitle()).toBe('New booking');
    options()[2]!.dispatchEvent(new MouseEvent('mousemove', { bubbles: true }));
    await nextTick();
    expect(activeTitle()).toBe('New booking');
  });

  it('runs the active option with Enter, emits select and closes', async () => {
    const w = await render();
    await press('ArrowDown');
    await press('Enter');
    expect(w.emitted('select')![0]![0]).toMatchObject({ id: 'bookings' });
    expect(w.emitted('update:open')![0]).toEqual([false]);
  });

  it('runs an option on click', async () => {
    const w = await render();
    options()[4]!.click();
    expect(w.emitted('select')![0]![0]).toMatchObject({ id: 'logout' });
  });

  it('does not run a disabled option', async () => {
    const w = await render();
    options()[2]!.click();
    expect(w.emitted('select')).toBeFalsy();
  });

  it('stays open after select with closeOnSelect=false', async () => {
    const w = await render({ closeOnSelect: false });
    await press('Enter');
    expect(w.emitted('select')).toHaveLength(1);
    expect(w.emitted('update:open')).toBeFalsy();
  });

  it('closes on Escape', async () => {
    const w = await render();
    await press('Escape');
    expect(w.emitted('update:open')![0]).toEqual([false]);
  });

  describe('filtering', () => {
    it('filters case-insensitively on title and detail', async () => {
      const w = await render();
      await type('BOOK');
      expect(titles()).toEqual(['Bookings', 'New booking']);
      expect(w.emitted('update:query')!.at(-1)).toEqual(['BOOK']);
      await type('calendar');
      expect(titles()).toEqual(['Bookings']);
    });

    it('hides groups without matches and restarts on the first match', async () => {
      await render();
      await press('End');
      await type('sign');
      expect(document.querySelectorAll('[role="group"]')).toHaveLength(1);
      expect(activeTitle()).toBe('Sign out');
    });

    it('leaves filtering to the caller with filter=false', async () => {
      await render({ filter: false });
      await type('zzz');
      expect(titles()).toHaveLength(5);
    });

    it('follows a bound query', async () => {
      const w = await render({ query: 'home' });
      expect(titles()).toEqual(['Home']);
      await w.setProps({ query: 'out' });
      expect(titles()).toEqual(['Sign out']);
    });
  });

  describe('states', () => {
    it('announces no results in a status region', async () => {
      await render();
      await type('nothing matches this');
      const status = document.querySelector('[role="status"]')!;
      expect(status.textContent!.trim()).toBe('Ingen resultater');
      expect(input().getAttribute('aria-expanded')).toBe('false');
      expect(input().hasAttribute('aria-activedescendant')).toBe(false);
    });

    it('announces loading and error, with overridable texts', async () => {
      const w = await render({ loading: true });
      const status = () =>
        document.querySelector('[role="status"]')!.textContent!.trim();
      expect(status()).toBe('Henter …');
      await w.setProps({ loading: false, error: true });
      expect(status()).toBe('Noget gik galt. Prøv igen.');
      await w.setProps({ errorText: 'Failed' });
      expect(status()).toBe('Failed');
    });

    it('keeps the status region in the tree when empty', async () => {
      await render();
      const status = document.querySelector('[role="status"]')!;
      expect(status.textContent!.trim()).toBe('');
    });
  });

  describe('footer and slots', () => {
    it('shows Danish key hints with keycaps by default', async () => {
      await render();
      const footer = document.querySelector('.gt-command-palette__footer')!;
      expect(footer.querySelectorAll('.gt-kbd')).toHaveLength(3);
      expect(footer.textContent).toContain('for at flytte');
      expect(footer.textContent).toContain('for at vælge');
      expect(footer.textContent).toContain('for at lukke');
    });

    it('lets the hint texts and the footer be replaced', async () => {
      await render({ moveHint: 'to move' });
      expect(
        document.querySelector('.gt-command-palette__footer')!.textContent,
      ).toContain('to move');
      document.body.innerHTML = '';
      await render({}, { footer: '<span class="own">Own footer</span>' });
      expect(document.querySelector('.own')).not.toBeNull();
      expect(
        document.querySelectorAll('.gt-command-palette__footer .gt-kbd'),
      ).toHaveLength(0);
    });

    it('names the footer keys in Danish by default', async () => {
      await render();
      const names = document
        .querySelector('.gt-command-palette__footer')!
        .textContent!.replace(/\s+/g, ' ');
      expect(names).toContain('Pil op');
      expect(names).toContain('Pil ned');
    });

    it('passes keyNames to the footer keys', async () => {
      await render({ keyNames: { up: 'Arrow up', down: 'Arrow down' } });
      const names = document
        .querySelector('.gt-command-palette__footer')!
        .textContent!.replace(/\s+/g, ' ');
      expect(names).toContain('Arrow up Arrow down');
      expect(names).not.toContain('Pil op');
    });

    it('renders #item-trailing per option with the item', async () => {
      await render(
        {},
        {
          'item-trailing': ({ item }: { item: { id: string } }) =>
            h('span', { class: 'status' }, item.id),
        },
      );
      const trailing = options().map(
        o => o.querySelector('.status')?.textContent,
      );
      expect(trailing).toEqual([
        'home',
        'bookings',
        'archive',
        'new',
        'logout',
      ]);
    });

    it('overrides the visible strings', async () => {
      await render({
        title: 'Commands',
        inputLabel: 'Search commands',
        placeholder: 'Type…',
      });
      expect(document.querySelector('h2')!.textContent).toBe('Commands');
      expect(input().getAttribute('aria-label')).toBe('Search commands');
      expect(input().getAttribute('placeholder')).toBe('Type…');
    });
  });

  it('clears the query when it closes', async () => {
    const w = await render();
    await type('home');
    await w.setProps({ open: false });
    expect(w.emitted('update:query')!.at(-1)).toEqual(['']);
  });

  describe('search icon', () => {
    it('shows no icon by default', async () => {
      await render();
      expect(
        document.querySelector('.gt-command-palette__search-icon'),
      ).toBeNull();
      expect(
        document.querySelector('.gt-command-palette__field--icon'),
      ).toBeNull();
    });

    it('shows a leading search icon with searchIcon', async () => {
      await render({ searchIcon: true });
      expect(
        document.querySelector(
          '.gt-command-palette__field--icon .gt-command-palette__search-icon',
        ),
      ).not.toBeNull();
    });
  });

  describe('emitted types', () => {
    const dts = resolve(__dirname, '../../../dist/molecules/CommandPalette');
    const file = resolve(dts, 'CommandPalette.vue.d.ts');

    // Needs a built package (pnpm build:packages); skipped without one.
    it.skipIf(!existsSync(file))(
      'lists the footer and item-trailing slots in the .d.ts',
      () => {
        const text = readFileSync(file, 'utf8');
        expect(text).toMatch(/footer\?: \(\) => unknown/);
        expect(text).toMatch(/'item-trailing'\?: /);
      },
    );
  });
});

describe('useCommandPaletteShortcut', () => {
  function host(keys?: string) {
    const open = ref(false);
    const Host = defineComponent({
      setup() {
        if (keys) useCommandPaletteShortcut(open, keys);
        else useCommandPaletteShortcut(open);
        return () => h('div');
      },
    });
    const w = mount(Host, { attachTo: document.body });
    mounted.push(w);
    return open;
  }

  const fire = (init: KeyboardEventInit) => {
    const e = new KeyboardEvent('keydown', {
      bubbles: true,
      cancelable: true,
      ...init,
    });
    document.dispatchEvent(e);
    return e;
  };

  it('toggles on Ctrl+K off Apple platforms and prevents the default', () => {
    const open = host();
    const e = fire({ key: 'k', ctrlKey: true });
    expect(e.defaultPrevented).toBe(true);
    expect(open.value).toBe(true);
    fire({ key: 'k', ctrlKey: true });
    expect(open.value).toBe(false);
  });

  it('ignores other keys and auto-repeat', () => {
    const open = host();
    fire({ key: 'k' });
    fire({ key: 'j', ctrlKey: true });
    fire({ key: 'k', ctrlKey: true, repeat: true });
    expect(open.value).toBe(false);
  });

  it('takes another combination', () => {
    const open = host('mod+shift+p');
    fire({ key: 'P', ctrlKey: true, shiftKey: true });
    expect(open.value).toBe(true);
  });

  it('skips a bare-key shortcut while typing in a field', () => {
    const open = host('/');
    const input = document.createElement('input');
    document.body.append(input);
    input.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: '/',
        bubbles: true,
        cancelable: true,
      }),
    );
    expect(open.value).toBe(false);
    fire({ key: '/' });
    expect(open.value).toBe(true);
  });

  it('still fires a mod chord from a text field', () => {
    const open = host();
    const textarea = document.createElement('textarea');
    document.body.append(textarea);
    textarea.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'k',
        ctrlKey: true,
        bubbles: true,
        cancelable: true,
      }),
    );
    expect(open.value).toBe(true);
  });

  it('stops listening on unmount', () => {
    const open = host();
    mounted.splice(0).forEach(w => w.unmount());
    fire({ key: 'k', ctrlKey: true });
    expect(open.value).toBe(false);
  });
});
