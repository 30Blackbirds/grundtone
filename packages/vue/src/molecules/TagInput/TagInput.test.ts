import { afterEach, describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import { enableAutoUnmount, mount } from '@vue/test-utils';
import { violations } from '../../../test/axe';
import { people } from '../../../../../fixtures/rockfaker';
import GTTagInput from './TagInput.vue';
import type { TagInputProps } from './types';

enableAutoUnmount(afterEach);

const suggestions = people
  .slice(0, 4)
  .map((person, i) => ({ value: `person-${i}`, label: person.fullName }));

const isCode = (code: string) =>
  /^[a-z]{2}$/.test(code) ? undefined : `${code} is not a code`;

/** The field with a v-model that works. */
function field(props: TagInputProps = {}) {
  const wrapper = mount(GTTagInput, {
    attachTo: document.body,
    props: {
      label: 'Languages',
      ...props,
      'onUpdate:modelValue': (modelValue: string[]) =>
        wrapper.setProps({ modelValue }),
    },
  });
  const input = wrapper.get<HTMLInputElement>('input[type="text"]');
  return {
    wrapper,
    input,
    values: () => wrapper.props('modelValue'),
    enter: async (text: string) => {
      await input.setValue(text);
      await input.trigger('keydown', { key: 'Enter' });
    },
    paste: (text: string) =>
      input.trigger('paste', { clipboardData: { getData: () => text } }),
    status: () => wrapper.get('[role="status"]').text(),
    error: () => wrapper.find('[role="alert"]'),
    remove: (value: string) =>
      wrapper.get<HTMLButtonElement>(`[aria-label="Remove ${value}"]`),
  };
}

describe('GTTagInput', () => {
  describe('adding', () => {
    it('adds on Enter, in order, and empties the field', async () => {
      const { enter, values, input, status } = field({ modelValue: ['sv'] });
      await enter(' da ');
      expect(values()).toEqual(['sv', 'da']);
      expect(input.element.value).toBe('');
      expect(status()).toBe('Added da');
    });

    it('adds when a comma is typed', async () => {
      const { input, values } = field();
      await input.setValue('da,');
      expect(values()).toEqual(['da']);
      expect(input.element.value).toBe('');
    });

    it('does not keep a comma that is typed alone', async () => {
      const { input, wrapper } = field();
      await input.setValue(',');
      expect(input.element.value).toBe('');
      expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    });

    it.each(['da, en', 'da\nen', 'da\r\nen\r\n', 'da\ten', 'da;;en'])(
      'splits %j when it is pasted',
      async text => {
        const { paste, values } = field();
        await paste(text);
        expect(values()).toEqual(['da', 'en']);
      },
    );

    it('leaves a paste of one value to the browser', async () => {
      const { input, values } = field();
      const event = new Event('paste', { cancelable: true });
      Object.assign(event, { clipboardData: { getData: () => 'da' } });
      input.element.dispatchEvent(event);
      expect(event.defaultPrevented).toBe(false);
      expect(values()).toEqual([]);
    });

    it('joins a paste with the text around the cursor', async () => {
      const { input, paste, values } = field();
      await input.setValue('dn');
      input.element.setSelectionRange(1, 1);
      await paste('a,e');
      expect(values()).toEqual(['da', 'en']);
    });

    it('adds what is typed when the field is left, before blur', async () => {
      const { input, wrapper, values } = field();
      input.element.focus();
      await input.setValue('da');
      input.element.blur();
      await nextTick();
      expect(values()).toEqual(['da']);
      expect(wrapper.emitted('blur')).toHaveLength(1);
    });

    it('leaves Enter in an empty field to the form', async () => {
      const { input } = field();
      const press = () => {
        const event = new KeyboardEvent('keydown', {
          key: 'Enter',
          cancelable: true,
        });
        input.element.dispatchEvent(event);
        return event.defaultPrevented;
      };
      expect(press()).toBe(false);
      await input.setValue('da');
      expect(press()).toBe(true);
    });

    it('does not add half a word from an input method', async () => {
      const { input, values } = field();
      await input.setValue('に');
      await input.trigger('keydown', { key: 'Enter', isComposing: true });
      expect(values()).toEqual([]);
    });

    it('splits on a separator of your own', async () => {
      const { paste, values } = field({ separator: /\s+/ });
      await paste('da en,sv');
      expect(values()).toEqual(['da', 'en,sv']);
    });
  });

  describe('refusing', () => {
    it('drops a value that is there already and says so', async () => {
      const { enter, wrapper, input, status, error } = field({
        modelValue: ['da'],
      });
      await enter('da');
      expect(wrapper.emitted('update:modelValue')).toBeUndefined();
      expect(input.element.value).toBe('');
      expect(status()).toBe('da is already added');
      expect(error().exists()).toBe(false);
    });

    it('keeps wrong values in the field with an error for each', async () => {
      const { paste, values, input, error } = field({ validate: isCode });
      await paste('da, danish, en, english, da');
      expect(values()).toEqual(['da', 'en']);
      expect(input.element.value).toBe('danish, english');
      expect(error().text()).toContain('danish is not a code');
      expect(error().text()).toContain('english is not a code');
      expect(input.attributes('aria-invalid')).toBe('true');
      expect(input.attributes('aria-describedby')).toBe(
        error().attributes('id'),
      );
    });

    it('lets refused values be put right one at a time', async () => {
      const { paste, input, values, enter, error } = field({
        validate: isCode,
      });
      await paste('danish, english');
      await input.setValue('da, english');
      expect(values()).toEqual([]);
      expect(error().exists()).toBe(false);
      await enter('da, en');
      expect(values()).toEqual(['da', 'en']);
    });

    it('stops at the maximum and keeps the rest', async () => {
      const { paste, values, input, error, remove } = field({ max: 2 });
      await paste('da, en, sv');
      expect(values()).toEqual(['da', 'en']);
      expect(input.element.value).toBe('sv');
      expect(error().text()).toBe('At most 2');
      await remove('da').trigger('click');
      expect(error().exists()).toBe(false);
      await input.trigger('keydown', { key: 'Enter' });
      expect(values()).toEqual(['en', 'sv']);
    });

    it('shows the error text it is given instead of its own', async () => {
      const { enter, error } = field({
        validate: isCode,
        errorText: 'Choose a language',
      });
      await enter('danish');
      expect(error().text()).toBe('Choose a language');
    });
  });

  describe('removing', () => {
    it('moves focus to the next value, then to the input', async () => {
      const { remove, values, input, status } = field({
        modelValue: ['da', 'en'],
      });
      await remove('da').trigger('click');
      expect(values()).toEqual(['en']);
      expect(status()).toBe('Removed da');
      expect(document.activeElement).toBe(remove('en').element);
      await remove('en').trigger('click');
      expect(document.activeElement).toBe(input.element);
    });

    it('removes the last on Backspace in an empty field, once per press', async () => {
      const { input, values } = field({ modelValue: ['da', 'en', 'sv'] });
      await input.setValue('x');
      await input.trigger('keydown', { key: 'Backspace' });
      expect(values()).toEqual(['da', 'en', 'sv']);
      await input.setValue('');
      await input.trigger('keydown', { key: 'Backspace' });
      await input.trigger('keydown', { key: 'Backspace', repeat: true });
      expect(values()).toEqual(['da', 'en']);
    });
  });

  describe('suggestions', () => {
    it('is a plain text field without them', () => {
      expect(field().input.attributes('role')).toBeUndefined();
    });

    it('chooses with the arrow keys and Enter', async () => {
      const { input, values, wrapper } = field({ suggestions });
      expect(input.attributes('role')).toBe('combobox');
      await input.setValue('person-');
      expect(wrapper.findAll('[role="option"]')).toHaveLength(4);
      await input.trigger('keydown', { key: 'ArrowDown' });
      await input.trigger('keydown', { key: 'ArrowDown' });
      const active = input.attributes('aria-activedescendant');
      expect(wrapper.get(`#${active}`).text()).toBe(suggestions[1]!.label);
      await input.trigger('keydown', { key: 'Enter' });
      expect(values()).toEqual(['person-1']);
      expect(input.attributes('aria-expanded')).toBe('false');
    });

    it('leaves out what is chosen, and still takes other text', async () => {
      const { input, enter, values, wrapper } = field({
        suggestions,
        modelValue: ['person-0'],
      });
      await input.setValue('person-');
      expect(wrapper.findAll('[role="option"]')).toHaveLength(3);
      await wrapper.get('[role="option"]').trigger('mousedown');
      await enter('other');
      expect(values()).toEqual(['person-0', 'person-1', 'other']);
    });

    it('closes on Escape without closing what is around it', async () => {
      const { input, wrapper } = field({ suggestions });
      let outside = 0;
      const count = () => outside++;
      document.addEventListener('keydown', count);
      await input.setValue('person-');
      await input.trigger('keydown', { key: 'Escape' });
      expect(wrapper.find('[role="listbox"]').exists()).toBe(false);
      expect(outside).toBe(0);
      await input.trigger('keydown', { key: 'Escape' });
      expect(outside).toBe(1);
      document.removeEventListener('keydown', count);
    });
  });

  it('sends each value under its name, and requires only the first', async () => {
    const { wrapper, input } = field({ name: 'lang', required: true });
    expect(input.element.required).toBe(true);
    await wrapper.setProps({ modelValue: ['da', 'en'] });
    expect(input.element.required).toBe(false);
    const sent = wrapper.findAll<HTMLInputElement>('input[name="lang"]');
    expect(sent.map(({ element }) => element.value)).toEqual(['da', 'en']);
  });

  it('cannot be changed while it is disabled', () => {
    const { input, remove } = field({ modelValue: ['da'], disabled: true });
    expect(input.element.disabled).toBe(true);
    expect(remove('da').element.disabled).toBe(true);
  });

  describe('v-model:text', () => {
    const last = (wrapper: ReturnType<typeof field>['wrapper']) =>
      wrapper.emitted<[string]>('update:text')?.at(-1)?.[0];

    it('tells what is typed, and nothing once it is a value', async () => {
      const { wrapper, input, enter } = field();
      await input.setValue('d');
      expect(last(wrapper)).toBe('d');
      await enter('da');
      expect(last(wrapper)).toBe('');
    });

    it('tells what is refused, by validate and by max', async () => {
      const { wrapper, paste, values } = field({ validate: isCode, max: 2 });
      await paste('da, english, en, sv');
      expect(values()).toEqual(['da', 'en']);
      expect(last(wrapper)).toBe('english, sv');
    });

    it('takes text from outside, and can be emptied with its error', async () => {
      const { wrapper, input, enter, error } = field({ validate: isCode });
      await enter('english');
      expect(error().exists()).toBe(true);
      await wrapper.setProps({ text: 'english' });
      expect(error().exists()).toBe(true);
      await wrapper.setProps({ text: '' });
      expect(input.element.value).toBe('');
      expect(error().exists()).toBe(false);
    });
  });

  it('puts only the remove buttons and the input in the tab order', () => {
    const { wrapper } = field({ modelValue: ['da', 'en'] });
    expect(wrapper.findAll('[tabindex="0"]')).toHaveLength(0);
  });

  it('has no accessibility violations', async () => {
    const { wrapper, input } = field({
      modelValue: ['da'],
      suggestions,
      helpText: 'Write a code',
    });
    await input.setValue('person-');
    await input.trigger('keydown', { key: 'ArrowDown' });
    expect(await violations(wrapper.element)).toEqual([]);
  });
});
