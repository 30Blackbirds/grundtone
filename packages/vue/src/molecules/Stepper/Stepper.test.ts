import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Stepper from './Stepper.vue';

const BASE = 'gt-stepper';
const steps = [{ label: 'Trin 1' }, { label: 'Trin 2' }, { label: 'Trin 3' }];

function mountStepper(props = {}) {
  return mount(Stepper, { props: { steps, ...props } });
}

describe('Stepper', () => {
  it('renders all steps', () => {
    const wrapper = mountStepper();
    expect(wrapper.findAll(`.${BASE}__step`)).toHaveLength(3);
  });

  it('renders step labels', () => {
    const wrapper = mountStepper();
    const labels = wrapper.findAll(`.${BASE}__label`);
    expect(labels[0].text()).toBe('Trin 1');
    expect(labels[2].text()).toBe('Trin 3');
  });

  it('marks first step as active by default', () => {
    const wrapper = mountStepper();
    expect(wrapper.findAll(`.${BASE}__step`)[0].classes()).toContain(
      `${BASE}__step--active`,
    );
  });

  it('marks active step correctly', () => {
    const wrapper = mountStepper({ activeStep: 1 });
    const stps = wrapper.findAll(`.${BASE}__step`);
    expect(stps[0].classes()).toContain(`${BASE}__step--completed`);
    expect(stps[1].classes()).toContain(`${BASE}__step--active`);
    expect(stps[2].classes()).not.toContain(`${BASE}__step--active`);
  });

  it('emits update:activeStep on completed step click', async () => {
    const wrapper = mountStepper({ activeStep: 2 });
    await wrapper.findAll(`.${BASE}__step`)[0].trigger('click');
    expect(wrapper.emitted('update:activeStep')![0]).toEqual([0]);
  });

  it('does not emit on disabled step click', async () => {
    const wrapper = mountStepper({ activeStep: 0 });
    await wrapper.findAll(`.${BASE}__step`)[2].trigger('click');
    expect(wrapper.emitted('update:activeStep')).toBeFalsy();
  });

  it('all steps clickable when allClickable', async () => {
    const wrapper = mountStepper({ activeStep: 0, allClickable: true });
    await wrapper.findAll(`.${BASE}__step`)[2].trigger('click');
    expect(wrapper.emitted('update:activeStep')![0]).toEqual([2]);
  });

  it('renders error state', () => {
    const errorSteps = [{ label: 'Trin 1', error: true }, { label: 'Trin 2' }];
    const wrapper = mount(Stepper, { props: { steps: errorSteps } });
    expect(wrapper.findAll(`.${BASE}__step`)[0].classes()).toContain(
      `${BASE}__step--error`,
    );
  });

  it('renders info text', () => {
    const infoSteps = [{ label: 'Trin 1', info: 'Extra info' }];
    const wrapper = mount(Stepper, { props: { steps: infoSteps } });
    expect(wrapper.find(`.${BASE}__info`).text()).toBe('Extra info');
  });

  it('has aria-current="step" on active', () => {
    const wrapper = mountStepper({ activeStep: 1 });
    expect(
      wrapper.findAll(`.${BASE}__step`)[1].attributes('aria-current'),
    ).toBe('step');
  });

  // Simple variant
  it('renders simple variant as text', () => {
    const wrapper = mountStepper({ simple: true, activeStep: 1 });
    expect(wrapper.find(`.${BASE}--simple`).text()).toBe('Step 2 of 3');
  });

  it('custom simple label', () => {
    const wrapper = mountStepper({
      simple: true,
      activeStep: 0,
      simpleLabel: 'Step {current} of {total}',
    });
    expect(wrapper.text()).toBe('Step 1 of 3');
  });

  // Dot element
  it('renders dots', () => {
    const wrapper = mountStepper();
    expect(wrapper.findAll(`.${BASE}__dot`)).toHaveLength(3);
  });

  // Ordered list
  it('renders as ordered list', () => {
    const wrapper = mountStepper();
    expect(wrapper.find('ol').exists()).toBe(true);
  });

  describe('expanded', () => {
    const mountOpen = (props = {}) =>
      mount(Stepper, {
        props: {
          expanded: true,
          steps: [
            { label: 'Book' },
            { label: 'Rehearse', info: 'Twice', done: true },
            { label: 'Play', error: true },
          ],
          ...props,
        },
        slots: { step: ({ step, index }) => `${index}: ${step.label}` },
      });

    it('shows the content of every step', () => {
      const bodies = mountOpen().findAll(`.${BASE}__body`);
      expect(bodies.map(b => b.text())).toEqual([
        '0: Book',
        '1: Rehearse',
        '2: Play',
      ]);
    });

    it('marks what is done, in any order, also for screen readers', () => {
      const wrapper = mountOpen({ doneLabel: 'Færdig' });
      const steps = wrapper.findAll(`.${BASE}__step`);
      const completed = `${BASE}__step--completed`;
      expect(steps.map(s => s.classes(completed))).toEqual([
        false,
        true,
        false,
      ]);
      expect(steps[2].classes(`${BASE}__step--error`)).toBe(true);
      expect(wrapper.findAll(`.${BASE}__dot`).map(d => d.text())).toEqual([
        'Not done',
        'Færdig',
        'Not done',
      ]);
    });

    it('takes a mark and a text of your own', () => {
      const wrapper = mount(Stepper, {
        props: { expanded: true, steps: [{ label: 'Book', info: 'Early' }] },
        slots: {
          mark: ({ index }) => `mark ${index}`,
          info: ({ step }) => `${step.info}, by phone`,
        },
      });
      expect(wrapper.find(`.${BASE}__dot`).exists()).toBe(false);
      const mark = wrapper.get(`.${BASE}__mark`);
      expect(mark.get('.sr-only').text()).toBe('Not done');
      expect(mark.get('[aria-hidden="true"]').text()).toBe('mark 0');
      expect(wrapper.get(`.${BASE}__info`).text()).toBe('Early, by phone');
    });

    it('has headings of the level asked for', () => {
      expect(mountOpen().findAll('h3')).toHaveLength(3);
      expect(mountOpen({ headingLevel: 4 }).findAll('h4')).toHaveLength(3);
    });

    it('has no current step and does not react to a click', async () => {
      const wrapper = mountOpen();
      expect(wrapper.find('[aria-current]').exists()).toBe(false);
      await wrapper.findAll(`.${BASE}__step`)[1].trigger('click');
      expect(wrapper.emitted('update:activeStep')).toBeUndefined();
    });
  });
});
