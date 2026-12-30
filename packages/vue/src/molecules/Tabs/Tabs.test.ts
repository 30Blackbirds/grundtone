import { h, nextTick, ref } from 'vue';
import { describe, it, expect, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import Tabs from './Tabs.vue';
import TabPanel from './TabPanel.vue';
import { GT_ICON_REGISTRY_KEY } from '../../atoms/Icon/types';
import { iconRegistry } from '@grundtone/icons';
import { bands } from '../../../../../fixtures/rockfaker';

const BASE = 'gt-tabs';

const tabs = [
  { id: 'one', label: 'Tab One' },
  { id: 'two', label: 'Tab Two' },
  { id: 'three', label: 'Tab Three' },
];

function mountTabs(props = {}) {
  return mount(Tabs, {
    props: { tabs, ...props },
    slots: { default: '<div>Panel content</div>' },
    global: {
      provide: { [GT_ICON_REGISTRY_KEY as symbol]: iconRegistry },
    },
  });
}

describe('Tabs', () => {
  it('renders with base class', () => {
    const wrapper = mountTabs();
    expect(wrapper.classes()).toContain(BASE);
  });

  it('defaults to underline variant', () => {
    const wrapper = mountTabs();
    expect(wrapper.classes()).toContain(`${BASE}--underline`);
  });

  it('renders all variant classes', () => {
    for (const variant of ['underline', 'segment', 'pill'] as const) {
      const wrapper = mountTabs({ variant });
      expect(wrapper.classes()).toContain(`${BASE}--${variant}`);
    }
  });

  it('renders all tab buttons', () => {
    const wrapper = mountTabs();
    expect(wrapper.findAll(`[role="tab"]`)).toHaveLength(3);
  });

  it('renders tab labels', () => {
    const wrapper = mountTabs();
    const tabEls = wrapper.findAll(`[role="tab"]`);
    expect(tabEls[0].text()).toContain('Tab One');
    expect(tabEls[1].text()).toContain('Tab Two');
  });

  it('first tab is active by default', () => {
    const wrapper = mountTabs();
    const first = wrapper.find(`[role="tab"]`);
    expect(first.attributes('aria-selected')).toBe('true');
    expect(first.classes()).toContain(`${BASE}__tab--active`);
  });

  it('respects modelValue', () => {
    const wrapper = mountTabs({ modelValue: 'two' });
    const tabEls = wrapper.findAll(`[role="tab"]`);
    expect(tabEls[1].attributes('aria-selected')).toBe('true');
    expect(tabEls[0].attributes('aria-selected')).toBe('false');
  });

  it('emits update:modelValue on tab click', async () => {
    const wrapper = mountTabs();
    await wrapper.findAll(`[role="tab"]`)[1].trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['two']);
  });

  it('changes active tab on click', async () => {
    const wrapper = mountTabs();
    await wrapper.findAll(`[role="tab"]`)[2].trigger('click');
    const tabEls = wrapper.findAll(`[role="tab"]`);
    expect(tabEls[2].classes()).toContain(`${BASE}__tab--active`);
    expect(tabEls[0].classes()).not.toContain(`${BASE}__tab--active`);
  });

  describe('beforeChange', () => {
    const active = (w: ReturnType<typeof mountTabs>) =>
      w.find('[aria-selected="true"]').text();
    const buttons = (w: ReturnType<typeof mountTabs>) =>
      w.findAll('[role="tab"]');

    it('gets the wanted and the current tab, and can refuse', async () => {
      const beforeChange = vi.fn(() => false);
      const wrapper = mountTabs({ beforeChange });
      await buttons(wrapper)[1].trigger('click');
      await flushPromises();
      expect(beforeChange).toHaveBeenCalledExactlyOnceWith('two', 'one');
      expect(active(wrapper)).toBe('Tab One');
      expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    });

    it.each([true, undefined])('goes on when it answers %s', async answer => {
      const wrapper = mountTabs({ beforeChange: () => answer });
      await buttons(wrapper)[1].trigger('click');
      await flushPromises();
      expect(active(wrapper)).toBe('Tab Two');
      expect(wrapper.emitted('update:modelValue')).toEqual([['two']]);
    });

    it('waits for a promise, and moves focus only when it goes on', async () => {
      const answers: ((go: boolean) => void)[] = [];
      const wrapper = mount(Tabs, {
        props: {
          tabs,
          beforeChange: () => new Promise<boolean>(r => answers.push(r)),
        },
        attachTo: document.body,
      });
      const [one, two] = wrapper.findAll<HTMLElement>('[role="tab"]');
      one.element.focus();

      await one.trigger('keydown', { key: 'ArrowRight' });
      expect(active(wrapper)).toBe('Tab One');
      answers[0](false);
      await flushPromises();
      expect(active(wrapper)).toBe('Tab One');
      expect(document.activeElement).toBe(one.element);

      await one.trigger('keydown', { key: 'ArrowRight' });
      answers[1](true);
      await flushPromises();
      expect(active(wrapper)).toBe('Tab Two');
      expect(document.activeElement).toBe(two.element);
      wrapper.unmount();
    });

    it('drops a late answer to an older choice', async () => {
      const answers: Record<string, (go: boolean) => void> = {};
      const wrapper = mountTabs({
        beforeChange: (to: string) =>
          new Promise<boolean>(r => (answers[to] = r)),
      });
      await buttons(wrapper)[1].trigger('click');
      await buttons(wrapper)[2].trigger('click');
      answers.three(true);
      answers.two(true);
      await flushPromises();
      expect(active(wrapper)).toBe('Tab Three');

      await buttons(wrapper)[1].trigger('click');
      await wrapper.setProps({ modelValue: 'one' });
      answers.two(true);
      await flushPromises();
      expect(active(wrapper)).toBe('Tab One');
    });

    it('is not asked about the current tab or a change from outside', async () => {
      const beforeChange = vi.fn(() => false);
      const wrapper = mountTabs({ modelValue: 'one', beforeChange });
      await buttons(wrapper)[0].trigger('click');
      expect(wrapper.emitted('update:modelValue')).toBeUndefined();
      await wrapper.setProps({ modelValue: 'three' });
      expect(beforeChange).not.toHaveBeenCalled();
      expect(active(wrapper)).toBe('Tab Three');
    });
  });

  it('tablist has role="tablist"', () => {
    const wrapper = mountTabs();
    expect(wrapper.find(`[role="tablist"]`).exists()).toBe(true);
  });

  it('tablist has aria-label', () => {
    const wrapper = mountTabs();
    expect(wrapper.find(`[role="tablist"]`).attributes('aria-label')).toBe(
      'Tabs',
    );
  });

  it('points at the panel of a tab, and at nothing without one', async () => {
    const show = ref(true);
    const wrapper = mount({
      setup: () => () =>
        h(
          Tabs,
          { tabs },
          () => show.value && h(TabPanel, { id: 'one' }, () => 'One'),
        ),
    });
    const controls = () =>
      wrapper
        .findAll('[role="tab"]')
        .map(tab => tab.attributes('aria-controls'));
    await nextTick();
    expect(controls().slice(0, 2)).toEqual(['panel-one', undefined]);

    show.value = false;
    await nextTick();
    expect(controls()[0]).toBeUndefined();
  });

  it('is small and wraps only when asked to', () => {
    const plain = mount(Tabs, { props: { tabs } }).classes();
    expect(plain).not.toContain('gt-tabs--sm');
    expect(plain).not.toContain('gt-tabs--wrap');
    const small = mount(Tabs, { props: { tabs, size: 'sm', wrap: true } });
    expect(small.classes()).toEqual(
      expect.arrayContaining(['gt-tabs--sm', 'gt-tabs--wrap']),
    );
  });

  it('active tab has tabindex=0, others -1', () => {
    const wrapper = mountTabs();
    const tabEls = wrapper.findAll(`[role="tab"]`);
    expect(tabEls[0].attributes('tabindex')).toBe('0');
    expect(tabEls[1].attributes('tabindex')).toBe('-1');
  });

  it('renders icons when provided', () => {
    const iconTabs = [
      { id: 'a', label: 'A', icon: 'check' },
      { id: 'b', label: 'B', icon: 'close' },
    ];
    const wrapper = mount(Tabs, {
      props: { tabs: iconTabs },
      global: {
        provide: { [GT_ICON_REGISTRY_KEY as symbol]: iconRegistry },
      },
    });
    expect(wrapper.findAll(`.${BASE}__icon`)).toHaveLength(2);
  });
});

describe('Tabs orientation', () => {
  const bandTabs = bands
    .slice(0, 3)
    .map((band, i) => ({ id: `band-${i}`, label: band.name }));

  function mountBands(props = {}, slots = {}) {
    return mount(Tabs, {
      props: { tabs: bandTabs, ...props },
      slots,
      attachTo: document.body,
    });
  }

  function selected(wrapper: ReturnType<typeof mountBands>) {
    return wrapper
      .findAll('[role="tab"]')
      .findIndex(tab => tab.attributes('aria-selected') === 'true');
  }

  async function press(wrapper: ReturnType<typeof mountBands>, keys: string[]) {
    const seen: number[] = [];
    for (const key of keys) {
      await wrapper.find('[role="tablist"]').trigger('keydown', { key });
      seen.push(selected(wrapper));
    }
    return seen;
  }

  it('is horizontal by default, without aria-orientation', () => {
    const wrapper = mountBands();
    expect(wrapper.classes()).not.toContain(`${BASE}--vertical`);
    expect(
      wrapper.find('[role="tablist"]').attributes('aria-orientation'),
    ).toBeUndefined();
    wrapper.unmount();
  });

  it('moves with Left and Right when horizontal, not Up and Down', async () => {
    const wrapper = mountBands();
    expect(
      await press(wrapper, [
        'ArrowDown',
        'ArrowUp',
        'ArrowRight',
        'ArrowLeft',
        'ArrowLeft',
      ]),
    ).toEqual([0, 0, 1, 0, 2]);
    wrapper.unmount();
  });

  it('marks a vertical tab list', () => {
    const wrapper = mountBands({ orientation: 'vertical' });
    expect(wrapper.classes()).toContain(`${BASE}--vertical`);
    expect(
      wrapper.find('[role="tablist"]').attributes('aria-orientation'),
    ).toBe('vertical');
    wrapper.unmount();
  });

  it('moves with Up and Down when vertical, not Left and Right', async () => {
    const wrapper = mountBands({ orientation: 'vertical' });
    expect(
      await press(wrapper, [
        'ArrowRight',
        'ArrowLeft',
        'ArrowDown',
        'ArrowUp',
        'ArrowUp',
        'Home',
        'End',
      ]),
    ).toEqual([0, 0, 1, 0, 2, 0, 2]);
    expect(document.activeElement?.id).toBe('tab-band-2');
    wrapper.unmount();
  });

  it('renders the trailing slot at the end of each tab', async () => {
    const wrapper = mountBands(
      {},
      {
        trailing: `<template #trailing="{ tab, active }">
          <em>{{ tab.id }} {{ active }}</em>
        </template>`,
      },
    );
    const texts = () =>
      wrapper.findAll(`.${BASE}__trailing`).map(node => node.text());
    expect(texts()).toEqual(['band-0 true', 'band-1 false', 'band-2 false']);
    await wrapper.findAll('[role="tab"]')[1].trigger('click');
    expect(texts()).toEqual(['band-0 false', 'band-1 true', 'band-2 false']);
    const tab = wrapper.find('[role="tab"]').element;
    expect(tab.lastElementChild?.className).toBe(`${BASE}__trailing`);
    wrapper.unmount();
  });

  it('gives the label an element of its own', () => {
    const labels = mountTabs().findAll(`.${BASE}__label`);
    expect(labels.map(label => label.text())).toEqual(tabs.map(t => t.label));
  });

  it('puts the after-list slot between the tab list and the panels', () => {
    const wrapper = mount(Tabs, {
      props: { tabs, orientation: 'vertical' },
      slots: { 'after-list': '<button>Add</button>' },
    });
    expect([...wrapper.element.children].map(el => el.className)).toEqual([
      `${BASE}__list`,
      `${BASE}__after-list`,
      `${BASE}__panels`,
    ]);
    // A tab list holds tabs only.
    expect(wrapper.get('[role="tablist"]').text()).not.toContain('Add');
    expect(mountTabs().find(`.${BASE}__after-list`).exists()).toBe(false);
  });

  it('adds no trailing box without the slot', () => {
    const wrapper = mountBands();
    expect(wrapper.find(`.${BASE}__trailing`).exists()).toBe(false);
    wrapper.unmount();
  });
});

describe('TabPanel', () => {
  it('renders when active', () => {
    const wrapper = mount(
      {
        template: `
          <Tabs :tabs="tabs" model-value="one">
            <TabPanel id="one"><p>Content one</p></TabPanel>
            <TabPanel id="two"><p>Content two</p></TabPanel>
          </Tabs>
        `,
        components: { Tabs, TabPanel },
        setup: () => ({ tabs }),
      },
      {
        global: {
          provide: { [GT_ICON_REGISTRY_KEY as symbol]: iconRegistry },
        },
      },
    );
    expect(wrapper.find(`[role="tabpanel"]`).text()).toContain('Content one');
  });

  it('hides inactive panel', () => {
    const wrapper = mount(
      {
        template: `
          <Tabs :tabs="tabs" model-value="one">
            <TabPanel id="one"><p>One</p></TabPanel>
            <TabPanel id="two"><p>Two</p></TabPanel>
          </Tabs>
        `,
        components: { Tabs, TabPanel },
        setup: () => ({ tabs }),
      },
      {
        global: {
          provide: { [GT_ICON_REGISTRY_KEY as symbol]: iconRegistry },
        },
      },
    );
    const panels = wrapper.findAll(`[role="tabpanel"]`);
    expect(panels).toHaveLength(1);
    expect(panels[0].text()).toContain('One');
  });

  it('panel has aria-labelledby linking to tab', () => {
    const wrapper = mount(
      {
        template: `
          <Tabs :tabs="tabs" model-value="one">
            <TabPanel id="one"><p>Content</p></TabPanel>
          </Tabs>
        `,
        components: { Tabs, TabPanel },
        setup: () => ({ tabs }),
      },
      {
        global: {
          provide: { [GT_ICON_REGISTRY_KEY as symbol]: iconRegistry },
        },
      },
    );
    expect(
      wrapper.find(`[role="tabpanel"]`).attributes('aria-labelledby'),
    ).toBe('tab-one');
  });

  it('switches panel on tab click', async () => {
    const wrapper = mount(
      {
        template: `
          <Tabs :tabs="tabs">
            <TabPanel id="one"><p>First</p></TabPanel>
            <TabPanel id="two"><p>Second</p></TabPanel>
          </Tabs>
        `,
        components: { Tabs, TabPanel },
        setup: () => ({ tabs }),
      },
      {
        global: {
          provide: { [GT_ICON_REGISTRY_KEY as symbol]: iconRegistry },
        },
      },
    );
    await wrapper.findAll(`[role="tab"]`)[1].trigger('click');
    expect(wrapper.find(`[role="tabpanel"]`).text()).toContain('Second');
  });

  describe('icons alone', () => {
    const tabs = [
      { id: 'edit', label: 'Edit', icon: 'pencil' },
      { id: 'log', label: 'History', icon: 'history' },
      { id: 'plain', label: 'No icon' },
    ];
    const setup = (props = {}) =>
      mount(Tabs, { props: { tabs, iconOnly: true, ...props } });

    it('keeps the label as the name, and shows it as a tooltip', async () => {
      const wrapper = setup();
      const [first, , plain] = wrapper.findAll('[role="tab"]');
      expect(first!.text()).toBe('Edit');
      expect(first!.find('.gt-tabs__label').classes()).toContain('sr-only');
      expect(plain!.find('.gt-tabs__label').classes()).not.toContain('sr-only');

      await first!.trigger('focusin');
      const tooltip = wrapper.find('.gt-tooltip');
      expect(tooltip.text()).toBe('Edit');
      // A tablist holds tabs only, and the name is read already.
      expect(tooltip.attributes('role')).toBeUndefined();
      expect(tooltip.attributes('aria-hidden')).toBe('true');
    });

    it.each([
      [{}, 'top'],
      [{ orientation: 'vertical' }, 'right'],
      [{ orientation: 'vertical', listPosition: 'end' }, 'left'],
    ])('with %o the tooltip is on the %s', (props, side) => {
      const tooltip = setup(props).findComponent({ name: 'Tooltip' });
      expect(tooltip.props('position')).toBe(side);
    });

    it('chooses a tab with a click and with the arrow keys', async () => {
      const wrapper = setup();
      const tabButtons = wrapper.findAll('[role="tab"]');
      await tabButtons[1]!.trigger('click');
      await tabButtons[1]!.trigger('keydown', { key: 'ArrowLeft' });
      expect(wrapper.emitted('update:modelValue')).toEqual([['log'], ['edit']]);
    });
  });

  it('puts no element around a tab with a visible label', () => {
    const wrapper = mount(Tabs, {
      props: { tabs: [{ id: 'a', label: 'A', icon: 'home' }] },
    });
    expect(wrapper.find('[role="tablist"] > [role="tab"]').exists()).toBe(true);
  });

  it('moves the list to the end only when vertical', async () => {
    const wrapper = mount(Tabs, {
      props: { tabs: [{ id: 'a', label: 'A' }], listPosition: 'end' },
    });
    expect(wrapper.classes()).not.toContain('gt-tabs--list-end');
    await wrapper.setProps({ orientation: 'vertical' });
    expect(wrapper.classes()).toContain('gt-tabs--list-end');
  });
});
