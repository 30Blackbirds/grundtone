import { describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { bands } from '../../../../../fixtures/rockfaker';
import Input from './Input.vue';

const BASE = 'gt-input';

describe('Input', () => {
  // Rendering
  it('renders with default props', () => {
    const wrapper = mount(Input);
    const input = wrapper.find('input');
    expect(input.exists()).toBe(true);
    expect(input.classes()).toContain(BASE);
    expect(input.classes()).toContain(`${BASE}--md`);
    expect(input.attributes('type')).toBe('text');
  });

  // Sizes
  it.each(['sm', 'md', 'lg'] as const)('renders %s size', size => {
    const wrapper = mount(Input, { props: { size } });
    expect(wrapper.find('input').classes()).toContain(`${BASE}--${size}`);
  });

  // v-model
  it('emits update:modelValue on input', async () => {
    const wrapper = mount(Input, { props: { modelValue: '' } });
    const input = wrapper.find('input');
    await input.setValue('hello');
    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['hello']);
  });

  it('renders modelValue as input value', () => {
    const wrapper = mount(Input, { props: { modelValue: 'test' } });
    expect(wrapper.find('input').element.value).toBe('test');
  });

  // Type
  it('sets input type from prop', () => {
    const wrapper = mount(Input, { props: { type: 'password' } });
    expect(wrapper.find('input').attributes('type')).toBe('password');
  });

  // Placeholder
  it('renders placeholder', () => {
    const wrapper = mount(Input, { props: { placeholder: 'Enter text' } });
    expect(wrapper.find('input').attributes('placeholder')).toBe('Enter text');
  });

  // Disabled
  it('sets disabled state', () => {
    const wrapper = mount(Input, { props: { disabled: true } });
    const input = wrapper.find('input');
    expect(input.attributes('disabled')).toBeDefined();
    expect(input.classes()).toContain(`${BASE}--disabled`);
  });

  // Readonly
  it('sets readonly state', () => {
    const wrapper = mount(Input, { props: { readonly: true } });
    const input = wrapper.find('input');
    expect(input.attributes('readonly')).toBeDefined();
    expect(input.classes()).toContain(`${BASE}--readonly`);
  });

  // Label
  it('renders label with correct for/id association', () => {
    const wrapper = mount(Input, { props: { label: 'Email', id: 'my-email' } });
    const label = wrapper.find('label');
    const input = wrapper.find('input');
    expect(label.exists()).toBe(true);
    expect(label.text()).toBe('Email');
    expect(label.attributes('for')).toBe('my-email');
    expect(input.attributes('id')).toBe('my-email');
  });

  it('auto-generates id when not provided', () => {
    const wrapper = mount(Input, { props: { label: 'Name' } });
    const label = wrapper.find('label');
    const input = wrapper.find('input');
    expect(label.attributes('for')).toBe(input.attributes('id'));
  });

  it('does not render label when not provided', () => {
    const wrapper = mount(Input);
    expect(wrapper.find('label').exists()).toBe(false);
  });

  // Required
  it('sets aria-required and required attribute', () => {
    const wrapper = mount(Input, { props: { label: 'Name', required: true } });
    expect(wrapper.find('input').attributes('aria-required')).toBe('true');
    expect(wrapper.find('input').attributes('required')).toBeDefined();
  });

  // Optional label
  it('shows optional label text when not required', () => {
    const wrapper = mount(Input, {
      props: { label: 'Phone', optionalLabel: '(valgfrit)' },
    });
    const optional = wrapper.find(`.${BASE}-label__optional`);
    expect(optional.exists()).toBe(true);
    expect(optional.text()).toBe('(valgfrit)');
  });

  it('does not show optional label when required', () => {
    const wrapper = mount(Input, {
      props: { label: 'Name', required: true, optionalLabel: '(valgfrit)' },
    });
    expect(wrapper.find(`.${BASE}-label__optional`).exists()).toBe(false);
  });

  // Help text — between label and input (designsystem.dk)
  it('renders help text between label and input', () => {
    const wrapper = mount(Input, {
      props: { label: 'Name', helpText: 'Enter your name', id: 'test' },
    });
    const hint = wrapper.find(`.${BASE}-hint`);
    expect(hint.exists()).toBe(true);
    expect(hint.text()).toBe('Enter your name');

    // Verify order: label, hint, input
    const children = wrapper.find(`.${BASE}-field`).element.children;
    const tags = Array.from(children).map(el => el.tagName.toLowerCase());
    expect(tags.indexOf('p')).toBeLessThan(tags.indexOf('input'));
  });

  // Error text — between label and input (designsystem.dk)
  it('renders error text between label and input', () => {
    const wrapper = mount(Input, {
      props: { label: 'Name', errorText: 'Required field', id: 'test' },
    });
    const error = wrapper.find(`.${BASE}-error`);
    const input = wrapper.find('input');
    expect(error.exists()).toBe(true);
    expect(error.text()).toBe('Required field');
    expect(error.attributes('role')).toBe('alert');
    expect(input.attributes('aria-invalid')).toBe('true');
    expect(input.classes()).toContain(`${BASE}--error`);

    // Verify order: label, error, input
    const children = wrapper.find(`.${BASE}-field`).element.children;
    const tags = Array.from(children).map(el => el.tagName.toLowerCase());
    expect(tags.indexOf('p')).toBeLessThan(tags.indexOf('input'));
  });

  it('error text replaces help text', () => {
    const wrapper = mount(Input, {
      props: { helpText: 'Help', errorText: 'Error' },
    });
    expect(wrapper.find(`.${BASE}-error`).exists()).toBe(true);
    expect(wrapper.find(`.${BASE}-hint`).exists()).toBe(false);
  });

  // aria-describedby
  it('sets aria-describedby pointing to help/error text', () => {
    const wrapper = mount(Input, {
      props: { id: 'test', helpText: 'Help' },
    });
    const input = wrapper.find('input');
    const hint = wrapper.find(`.${BASE}-hint`);
    expect(input.attributes('aria-describedby')).toBe('test-desc');
    expect(hint.attributes('id')).toBe('test-desc');
  });

  it('does not set aria-describedby without help/error text', () => {
    const wrapper = mount(Input);
    expect(
      wrapper.find('input').attributes('aria-describedby'),
    ).toBeUndefined();
  });

  // Block
  it('applies block class', () => {
    const wrapper = mount(Input, { props: { block: true } });
    expect(wrapper.find(`.${BASE}-field--block`).exists()).toBe(true);
  });

  // Rounded
  it('applies border-radius style when rounded prop is set', () => {
    const wrapper = mount(Input, { props: { rounded: 'full' } });
    expect(wrapper.find('input').attributes('style')).toContain(
      'border-radius: var(--radius-full)',
    );
  });

  it('does not apply inline border-radius when rounded is not set', () => {
    const wrapper = mount(Input);
    expect(wrapper.find('input').attributes('style')).toBeUndefined();
  });

  // Width presets
  it('applies rem-based width class', () => {
    const wrapper = mount(Input, { props: { width: 'xs' } });
    expect(wrapper.find('input').classes()).toContain(`${BASE}-width-xs`);
  });

  it('applies character-based width class', () => {
    const wrapper = mount(Input, { props: { charWidth: 4 } });
    expect(wrapper.find('input').classes()).toContain(`${BASE}-char-4`);
  });

  it('charWidth takes precedence over width', () => {
    const wrapper = mount(Input, { props: { charWidth: 8, width: 'xl' } });
    const classes = wrapper.find('input').classes();
    expect(classes).toContain(`${BASE}-char-8`);
    expect(classes).not.toContain(`${BASE}-width-xl`);
  });

  // Prefix / suffix
  it('renders prefix with wrapper', () => {
    const wrapper = mount(Input, { props: { prefix: 'kr.' } });
    const pfx = wrapper.find(`.${BASE}-prefix`);
    expect(pfx.exists()).toBe(true);
    expect(pfx.text()).toBe('kr.');
    expect(pfx.attributes('aria-hidden')).toBe('true');
    expect(wrapper.find(`.${BASE}-wrapper--prefix`).exists()).toBe(true);
  });

  it('renders suffix with wrapper', () => {
    const wrapper = mount(Input, { props: { suffix: 'kg' } });
    const sfx = wrapper.find(`.${BASE}-suffix`);
    expect(sfx.exists()).toBe(true);
    expect(sfx.text()).toBe('kg');
    expect(sfx.attributes('aria-hidden')).toBe('true');
    expect(wrapper.find(`.${BASE}-wrapper--suffix`).exists()).toBe(true);
  });

  it('does not render wrapper without prefix/suffix', () => {
    const wrapper = mount(Input);
    expect(wrapper.find(`.${BASE}-wrapper`).exists()).toBe(false);
  });

  // Events
  it('emits focus event', async () => {
    const wrapper = mount(Input);
    await wrapper.find('input').trigger('focus');
    expect(wrapper.emitted('focus')).toHaveLength(1);
  });

  it('emits blur event', async () => {
    const wrapper = mount(Input);
    await wrapper.find('input').trigger('blur');
    expect(wrapper.emitted('blur')).toHaveLength(1);
  });

  // Name and autocomplete
  it('passes name and autocomplete attributes', () => {
    const wrapper = mount(Input, {
      props: { name: 'email', autocomplete: 'email' },
    });
    const input = wrapper.find('input');
    expect(input.attributes('name')).toBe('email');
    expect(input.attributes('autocomplete')).toBe('email');
  });

  // Maxlength
  it('passes inputmode, with and without a prefix', () => {
    for (const prefix of [undefined, 'kr.']) {
      const wrapper = mount(Input, { props: { inputmode: 'numeric', prefix } });
      expect(wrapper.get('input').attributes('inputmode')).toBe('numeric');
    }
    expect(mount(Input).get('input').attributes('inputmode')).toBeUndefined();
  });

  it.each([
    ['number', 1, 10, 2],
    ['date', '2026-06-01', '2026-06-30', 7],
    ['time', '10:00', '23:00', 900],
    ['datetime-local', '2026-06-01T10:00', '2026-06-30T23:00', 'any'],
  ] as const)('passes the limits of a %s', (type, min, max, step) => {
    const wrapper = mount(Input, { props: { type, min, max, step } });
    expect(wrapper.find('input').attributes()).toMatchObject({
      type,
      min: String(min),
      max: String(max),
      step: String(step),
    });
  });

  it('emits a date and time as the browser writes it', async () => {
    const wrapper = mount(Input, { props: { type: 'datetime-local' } });
    await wrapper.find('input').setValue('2026-06-12T20:30');
    expect(wrapper.emitted('update:modelValue')).toEqual([
      ['2026-06-12T20:30'],
    ]);
  });

  it('passes maxlength attribute', () => {
    const wrapper = mount(Input, { props: { maxlength: 100 } });
    expect(wrapper.find('input').attributes('maxlength')).toBe('100');
  });

  // aria-invalid is false when no error
  it('aria-invalid is false when no error', () => {
    const wrapper = mount(Input);
    expect(wrapper.find('input').attributes('aria-invalid')).toBe('false');
  });
});

describe('Input — character count', () => {
  const band = bands[0]!.name;
  const field = (left: number, props: object = {}) =>
    mount(Input, {
      props: { modelValue: band, maxChars: band.length + left, ...props },
    });

  it.each([
    [3, '3 characters remaining'],
    [1, '1 character remaining'],
    [0, '0 characters remaining'],
    [-1, '1 character over the limit'],
    [-2, '2 characters over the limit'],
  ])('with %i left says "%s"', (left, text) => {
    const wrapper = field(left);
    const over = left < 0;
    const count = wrapper.find('.gt-input-count');
    const input = wrapper.find('input');
    expect(count.text()).toBe(text);
    expect(count.classes('gt-input-count--over')).toBe(over);
    expect(input.classes('gt-input--error')).toBe(over);
    expect(input.attributes('aria-invalid')).toBe(String(over));
  });

  it('counts an empty field, and follows the value', async () => {
    const wrapper = mount(Input, { props: { maxChars: 40 } });
    expect(wrapper.find('.gt-input-count').text()).toBe(
      '40 characters remaining',
    );
    await wrapper.setProps({ modelValue: band });
    expect(wrapper.find('.gt-input-count').text()).toBe(
      `${40 - band.length} characters remaining`,
    );
  });

  it.each([
    [2, '2 left'],
    [-2, '2 past'],
  ])('uses the texts given, with a prefix too (%i left)', (left, text) => {
    const max = band.length + left;
    const wrapper = field(left, {
      prefix: '#',
      counterText: (n: number, limit: number) => `${n} left of ${limit}`,
      overLimitText: (n: number, limit: number) => `${n} past ${limit}`,
    });
    expect(wrapper.find('.gt-input-count').text()).toMatch(
      new RegExp(`^${text}.* ${max}$`),
    );
  });

  it('counts an emoji as one character', () => {
    const wrapper = mount(Input, {
      props: { maxChars: 3, modelValue: '🎸🎸' },
    });
    expect(wrapper.find('.gt-input-count').text()).toBe(
      '1 character remaining',
    );
    expect(wrapper.find('.gt-input-count--over').exists()).toBe(false);
  });

  it('is read out when the typing pauses, not at every key', async () => {
    vi.useFakeTimers();
    try {
      const wrapper = mount(Input, { props: { maxChars: 40 } });
      const spoken = () => wrapper.find('[role="status"]').text();
      for (const modelValue of ['a', 'ab', 'abc']) {
        await wrapper.setProps({ modelValue });
        await vi.advanceTimersByTimeAsync(900);
        expect(spoken()).toBe('40 characters remaining');
      }
      await vi.advanceTimersByTimeAsync(100);
      expect(spoken()).toBe('37 characters remaining');
      expect(wrapper.find('.gt-input-count').attributes('aria-hidden')).toBe(
        'true',
      );
    } finally {
      vi.useRealTimers();
    }
  });

  it('has no counter without maxChars, and does not stop the typing', () => {
    expect(mount(Input).find('.gt-input-count').exists()).toBe(false);
    expect(field(3).find('input').attributes('maxlength')).toBeUndefined();
  });
});
