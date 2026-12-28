import { afterEach, describe, it, expect, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import AddressInput from './AddressInput.vue';
import { mountInForm } from '../../../test/form';

const BASE = 'gt-autocomplete';

describe('AddressInput', () => {
  it('renders autocomplete component', () => {
    const wrapper = mount(AddressInput);
    expect(wrapper.find(`.${BASE}`).exists()).toBe(true);
  });

  it('renders input with combobox role', () => {
    const wrapper = mount(AddressInput);
    expect(wrapper.find('input').attributes('role')).toBe('combobox');
  });

  it('renders label', () => {
    const wrapper = mount(AddressInput, {
      props: { label: 'Adresse' },
    });
    expect(wrapper.find('label').text()).toContain('Adresse');
  });

  it('renders placeholder', () => {
    const wrapper = mount(AddressInput, {
      props: { placeholder: 'Søg adresse...' },
    });
    expect(wrapper.find('input').attributes('placeholder')).toBe(
      'Søg adresse...',
    );
  });

  it('renders error text', () => {
    const wrapper = mount(AddressInput, {
      props: { errorText: 'Ugyldig adresse' },
    });
    expect(wrapper.find('[role="alert"]').text()).toBe('Ugyldig adresse');
  });

  it('renders help text', () => {
    const wrapper = mount(AddressInput, {
      props: { helpText: 'Begynd at skrive din adresse' },
    });
    expect(wrapper.text()).toContain('Begynd at skrive din adresse');
  });

  it('emits update:modelValue on input', async () => {
    const wrapper = mount(AddressInput);
    await wrapper.find('input').setValue('Vester');
    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
  });

  it('disabled state', () => {
    const wrapper = mount(AddressInput, {
      props: { disabled: true },
    });
    expect(wrapper.find('input').attributes('disabled')).toBeDefined();
  });

  it('default placeholder text', () => {
    const wrapper = mount(AddressInput);
    expect(wrapper.find('input').attributes('placeholder')).toBe(
      'Enter an address…',
    );
  });

  describe('when the lookup ends without addresses', () => {
    afterEach(() => vi.unstubAllGlobals());

    async function searchWith(fetchMock: () => Promise<unknown>, props = {}) {
      vi.stubGlobal('fetch', vi.fn(fetchMock));
      const wrapper = mount(AddressInput, {
        props: { modelValue: 'Rock', debounce: 0, ...props },
      });
      await wrapper.find('input').setValue('Rocka');
      await vi.waitFor(() => expect(fetch).toHaveBeenCalled());
      await flushPromises();
      return wrapper.find(`.${BASE}__empty`).text();
    }

    it('says that no address matches', async () => {
      const answer = async () => ({ ok: true, json: async () => [] });
      expect(await searchWith(answer)).toBe('No addresses found');
    });

    it.each([
      ['the service answers with an error', async () => ({ ok: false })],
      ['there is no connection', () => Promise.reject(new TypeError('failed'))],
    ])('does not blame the address when %s', async (_name, fetchMock) => {
      expect(await searchWith(fetchMock)).toBe(
        'Addresses cannot be looked up right now',
      );
      expect(await searchWith(fetchMock, { searchErrorText: 'Later' })).toBe(
        'Later',
      );
    });
  });

  it('sends its text with a form, under its name', () => {
    const { sent } = mountInForm(AddressInput, {
      modelValue: 'Abbey Road 3',
      name: 'address',
    });
    expect(sent()).toEqual([['address', 'Abbey Road 3']]);
  });
});
