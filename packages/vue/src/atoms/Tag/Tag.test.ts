import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Tag from './Tag.vue';
import { violations } from '../../../test/axe';
import { bands } from '../../../../../fixtures/rockfaker';

const BASE = 'gt-tag';

// GTIcon needs registry — stub it
const stubs = { GTIcon: true };

describe('Tag', () => {
  it('renders with label', () => {
    const wrapper = mount(Tag, {
      props: { label: 'Design' },
      global: { stubs },
    });
    expect(wrapper.find(`.${BASE}__label`).text()).toBe('Design');
  });

  it('has correct base class', () => {
    const wrapper = mount(Tag, { props: { label: 'Tag' }, global: { stubs } });
    expect(wrapper.find(`.${BASE}`).exists()).toBe(true);
  });

  // Sizes
  it.each(['sm', 'md'] as const)('renders %s size', size => {
    const wrapper = mount(Tag, {
      props: { label: 'Tag', size },
      global: { stubs },
    });
    expect(wrapper.find(`.${BASE}`).classes()).toContain(`${BASE}--${size}`);
  });

  it('keeps the square shape on a toggle button, with and without ×', () => {
    for (const dismissible of [false, true]) {
      const wrapper = mount(Tag, {
        props: { label: 'Tag', shape: 'square', selected: true, dismissible },
        global: { stubs },
      });
      expect(wrapper.find(`.${BASE}`).classes()).toContain(`${BASE}--square`);
      expect(wrapper.find('[aria-pressed="true"]').element.tagName).toBe(
        'BUTTON',
      );
    }
  });

  it('is a pill unless shape is square', () => {
    const pill = mount(Tag, { props: { label: 'Tag' }, global: { stubs } });
    expect(pill.classes()).not.toContain(`${BASE}--square`);
    const square = mount(Tag, {
      props: { label: 'Tag', shape: 'square' },
      global: { stubs },
    });
    expect(square.classes()).toContain(`${BASE}--square`);
  });

  // Click
  it('emits click with value', async () => {
    const wrapper = mount(Tag, {
      props: { label: 'Vue', value: 'vue' },
      global: { stubs },
    });
    await wrapper.find(`.${BASE}`).trigger('click');
    expect(wrapper.emitted('click')![0]).toEqual(['vue']);
  });

  it('emits update:selected on click', async () => {
    const wrapper = mount(Tag, {
      props: { label: 'Vue', selected: false },
      global: { stubs },
    });
    await wrapper.find(`.${BASE}`).trigger('click');
    expect(wrapper.emitted('update:selected')![0]).toEqual([true]);
  });

  // Dismissible
  it('shows dismiss button when dismissible', () => {
    const wrapper = mount(Tag, {
      props: { label: 'Filter', dismissible: true },
      global: { stubs },
    });
    expect(wrapper.find(`.${BASE}__dismiss`).exists()).toBe(true);
  });

  it('does not show dismiss button by default', () => {
    const wrapper = mount(Tag, { props: { label: 'Tag' }, global: { stubs } });
    expect(wrapper.find(`.${BASE}__dismiss`).exists()).toBe(false);
  });

  it('emits dismiss on × click', async () => {
    const wrapper = mount(Tag, {
      props: { label: 'Vue', value: 'vue', dismissible: true },
      global: { stubs },
    });
    await wrapper.find(`.${BASE}__dismiss`).trigger('click');
    expect(wrapper.emitted('dismiss')![0]).toEqual(['vue']);
  });

  it('dismiss does not bubble to click', async () => {
    const wrapper = mount(Tag, {
      props: { label: 'Vue', dismissible: true },
      global: { stubs },
    });
    await wrapper.find(`.${BASE}__dismiss`).trigger('click');
    expect(wrapper.emitted('click')).toBeFalsy();
  });

  // Selected
  it('applies selected class', () => {
    const wrapper = mount(Tag, {
      props: { label: 'Active', selected: true },
      global: { stubs },
    });
    expect(wrapper.find(`.${BASE}`).classes()).toContain(`${BASE}--selected`);
  });

  // Toggle tags
  it.each([true, false])('is a button with aria-pressed=%s', selected => {
    const root = mount(Tag, {
      props: { label: 'Tag', selected },
      global: { stubs },
    }).element as HTMLElement;
    expect(root.tagName).toBe('BUTTON');
    expect(root.getAttribute('type')).toBe('button');
    expect(root.getAttribute('aria-pressed')).toBe(String(selected));
    expect(root.hasAttribute('tabindex')).toBe(false);
    expect(root.hasAttribute('role')).toBe(false);
    expect(root.hasAttribute('aria-selected')).toBe(false);
  });

  it('is not a toggle without selected', () => {
    const wrapper = mount(Tag, { props: { label: 'Tag' }, global: { stubs } });
    expect(wrapper.element.tagName).toBe('SPAN');
    expect(wrapper.find('[aria-pressed], [role]').exists()).toBe(false);
    expect(wrapper.attributes('tabindex')).toBe('0');
  });

  it('toggles aria-pressed with v-model:selected', async () => {
    const wrapper = mount(Tag, {
      props: {
        label: 'Tag',
        selected: false,
        'onUpdate:selected': (selected: boolean) =>
          void wrapper.setProps({ selected }),
      },
      global: { stubs },
    });
    await wrapper.trigger('click');
    expect(wrapper.attributes('aria-pressed')).toBe('true');
    await wrapper.trigger('click');
    expect(wrapper.attributes('aria-pressed')).toBe('false');
  });

  it('keeps the toggle and the remove button apart when dismissible', async () => {
    const wrapper = mount(Tag, {
      props: { label: 'Tag', selected: true, dismissible: true },
      global: { stubs },
    });
    expect(wrapper.element.tagName).toBe('SPAN');
    expect(wrapper.attributes('tabindex')).toBeUndefined();
    const toggle = wrapper.get(`button.${BASE}__body`);
    expect(toggle.attributes('aria-pressed')).toBe('true');
    expect(wrapper.find('button button').exists()).toBe(false);
    await toggle.trigger('click');
    expect(wrapper.emitted('update:selected')).toEqual([[false]]);
    await wrapper.get(`.${BASE}__dismiss`).trigger('click');
    expect(wrapper.emitted('update:selected')).toHaveLength(1);
  });

  it('leaves Enter on the remove button to the remove button', async () => {
    const wrapper = mount(Tag, {
      props: { label: 'Tag', dismissible: true },
      global: { stubs },
    });
    await wrapper.get(`.${BASE}__dismiss`).trigger('keydown.enter');
    expect(wrapper.emitted('click')).toBeFalsy();
  });

  it('has no axe violations as a filter group', async () => {
    const [on, off, removable] = bands.map(band => band.name);
    const host = mount(
      {
        components: { Tag },
        template: `<div role="group" aria-label="Filters">
          <Tag label="${on}" :selected="true" />
          <Tag label="${off}" :selected="false" />
          <Tag label="${removable}" :selected="true" dismissible />
        </div>`,
      },
      { attachTo: document.body, global: { stubs } },
    );
    expect(await violations(host.element)).toEqual([]);
    host.unmount();
  });

  // Disabled
  it('applies disabled class', () => {
    const wrapper = mount(Tag, {
      props: { label: 'Tag', disabled: true },
      global: { stubs },
    });
    expect(wrapper.find(`.${BASE}`).classes()).toContain(`${BASE}--disabled`);
  });

  it('does not emit when disabled', async () => {
    const wrapper = mount(Tag, {
      props: { label: 'Tag', disabled: true },
      global: { stubs },
    });
    await wrapper.find(`.${BASE}`).trigger('click');
    expect(wrapper.emitted('click')).toBeFalsy();
  });

  // Keyboard
  it('emits click on Enter key', async () => {
    const wrapper = mount(Tag, {
      props: { label: 'Tag', value: 'x' },
      global: { stubs },
    });
    await wrapper.find(`.${BASE}`).trigger('keydown.enter');
    expect(wrapper.emitted('click')![0]).toEqual(['x']);
  });
});
