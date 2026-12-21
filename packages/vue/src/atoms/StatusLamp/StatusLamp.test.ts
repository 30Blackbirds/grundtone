import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import StatusLamp from './StatusLamp.vue';
import type { StatusLampState } from './types';

const BASE = 'gt-status-lamp';

describe('StatusLamp', () => {
  it.each<[StatusLampState, string]>([
    ['ok', 'OK'],
    ['warning', 'Advarsel'],
    ['error', 'Fejl'],
    ['idle', 'Inaktiv'],
    ['busy', 'Arbejder'],
    ['scheduled', 'Planlagt'],
  ])('shows %s as a class and in words', (state, word) => {
    const wrapper = mount(StatusLamp, { props: { state, label: 'Backup' } });
    expect(wrapper.classes()).toContain(`${BASE}--${state}`);
    expect(wrapper.text()).toBe(`Backup, ${word}`);
    expect(wrapper.find('.sr-only').text()).toBe(`, ${word}`);
  });

  it('is an idle, medium lamp by default', () => {
    const wrapper = mount(StatusLamp);
    expect(wrapper.classes()).toEqual([BASE, `${BASE}--idle`, `${BASE}--md`]);
    expect(wrapper.text()).toBe('Inaktiv');
  });

  it('hides the dot from screen readers', () => {
    const dot = mount(StatusLamp).find(`.${BASE}__dot`);
    expect(dot.attributes('aria-hidden')).toBe('true');
  });

  it('applies the small size', () => {
    const wrapper = mount(StatusLamp, { props: { size: 'sm' } });
    expect(wrapper.classes()).toContain(`${BASE}--sm`);
  });

  it('keeps a hidden label for screen readers', () => {
    const wrapper = mount(StatusLamp, {
      props: { state: 'ok', label: 'Backup', labelHidden: true },
    });
    expect(wrapper.find(`.${BASE}__label`).exists()).toBe(false);
    expect(wrapper.findAll('.sr-only')[0]!.text()).toBe('Backup');
  });

  it('takes the label from the slot', () => {
    const wrapper = mount(StatusLamp, {
      props: { state: 'ok' },
      slots: { default: '<b>Sync</b>' },
    });
    expect(wrapper.find(`.${BASE}__label b`).text()).toBe('Sync');
    expect(wrapper.text()).toBe('Sync, OK');
  });

  it('lets the state word be replaced or left out', async () => {
    const wrapper = mount(StatusLamp, {
      props: { state: 'busy', label: 'Syncing', stateLabel: 'working' },
    });
    expect(wrapper.text()).toBe('Syncing, working');
    await wrapper.setProps({ stateLabel: '' });
    expect(wrapper.text()).toBe('Syncing');
  });

  it('pulses only while busy', async () => {
    const wrapper = mount(StatusLamp, { props: { state: 'ok', pulse: true } });
    expect(wrapper.classes()).not.toContain(`${BASE}--pulse`);
    await wrapper.setProps({ state: 'busy' });
    expect(wrapper.classes()).toContain(`${BASE}--pulse`);
    await wrapper.setProps({ pulse: false });
    expect(wrapper.classes()).not.toContain(`${BASE}--pulse`);
  });
});
