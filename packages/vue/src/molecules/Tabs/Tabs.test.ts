import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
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

  it('tabs have aria-controls', () => {
    const wrapper = mountTabs();
    const tab = wrapper.find(`[role="tab"]`);
    expect(tab.attributes('aria-controls')).toBe('panel-one');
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
});
