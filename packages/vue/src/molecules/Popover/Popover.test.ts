import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, describe, expect, it } from 'vitest';
import { enableAutoUnmount } from '@vue/test-utils';
import GTPopover from './Popover.vue';

enableAutoUnmount(afterEach);

function setup(props = {}, attrs = {}) {
  const wrapper = mount(GTPopover, {
    props: { label: 'Rename', ...props },
    attrs,
    slots: {
      default: `<template #default="{ close }">
        <input class="first" /><button class="done" @click="close">Done</button>
      </template>`,
    },
    attachTo: document.body,
  });
  const trigger = wrapper.find('button');
  const panel = () => wrapper.find('[role="dialog"]');
  const toggle = async () => {
    await trigger.trigger('click');
    await flushPromises();
  };
  return { wrapper, trigger, panel, toggle };
}

describe('GTPopover', () => {
  it('opens from its trigger, with a name and focus in the panel', async () => {
    const { trigger, panel, toggle } = setup();
    expect(panel().exists()).toBe(false);
    expect(trigger.attributes()).toMatchObject({
      type: 'button',
      'aria-haspopup': 'dialog',
      'aria-expanded': 'false',
    });
    await toggle();
    expect(trigger.attributes('aria-expanded')).toBe('true');
    expect(trigger.attributes('aria-controls')).toBe(panel().attributes('id'));
    expect(panel().attributes('aria-labelledby')).toBe(
      trigger.attributes('id'),
    );
    // The first control, in a browser: see popups.test.ts.
    expect(panel().element.contains(document.activeElement)).toBe(true);
    await toggle();
    expect(panel().exists()).toBe(false);
  });

  it('closes from the slot, and gives focus back', async () => {
    const { wrapper, trigger, panel, toggle } = setup();
    await toggle();
    await panel().find('.done').trigger('click');
    expect(panel().exists()).toBe(false);
    expect(document.activeElement).toBe(trigger.element);
    expect(wrapper.emitted('update:open')).toEqual([[true], [false]]);
  });

  it('keeps Escape from what is around it, and only while open', async () => {
    const { panel, toggle, trigger } = setup();
    let heard = 0;
    const listener = () => heard++;
    document.addEventListener('keydown', listener);
    await toggle();
    await panel().trigger('keydown', { key: 'Escape' });
    expect(panel().exists()).toBe(false);
    expect(heard).toBe(0);
    await trigger.trigger('keydown', { key: 'Escape' });
    expect(heard).toBe(1);
    document.removeEventListener('keydown', listener);
  });

  it('is run by the parent with v-model:open', async () => {
    const { wrapper, panel, toggle } = setup({ open: false });
    await toggle();
    expect(panel().exists()).toBe(false);
    expect(wrapper.emitted('update:open')).toEqual([[true]]);
    await wrapper.setProps({ open: true });
    expect(panel().exists()).toBe(true);
  });

  it('closes when disabled, and stays closed', async () => {
    const { wrapper, panel, toggle } = setup();
    await toggle();
    await wrapper.setProps({ disabled: true });
    expect(panel().exists()).toBe(false);
    await wrapper.setProps({ disabled: false });
    expect(panel().exists()).toBe(false);
  });

  it('takes names, attributes and a look of its own', async () => {
    const { trigger, panel, toggle } = setup(
      { panelLabel: 'New name', triggerClass: 'chip' },
      { id: 'rename', 'aria-label': 'Rename it' },
    );
    expect(trigger.attributes()).toMatchObject({
      id: 'rename',
      'aria-label': 'Rename it',
      class: 'chip',
    });
    await toggle();
    expect(panel().attributes('aria-label')).toBe('New name');
    expect(panel().attributes('aria-labelledby')).toBeUndefined();
  });

  it('is named by a trigger with an id of its own', async () => {
    const { panel, toggle } = setup({}, { id: 'rename' });
    await toggle();
    expect(panel().attributes('aria-labelledby')).toBe('rename');
  });

  it('stays open when focus goes to what is around it', async () => {
    const { wrapper, panel, toggle } = setup();
    await toggle();
    const out = (relatedTarget: Element) =>
      panel().trigger('focusout', { relatedTarget });
    await out(wrapper.element.parentElement!);
    expect(panel().exists()).toBe(true);
    await out(document.body.appendChild(document.createElement('a')));
    expect(panel().exists()).toBe(false);
  });

  it('puts focus where it is asked to', async () => {
    const { toggle } = setup({ initialFocus: '.done' });
    await toggle();
    expect(document.activeElement?.className).toBe('done');
  });
});
