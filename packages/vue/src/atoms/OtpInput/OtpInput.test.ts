import { afterEach, describe, it, expect } from 'vitest';
import { nextTick } from 'vue';
import { enableAutoUnmount, mount } from '@vue/test-utils';
import { violations } from '../../../test/axe';
import OtpInput from './OtpInput.vue';

const BASE = 'gt-otp-input';

enableAutoUnmount(afterEach);

/** The field with a v-model that works. */
function mountModel(props: { modelValue?: string; length?: number } = {}) {
  const wrapper = mount(OtpInput, {
    attachTo: document.body,
    props: {
      label: 'Code',
      ...props,
      'onUpdate:modelValue': (modelValue: string) =>
        wrapper.setProps({ modelValue }),
    },
  });
  const boxes = wrapper.findAll<HTMLInputElement>('input');
  return {
    wrapper,
    boxes,
    type: async (index: number, text: string) => {
      await boxes[index]!.setValue(text);
      await nextTick();
    },
    shown: () => boxes.map(box => box.element.value).join('|'),
    focused: () =>
      boxes.findIndex(box => box.element === document.activeElement),
  };
}

function mountOtp(props = {}) {
  return mount(OtpInput, { props });
}

describe('OtpInput', () => {
  it('renders 6 inputs by default', () => {
    const wrapper = mountOtp();
    expect(wrapper.findAll(`.${BASE}__field`)).toHaveLength(6);
  });

  it('renders custom length', () => {
    const wrapper = mountOtp({ length: 4 });
    expect(wrapper.findAll(`.${BASE}__field`)).toHaveLength(4);
  });

  it('all inputs have inputmode="numeric"', () => {
    const wrapper = mountOtp();
    wrapper.findAll('input').forEach(input => {
      expect(input.attributes('inputmode')).toBe('numeric');
    });
  });

  describe('more than one digit in a box, as autofill writes it', () => {
    it('spreads a whole code, whichever box it is written in', async () => {
      for (const index of [0, 3]) {
        const { wrapper, type, shown, focused } = mountModel();
        await type(index, '123456');
        expect(wrapper.props('modelValue')).toBe('123456');
        expect(shown()).toBe('1|2|3|4|5|6');
        expect(focused()).toBe(5);
        wrapper.unmount();
      }
    });

    it('drops what is not a digit and what there is no room for', async () => {
      const { type, shown } = mountModel({ length: 4 });
      await type(0, '12 34-56');
      expect(shown()).toBe('1|2|3|4');
    });

    it('spreads a part of a code from the box it is written in', async () => {
      const { type, shown, focused } = mountModel({ modelValue: '1' });
      await type(1, '234');
      expect(shown()).toBe('1|2|3|4||');
      expect(focused()).toBe(4);
    });
  });

  it('replaces the digit of a filled box, before or after it', async () => {
    const { type, shown, focused } = mountModel({ modelValue: '123456' });
    await type(1, '27');
    expect(shown()).toBe('1|7|3|4|5|6');
    expect(focused()).toBe(2);
    await type(1, '97');
    expect(shown()).toBe('1|9|3|4|5|6');
    await type(1, '99');
    expect(shown()).toBe('1|9|3|4|5|6');
  });

  it('shows no letter', async () => {
    const { type, shown } = mountModel();
    await type(0, 'a');
    expect(shown()).toBe('|||||');
  });

  it('names each box, in your words too', () => {
    const names = (props = {}) =>
      mountOtp({ length: 2, ...props })
        .findAll('input')
        .map(input => input.attributes('aria-label'));
    expect(names()).toEqual(['Digit 1 of 2', 'Digit 2 of 2']);
    expect(
      names({ digitLabel: (n: number, of: number) => `Ciffer ${n} af ${of}` }),
    ).toEqual(['Ciffer 1 af 2', 'Ciffer 2 af 2']);
  });

  it('marks the boxes as invalid only with an error', async () => {
    const wrapper = mountOtp();
    const invalid = () =>
      wrapper.findAll('input').map(i => i.attributes('aria-invalid'));
    expect(new Set(invalid())).toEqual(new Set([undefined]));
    await wrapper.setProps({ errorText: 'Wrong code' });
    expect(new Set(invalid())).toEqual(new Set(['true']));
  });

  it('has no accessibility violations', async () => {
    const { wrapper } = mountModel({ modelValue: '12' });
    await wrapper.setProps({ errorText: 'Wrong code' });
    expect(await violations(wrapper.element)).toEqual([]);
  });

  it('has autocomplete="one-time-code"', () => {
    const wrapper = mountOtp();
    expect(wrapper.findAll('input')[0].attributes('autocomplete')).toBe(
      'one-time-code',
    );
  });

  it('renders modelValue across fields', () => {
    const wrapper = mountOtp({ modelValue: '1234', length: 4 });
    const inputs = wrapper.findAll('input');
    expect((inputs[0].element as unknown as { value: string }).value).toBe('1');
    expect((inputs[1].element as unknown as { value: string }).value).toBe('2');
    expect((inputs[2].element as unknown as { value: string }).value).toBe('3');
    expect((inputs[3].element as unknown as { value: string }).value).toBe('4');
  });

  it('applies filled class when digit present', () => {
    const wrapper = mountOtp({ modelValue: '12', length: 4 });
    const fields = wrapper.findAll(`.${BASE}__field`);
    expect(fields[0].classes()).toContain(`${BASE}__field--filled`);
    expect(fields[1].classes()).toContain(`${BASE}__field--filled`);
    expect(fields[2].classes()).not.toContain(`${BASE}__field--filled`);
  });

  it('applies error class', () => {
    const wrapper = mountOtp({ errorText: 'Invalid code' });
    wrapper.findAll(`.${BASE}__field`).forEach(f => {
      expect(f.classes()).toContain(`${BASE}__field--error`);
    });
  });

  it('renders label', () => {
    const wrapper = mountOtp({ label: 'Enter code' });
    expect(wrapper.find('.gt-input-label').text()).toBe('Enter code');
  });

  it('renders error text', () => {
    const wrapper = mountOtp({ errorText: 'Wrong code' });
    expect(wrapper.find('.gt-input-error').text()).toBe('Wrong code');
  });

  it('has role="group"', () => {
    const wrapper = mountOtp();
    expect(wrapper.find('[role="group"]').exists()).toBe(true);
  });

  it('disables all inputs', () => {
    const wrapper = mountOtp({ disabled: true });
    wrapper.findAll('input').forEach(input => {
      expect(input.attributes('disabled')).toBeDefined();
    });
  });

  describe('in a form', () => {
    function mountForm(props: Record<string, unknown>) {
      const form = document.createElement('form');
      document.body.append(form);
      mount(OtpInput, {
        attachTo: form,
        props: { label: 'Code', length: 4, ...props },
      });
      return {
        sent: () => [...new FormData(form).entries()],
        valid: () => form.checkValidity(),
      };
    }

    it('sends the whole code once, under its name', () => {
      expect(mountForm({ name: 'code', modelValue: '1234' }).sent()).toEqual([
        ['code', '1234'],
      ]);
    });

    it('sends nothing without a name, or when disabled', () => {
      expect(mountForm({ modelValue: '1234' }).sent()).toEqual([]);
      expect(
        mountForm({ name: 'code', modelValue: '1234', disabled: true }).sent(),
      ).toEqual([]);
    });

    it('needs every box filled when required', () => {
      expect(mountForm({ required: true }).valid()).toBe(false);
      expect(mountForm({ required: true, modelValue: '123' }).valid()).toBe(
        false,
      );
      expect(mountForm({ required: true, modelValue: '1234' }).valid()).toBe(
        true,
      );
      expect(mountForm({}).valid()).toBe(true);
    });

    it('tells a screen reader that each box is required', async () => {
      const wrapper = mount(OtpInput, {
        attachTo: document.body,
        props: { label: 'Code', name: 'code', required: true },
      });
      wrapper.findAll(`.${BASE}__field`).forEach(box => {
        expect(box.attributes('aria-required')).toBe('true');
      });
      expect(await violations(wrapper.element)).toEqual([]);
    });
  });
});
