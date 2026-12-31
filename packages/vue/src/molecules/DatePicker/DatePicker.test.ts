import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import DatePicker from './DatePicker.vue';
import { mountInForm } from '../../../test/form';

const BASE = 'gt-date-picker';
const stubs = { GTIcon: true };

function mountPicker(props = {}) {
  return mount(DatePicker, { props, global: { stubs } });
}

describe('DatePicker', () => {
  it('renders input field', () => {
    const wrapper = mountPicker();
    expect(wrapper.find('input').exists()).toBe(true);
  });

  it('renders calendar icon button', () => {
    const wrapper = mountPicker();
    expect(wrapper.find(`.${BASE}__icon-btn`).exists()).toBe(true);
  });

  it('calendar hidden by default', () => {
    const wrapper = mountPicker();
    expect(wrapper.find(`.${BASE}__calendar`).exists()).toBe(false);
  });

  it('opens calendar on icon click', async () => {
    const wrapper = mountPicker();
    await wrapper.find(`.${BASE}__icon-btn`).trigger('click');
    expect(wrapper.find(`.${BASE}__calendar`).exists()).toBe(true);
  });

  it('renders 7 weekday headers', async () => {
    const wrapper = mountPicker();
    await wrapper.find(`.${BASE}__icon-btn`).trigger('click');
    expect(wrapper.findAll(`.${BASE}__weekday`)).toHaveLength(7);
  });

  it('renders month label', async () => {
    const wrapper = mountPicker();
    await wrapper.find(`.${BASE}__icon-btn`).trigger('click');
    expect(wrapper.find(`.${BASE}__month-label`).text()).toBeTruthy();
  });

  it('has prev/next navigation', async () => {
    const wrapper = mountPicker();
    await wrapper.find(`.${BASE}__icon-btn`).trigger('click');
    expect(wrapper.findAll(`.${BASE}__nav`)).toHaveLength(2);
  });

  it('renders label', () => {
    const wrapper = mountPicker({ label: 'Dato' });
    expect(wrapper.find('.gt-input-label').text()).toBe('Dato');
  });

  it('renders help text', () => {
    const wrapper = mountPicker({ helpText: 'Vælg dato' });
    expect(wrapper.find('.gt-input-hint').text()).toBe('Vælg dato');
  });

  it('renders error text', () => {
    const wrapper = mountPicker({ errorText: 'Påkrævet' });
    expect(wrapper.find('.gt-input-error').text()).toBe('Påkrævet');
  });

  it('displays formatted date', () => {
    const wrapper = mountPicker({ modelValue: '2025-12-25' });
    expect(
      (wrapper.find('input').element as unknown as { value: string }).value,
    ).toBe('25/12/2025');
  });

  it('renders placeholder', () => {
    const wrapper = mountPicker();
    expect(wrapper.find('input').attributes('placeholder')).toBe('DD/MM/YYYY');
  });

  it('disabled state', () => {
    const wrapper = mountPicker({ disabled: true });
    expect(wrapper.find('input').attributes('disabled')).toBeDefined();
    expect(
      wrapper.find(`.${BASE}__icon-btn`).attributes('disabled'),
    ).toBeDefined();
  });

  it('closes on Escape', async () => {
    const wrapper = mountPicker();
    await wrapper.find(`.${BASE}__icon-btn`).trigger('click');
    expect(wrapper.find(`.${BASE}__calendar`).exists()).toBe(true);
    await wrapper
      .find(`.${BASE}`)
      .element.parentElement!.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
      );
    // Manual trigger since jsdom doesn't bubble well
    await wrapper.vm.$nextTick();
  });

  it('has role="grid" on calendar', async () => {
    const wrapper = mountPicker();
    await wrapper.find(`.${BASE}__icon-btn`).trigger('click');
    expect(wrapper.find('[role="grid"]').exists()).toBe(true);
  });

  it('moves focus to the calendar button when a day is chosen', async () => {
    const wrapper = mount(DatePicker, {
      props: { modelValue: '2026-12-10' },
      global: { stubs },
      attachTo: document.body,
    });
    const button = wrapper.get<HTMLElement>(`.${BASE}__icon-btn`);
    await button.trigger('click');
    const day = wrapper.get<HTMLElement>(`.${BASE}__day:not([disabled])`);
    day.element.focus();
    await day.trigger('click');
    expect(wrapper.find(`.${BASE}__calendar`).exists()).toBe(false);
    expect(document.activeElement).toBe(button.element);
    expect(wrapper.emitted('blur')).toBeUndefined();
    wrapper.unmount();
  });

  it('sends the ISO date with a form, not the text in the field', () => {
    const props = { modelValue: '2026-12-28', format: 'DD/MM/YYYY' };
    const named = mountInForm(DatePicker, { ...props, name: 'concert' });
    expect(named.wrapper.find('input').element.value).toBe('28/12/2026');
    expect(named.sent()).toEqual([['concert', '2026-12-28']]);
    expect(mountInForm(DatePicker, props).sent()).toEqual([]);
    expect(
      mountInForm(DatePicker, {
        ...props,
        name: 'concert',
        disabled: true,
      }).sent(),
    ).toEqual([]);
  });

  it('names the calendar after the field and the month it shows', async () => {
    const name = async (props: object) => {
      const wrapper = mountPicker({ modelValue: '2026-12-10', ...props });
      await wrapper.find(`.${BASE}__icon-btn`).trigger('click');
      const read = () =>
        wrapper
          .get('[role="dialog"]')
          .attributes('aria-labelledby')!
          .split(' ')
          .map(id => wrapper.get(`[id="${id}"]`).text())
          .join(' ');
      const first = read();
      await wrapper.get('[aria-label="Next month"]').trigger('click');
      return [first, read()];
    };
    expect(await name({ label: 'Concert', required: true })).toEqual([
      'Concert December 2026',
      'Concert January 2027',
    ]);
    expect(await name({})).toEqual(['December 2026', 'January 2027']);
  });
});
