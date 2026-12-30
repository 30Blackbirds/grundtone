import { flushPromises, mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import GTSplitButton from './SplitButton.vue';

const items = [
  { label: 'Publish later', value: 'later' },
  { label: 'Unpublish', value: 'unpublish', danger: true },
];

function setup(props = {}, attrs = {}) {
  const wrapper = mount(GTSplitButton, {
    props: { items, ...props },
    attrs,
    slots: { default: 'Publish' },
    attachTo: document.body,
  });
  const [main, arrow] = wrapper.findAll('button');
  return { wrapper, main: main!, arrow: arrow! };
}

describe('GTSplitButton', () => {
  it('has two buttons, each with its own name', () => {
    const { main, arrow } = setup({ menuLabel: 'More ways to publish' });
    expect(main.text()).toBe('Publish');
    expect(arrow.text()).toBe('More ways to publish');
    expect(arrow.attributes('aria-haspopup')).toBe('menu');
    expect(main.attributes('aria-haspopup')).toBeUndefined();
  });

  it('sends click for the main button alone, and select for the menu', async () => {
    const { wrapper, main, arrow } = setup();
    await main.trigger('click');
    expect(wrapper.emitted('click')).toHaveLength(1);
    expect(wrapper.find('[role="menu"]').exists()).toBe(false);

    await arrow.trigger('click');
    await flushPromises();
    await wrapper.findAll('[role="menuitem"]')[1]!.trigger('click');
    expect(wrapper.emitted('click')).toHaveLength(1);
    expect(wrapper.emitted('select')).toEqual([[items[1]]]);
    expect(document.activeElement).toBe(arrow.element);
  });

  it('turns each half off alone', async () => {
    const { wrapper, main, arrow } = setup({ disabled: true });
    expect(main.attributes('disabled')).toBeDefined();
    expect(arrow.attributes('disabled')).toBeUndefined();
    await wrapper.setProps({ disabled: false, menuDisabled: true });
    expect(main.attributes('disabled')).toBeUndefined();
    expect(arrow.attributes('disabled')).toBeDefined();
    await wrapper.setProps({ menuDisabled: false, loading: true });
    expect(main.attributes('disabled')).toBeDefined();
    expect(arrow.attributes('disabled')).toBeUndefined();
  });

  it('gives both halves the same look', () => {
    const { main, arrow } = setup({
      variant: 'outlined',
      size: 'sm',
      raised: true,
    });
    const look = ['gt-btn', 'gt-btn--outlined', 'gt-btn--sm', 'gt-btn--raised'];
    expect(main.classes()).toEqual(expect.arrayContaining(look));
    expect(arrow.classes()).toEqual(look);
  });

  it('passes attributes to the main button, and does not submit a form', () => {
    const { main } = setup({}, { id: 'go' });
    expect(main.attributes()).toMatchObject({ id: 'go', type: 'button' });
    expect(setup({}, { type: 'submit' }).main.attributes('type')).toBe(
      'submit',
    );
  });

  it('puts a line between groups', async () => {
    const { wrapper, arrow } = setup({
      groups: [{ items: [items[0]] }, { items: [items[1]] }],
    });
    await arrow.trigger('click');
    expect(wrapper.findAll('[role="separator"]')).toHaveLength(1);
  });
});
