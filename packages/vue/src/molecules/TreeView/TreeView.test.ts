import { afterEach, describe, expect, it } from 'vitest';
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { renderToString } from '@vue/server-renderer';
import { createSSRApp, h } from 'vue';
import TreeView from './TreeView.vue';
import { GT_ICON_REGISTRY_KEY } from '../../atoms/Icon/types';
import { indexTree, visibleIds } from './tree';
import type { TreeId, TreeNode } from './types';
import { bands, venues } from '../../../../../fixtures/rockfaker';

// Folders named after bands, files after venues.
const [b0, b1, b2] = bands.map(b => b.name);
const [v0, v1, v2] = venues.map(v => v.name);

const items: TreeNode[] = [
  {
    id: 'b0',
    label: b0!,
    icon: 'folder',
    children: [
      { id: 'b0-setlist', label: 'setlist.md', modified: true },
      {
        id: 'b0-gigs',
        label: 'gigs',
        children: [{ id: 'b0-gig', label: `${v0}.md`, badge: 3 }],
      },
    ],
  },
  { id: 'b1', label: b1!, children: [{ id: 'b1-v1', label: `${v1}.md` }] },
  { id: 'b2', label: b2!, children: [] },
  { id: 'v2', label: `${v2}.md`, favourite: true },
];

const icon = { body: '<path d="M0 0h1v1z"/>', viewBox: '0 0 16 16' };
const registry = { folder: icon, pin: icon };

let wrapper: VueWrapper;
afterEach(() => wrapper?.unmount());

function mountTree(props: Record<string, unknown> = {}, slots = {}) {
  wrapper = mount(TreeView, {
    props: { items, ...props },
    slots,
    attachTo: document.body,
    global: { provide: { [GT_ICON_REGISTRY_KEY as symbol]: registry } },
  });
  return wrapper;
}

const treeitems = () => wrapper.findAll('[role="treeitem"]');
const item = (label: string) =>
  treeitems().find(t => t.find('.gt-tree-view__label').text() === label)!;
const focusedLabel = () =>
  document.activeElement?.querySelector('.gt-tree-view__label')?.textContent;

async function press(key: string, target = document.activeElement) {
  target!.dispatchEvent(
    new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
  );
  await flushPromises();
}

async function focusFirst() {
  (treeitems()[0]!.element as HTMLElement).focus();
  await flushPromises();
}

describe('tree helpers', () => {
  it('indexes every node with level, position and set size', () => {
    const index = indexTree(items);
    expect(index.size).toBe(8);
    expect(index.get('b0-gig')).toMatchObject({
      level: 3,
      posinset: 1,
      setsize: 1,
    });
    expect(index.get('b2')).toMatchObject({
      level: 1,
      posinset: 3,
      setsize: 4,
    });
  });

  it('lists only nodes under expanded parents', () => {
    expect(visibleIds(items, () => false)).toEqual(['b0', 'b1', 'b2', 'v2']);
    expect(visibleIds(items, id => id === 'b0')).toEqual([
      'b0',
      'b0-setlist',
      'b0-gigs',
      'b1',
      'b2',
      'v2',
    ]);
  });
});

describe('TreeView', () => {
  it('renders a named tree with tree, treeitem and group roles', () => {
    mountTree({ expanded: ['b0'] });
    const tree = wrapper.find('[role="tree"]');
    expect(tree.attributes('aria-label')).toBe('Files');
    expect(wrapper.findAll('[role="group"]')).toHaveLength(1);
    const first = item(b0!);
    expect(first.attributes()).toMatchObject({
      'aria-level': '1',
      'aria-setsize': '4',
      'aria-posinset': '1',
      'aria-expanded': 'true',
      'aria-selected': 'false',
    });
    const child = item('gigs');
    expect(child.attributes()).toMatchObject({
      'aria-level': '2',
      'aria-posinset': '2',
      'aria-setsize': '2',
      'aria-expanded': 'false',
    });
    // Leaves have no aria-expanded; a parent without children still has one.
    expect(item(`${v2}.md`).attributes('aria-expanded')).toBeUndefined();
    expect(item(b2!).attributes('aria-expanded')).toBe('false');
  });

  it('renders only expanded branches', () => {
    mountTree();
    expect(treeitems()).toHaveLength(4);
    expect(wrapper.find('[role="group"]').exists()).toBe(false);
  });

  it('keeps the name on the row: no labelledby, children in their group', () => {
    mountTree({ expanded: ['b0'] });
    const first = item(b0!);
    expect(first.attributes('aria-labelledby')).toBeUndefined();
    // Name from content: the row's text; the group's items are not in it.
    expect(first.find('.gt-tree-view__row').text()).toBe(b0);
    expect(first.find('[role="group"]').text()).toContain('setlist.md');
  });

  it('reads markers and badges as part of the name', () => {
    mountTree({
      expanded: ['b0', 'b0-gigs'],
      favouriteIcon: 'pin',
      modifiedLabel: 'unsaved',
      favouriteLabel: 'starred',
    });
    const name = (label: string) =>
      item(label).find('.gt-tree-view__row').text().replace(/\s+/g, ' ').trim();
    expect(name('setlist.md')).toBe('setlist.md, unsaved');
    expect(name(`${v2}.md`)).toBe(`${v2}.md, starred`);
    expect(name(`${v0}.md`)).toBe(`${v0}.md, 3`);
    expect(item('setlist.md').find('.gt-tree-view__modified').exists()).toBe(
      true,
    );
    expect(item(`${v2}.md`).find('.gt-tree-view__favourite').exists()).toBe(
      true,
    );
  });

  it('renders the marker slot inside the name', () => {
    mountTree(
      {},
      { marker: ({ node }: { node: TreeNode }) => h('em', `#${node.id}`) },
    );
    expect(item(b1!).find('.gt-tree-view__text em').text()).toBe('#b1');
  });

  it('has one tab stop, on the selected node or else the first', async () => {
    mountTree();
    const tabbable = () =>
      treeitems()
        .filter(t => t.attributes('tabindex') === '0')
        .map(t => t.find('.gt-tree-view__label').text());
    expect(tabbable()).toEqual([b0]);
    await wrapper.setProps({ selected: 'b2' });
    expect(tabbable()).toEqual([b2]);
  });

  it('moves with Up, Down, Home and End', async () => {
    mountTree();
    await focusFirst();
    await press('ArrowDown');
    expect(focusedLabel()).toBe(b1);
    await press('End');
    expect(focusedLabel()).toBe(`${v2}.md`);
    await press('ArrowDown');
    expect(focusedLabel()).toBe(`${v2}.md`);
    await press('Home');
    expect(focusedLabel()).toBe(b0);
    await press('ArrowUp');
    expect(focusedLabel()).toBe(b0);
  });

  it('opens, enters, leaves and closes with Right and Left', async () => {
    mountTree();
    await focusFirst();
    await press('ArrowRight');
    expect(item(b0!).attributes('aria-expanded')).toBe('true');
    expect(focusedLabel()).toBe(b0);
    await press('ArrowRight');
    expect(focusedLabel()).toBe('setlist.md');
    await press('ArrowRight'); // a leaf: nothing
    expect(focusedLabel()).toBe('setlist.md');
    await press('ArrowLeft');
    expect(focusedLabel()).toBe(b0);
    await press('ArrowLeft');
    expect(item(b0!).attributes('aria-expanded')).toBe('false');
    await press('ArrowLeft'); // a closed root: nothing
    expect(focusedLabel()).toBe(b0);
  });

  it('Enter and Space select; on a parent they also toggle', async () => {
    mountTree();
    await focusFirst();
    await press('Enter');
    expect(wrapper.emitted('update:selected')).toEqual([['b0']]);
    expect(wrapper.emitted('select')![0]![0]).toMatchObject({ id: 'b0' });
    expect(wrapper.emitted('toggle')![0]).toEqual([items[0], true]);
    expect(item(b0!).attributes('aria-selected')).toBe('true');
    await press(' ');
    expect(wrapper.emitted('toggle')![1]).toEqual([items[0], false]);
  });

  it('leaves shortcuts with a modifier to the browser', async () => {
    mountTree();
    await focusFirst();
    const e = new KeyboardEvent('keydown', {
      key: 'ArrowRight',
      altKey: true,
      bubbles: true,
      cancelable: true,
    });
    document.activeElement!.dispatchEvent(e);
    expect(e.defaultPrevented).toBe(false);
    expect(wrapper.emitted('toggle')).toBeUndefined();
  });

  it('* opens every sibling parent', async () => {
    mountTree();
    await focusFirst();
    await press('*');
    expect(wrapper.emitted('update:expanded')!.at(-1)![0]).toEqual([
      'b0',
      'b1',
      'b2',
    ]);
    expect(wrapper.emitted('toggle')).toHaveLength(3);
    expect(focusedLabel()).toBe(b0);
  });

  it('jumps to the next visible label by its first letter', async () => {
    mountTree({ expanded: ['b0'] });
    await focusFirst();
    await press('g');
    expect(focusedLabel()).toBe('gigs');
    await press(v2![0]!.toLowerCase());
    expect(
      focusedLabel()?.toLowerCase().startsWith(v2![0]!.toLowerCase()),
    ).toBe(true);
  });

  it('emits the expanded ids as the kind it was given', async () => {
    mountTree({ expanded: new Set<TreeId>() });
    await focusFirst();
    await press('ArrowRight');
    const emitted = wrapper.emitted('update:expanded')![0]![0];
    expect(emitted).toBeInstanceOf(Set);
    expect([...(emitted as Set<TreeId>)]).toEqual(['b0']);
  });

  it('follows a controlled expanded prop', async () => {
    mountTree({ expanded: [] });
    await focusFirst();
    await press('ArrowRight');
    // Not applied until the parent passes it back.
    expect(item(b0!).attributes('aria-expanded')).toBe('false');
    await wrapper.setProps({ expanded: ['b0'] });
    expect(item(b0!).attributes('aria-expanded')).toBe('true');
  });

  it('a click selects a row and toggles a parent; the chevron only toggles', async () => {
    mountTree();
    await item(b1!).find('.gt-tree-view__row').trigger('click');
    expect(wrapper.emitted('update:selected')).toEqual([['b1']]);
    expect(item(b1!).attributes('aria-expanded')).toBe('true');
    await item(b1!).find('.gt-tree-view__toggle').trigger('click');
    expect(item(b1!).attributes('aria-expanded')).toBe('false');
    expect(wrapper.emitted('update:selected')).toHaveLength(1);
    await item(`${v2}.md`).find('.gt-tree-view__row').trigger('click');
    expect(wrapper.emitted('update:selected')!.at(-1)).toEqual(['v2']);
  });

  it('moves the tab stop to the parent when a branch closes', async () => {
    mountTree({ expanded: ['b0'] });
    (item('setlist.md').element as HTMLElement).focus();
    await flushPromises();
    await wrapper.setProps({ expanded: [] });
    expect(item(b0!).attributes('tabindex')).toBe('0');
  });

  describe('row actions', () => {
    const actions = {
      actions: ({ node }: { node: TreeNode }) =>
        h('button', { type: 'button', class: 'act' }, `Rename ${node.label}`),
    };
    const panel = () => wrapper.find('.gt-tree-view__actions');

    it('are hidden until a row is hovered or focused', async () => {
      mountTree({}, actions);
      expect(panel().exists()).toBe(false);
      await item(b1!).find('.gt-tree-view__row').trigger('pointerenter');
      expect(panel().text()).toBe(`Rename ${b1}`);
      await wrapper.find('.gt-tree-view').trigger('pointerleave');
      expect(panel().exists()).toBe(false);
    });

    it('follow the focused row and sit outside every treeitem', async () => {
      mountTree({}, actions);
      await focusFirst();
      expect(panel().attributes('role')).toBe('group');
      expect(panel().attributes('aria-label')).toBe(`Actions for ${b0}`);
      expect(panel().element.closest('[role="treeitem"]')).toBeNull();
      expect(panel().element.closest('[role="tree"]')).toBeNull();
      expect(item(b0!).find('.gt-tree-view__row--actions').exists()).toBe(true);
      await press('ArrowDown');
      expect(panel().text()).toBe(`Rename ${b1}`);
    });

    it('stay on their row while focus is inside them', async () => {
      mountTree({}, actions);
      await focusFirst();
      (panel().find('button').element as HTMLElement).focus();
      await flushPromises();
      await item(b2!).find('.gt-tree-view__row').trigger('pointerenter');
      expect(panel().text()).toBe(`Rename ${b0}`);
    });

    it('take their name from actionsLabel', async () => {
      mountTree(
        { actionsLabel: (n: TreeNode) => `More for ${n.label}` },
        actions,
      );
      await focusFirst();
      expect(panel().attributes('aria-label')).toBe(`More for ${b0}`);
    });
  });

  it('renders on the server', async () => {
    const app = createSSRApp({
      render: () =>
        h(TreeView, { items, expanded: ['b0'], selected: 'b0-setlist' }),
    });
    app.provide(GT_ICON_REGISTRY_KEY, registry);
    const html = await renderToString(app);
    expect(html).toContain('role="tree"');
    expect(html).toContain('aria-selected="true"');
    expect(html).not.toContain('gt-tree-view__actions');
  });

  it('chooses without folding when toggleOn is chevron', async () => {
    mountTree({ toggleOn: 'chevron' });
    const row = () => item(b0!);
    await row().find('.gt-tree-view__row').trigger('click');
    await row().trigger('keydown', { key: 'Enter' });
    await row().trigger('keydown', { key: ' ' });
    expect(wrapper.emitted('select')).toHaveLength(3);
    expect(wrapper.emitted('toggle')).toBeUndefined();
    await row().find('.gt-tree-view__toggle').trigger('click');
    expect(row().attributes('aria-expanded')).toBe('true');
    await row().trigger('keydown', { key: 'ArrowLeft' });
    expect(row().attributes('aria-expanded')).toBe('false');
    expect(wrapper.emitted('select')).toHaveLength(3);
  });
});
