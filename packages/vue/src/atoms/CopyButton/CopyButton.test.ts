import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bands } from '../../../../../fixtures/rockfaker';
import { violations } from '../../../test/axe';
import CopyButton from './CopyButton.vue';

const value = bands[0].name;
const other = bands[1].name;
const writeText = vi.fn<(text: string) => Promise<void>>();

function clipboard(offered: unknown) {
  Object.defineProperty(navigator, 'clipboard', {
    value: offered,
    configurable: true,
  });
}

beforeEach(() => {
  vi.useFakeTimers();
  writeText.mockReset().mockResolvedValue();
  clipboard({ writeText });
});
afterEach(() => vi.useRealTimers());

function mountButton(props: Record<string, unknown> = {}, attrs = {}) {
  const wrapper = mount(CopyButton, {
    props: { value, ...props },
    attrs,
    attachTo: document.body,
  });
  const button = wrapper.get('button');
  const click = async () => {
    await button.trigger('click');
    await flushPromises();
  };
  return { wrapper, button, click, status: wrapper.get('[role="status"]') };
}

describe('GTCopyButton', () => {
  it('copies the value and says so for two seconds', async () => {
    const { wrapper, button, click, status } = mountButton();
    expect(button.text()).toBe('Copy');
    expect(status.text()).toBe('');

    await click();
    expect(writeText).toHaveBeenCalledWith(value);
    expect(button.text()).toBe('Copied');
    expect(status.text()).toBe('Copied');
    expect(wrapper.emitted('copied')).toEqual([[value]]);

    await vi.advanceTimersByTimeAsync(1999);
    expect(button.text()).toBe('Copied');
    await vi.advanceTimersByTimeAsync(1);
    expect(button.text()).toBe('Copy');
    expect(status.text()).toBe('');
  });

  it('gives a second copy its own two seconds', async () => {
    const { button, click } = mountButton();
    await click();
    await vi.advanceTimersByTimeAsync(1500);
    await click();
    await vi.advanceTimersByTimeAsync(1500);
    expect(button.text()).toBe('Copied');
  });

  it.each([
    ['refuses', { writeText: () => Promise.reject(new Error('denied')) }],
    ['has no clipboard', undefined],
  ])('says so when the browser %s', async (_, offered) => {
    clipboard(offered);
    const { wrapper, button, click, status } = mountButton();
    await click();
    expect(button.text()).toBe('Could not copy');
    expect(status.text()).toBe('Could not copy');
    expect(wrapper.emitted('failed')).toEqual([[value]]);
    expect(wrapper.emitted('copied')).toBeUndefined();
  });

  it('never says "Copied" about a value that was not copied', async () => {
    const { wrapper, button, click } = mountButton();
    await click();
    await wrapper.setProps({ value: other });
    expect(button.text()).toBe('Copy');

    // The value changes while the browser is still at it.
    let done = () => {};
    writeText.mockReturnValue(new Promise(resolve => (done = resolve)));
    await button.trigger('click');
    await wrapper.setProps({ value });
    done();
    await flushPromises();
    expect(button.text()).toBe('Copy');
    expect(wrapper.emitted('copied')!.at(-1)).toEqual([other]);
  });

  it('takes its texts, style and attributes from outside', async () => {
    const { button, click } = mountButton(
      {
        copyText: 'Kopiér',
        copiedText: 'Kopieret',
        variant: 'primary',
        size: 'sm',
      },
      { id: 'copy', class: 'mine' },
    );
    expect(button.text()).toBe('Kopiér');
    expect(button.attributes('id')).toBe('copy');
    expect(button.classes()).toEqual(
      expect.arrayContaining(['mine', 'gt-btn--primary', 'gt-btn--sm']),
    );
    await click();
    expect(button.text()).toBe('Kopieret');
  });

  it('does not submit the form around it', () => {
    expect(mountButton().button.attributes('type')).toBe('button');
  });

  it('can be given focus', () => {
    const { wrapper, button } = mountButton();
    wrapper.vm.focus();
    expect(document.activeElement).toBe(button.element);
  });

  it('breaks no axe rule', async () => {
    vi.useRealTimers();
    expect(await violations(mountButton().wrapper.element)).toEqual([]);
  });
});
