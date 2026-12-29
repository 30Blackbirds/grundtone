import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { FieldMessage, fieldMessageId } from './FieldMessage';

describe('FieldMessage', () => {
  it('shows the error instead of the help, and nothing without either', async () => {
    const wrapper = mount(FieldMessage, { props: { id: 'a' } });
    expect(wrapper.find('p').exists()).toBe(false);

    await wrapper.setProps({ helpText: 'Help' });
    expect(wrapper.find('p').attributes()).toEqual({
      id: 'a',
      class: 'gt-input-hint',
    });

    await wrapper.setProps({ errorText: 'Wrong' });
    expect(wrapper.findAll('p')).toHaveLength(1);
    expect(wrapper.find('p').text()).toBe('Wrong');
    expect(wrapper.find('p').attributes()).toEqual({
      id: 'a',
      class: 'gt-input-error',
      role: 'alert',
    });
  });

  it('adds the error as a new element, so it is read', async () => {
    const wrapper = mount(FieldMessage, { props: { helpText: 'Help' } });
    const help = wrapper.find('p').element;
    await wrapper.setProps({ errorText: 'Wrong' });
    expect(wrapper.find('p').element).not.toBe(help);
  });

  it('has an id only with a message', () => {
    expect(fieldMessageId({}, 'a')).toBeUndefined();
    expect(fieldMessageId({ helpText: 'Help' }, 'a')).toBe('a-desc');
    expect(fieldMessageId({ errorText: 'Wrong' }, 'a')).toBe('a-desc');
  });
});
