import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import IconButton from './IconButton.vue';

const mountButton = (props = {}, attrs = {}) =>
  mount(IconButton, {
    props: { icon: 'trash', label: 'Delete the song', ...props },
    attrs,
    global: { stubs: { GTIcon: true } },
    attachTo: document.body,
  });

describe('IconButton', () => {
  it('is named by its label, whatever else is passed', () => {
    const wrapper = mountButton({}, { 'aria-label': 'Bin', id: 'delete' });
    const button = wrapper.find('button');
    expect(button.attributes()).toMatchObject({
      'aria-label': 'Delete the song',
      id: 'delete',
      type: 'button',
    });
    expect(button.attributes('title')).toBeUndefined();
    wrapper.unmount();
  });

  it('shows the label as a tooltip on focus', async () => {
    const wrapper = mountButton();
    expect(wrapper.find('[role="tooltip"]').exists()).toBe(false);
    await wrapper.find('button').trigger('focusin');
    expect(wrapper.find('[role="tooltip"]').text()).toBe('Delete the song');
    wrapper.unmount();
  });

  it('emits click once, and not when disabled or loading', async () => {
    const wrapper = mountButton();
    await wrapper.find('button').trigger('click');
    expect(wrapper.emitted('click')).toHaveLength(1);
    await wrapper.setProps({ disabled: true });
    await wrapper.find('button').trigger('click');
    await wrapper.setProps({ disabled: false, loading: true });
    await wrapper.find('button').trigger('click');
    expect(wrapper.emitted('click')).toHaveLength(1);
    wrapper.unmount();
  });

  it('can be a link, and be focused', () => {
    const wrapper = mountButton({}, { as: 'a', href: '/settings' });
    const link = wrapper.find('a');
    expect(link.attributes('href')).toBe('/settings');
    expect(link.attributes('aria-label')).toBe('Delete the song');
    (wrapper.vm as unknown as { focus: () => void }).focus();
    expect(document.activeElement).toBe(link.element);
    wrapper.unmount();
  });
});
