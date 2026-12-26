import { flushPromises, mount } from '@vue/test-utils';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { bands } from '../../../../../fixtures/rockfaker';
import { violations } from '../../../test/axe';
import CopyBox from './CopyBox.vue';

const value = bands[0].name;
const other = bands[1].name;
const writeText = vi.fn<(text: string) => Promise<void>>();
Object.defineProperty(navigator, 'clipboard', {
  value: { writeText },
  configurable: true,
});

beforeEach(() => {
  writeText.mockReset().mockResolvedValue();
  getSelection()?.removeAllRanges();
});

function mountBox(props: Record<string, unknown> = {}) {
  const wrapper = mount(CopyBox, {
    props: { value, ...props },
    attachTo: document.body,
  });
  const click = async () => {
    await wrapper.get('button').trigger('click');
    await flushPromises();
  };
  return { wrapper, click };
}

describe('GTCopyBox', () => {
  it('shows the heading, the value and the hint', () => {
    const { wrapper } = mountBox({ heading: 'New key', hint: 'Keep it' });
    expect(wrapper.get('.gt-copy-box__heading').text()).toBe('New key');
    expect(wrapper.get('.gt-copy-box__value').text()).toBe(value);
    expect(wrapper.get('.gt-copy-box__hint').text()).toBe('Keep it');
  });

  it('describes the button with the heading, when there is one', () => {
    const { wrapper } = mountBox({ heading: 'New key' });
    const id = wrapper.get('button').attributes('aria-describedby');
    expect(document.getElementById(id!)?.textContent).toBe('New key');

    const bare = mountBox().wrapper;
    expect(bare.get('button').attributes('aria-describedby')).toBeUndefined();
    expect(bare.find('.gt-copy-box__heading').exists()).toBe(false);
    expect(bare.find('.gt-copy-box__hint').exists()).toBe(false);
  });

  it('copies the value', async () => {
    const { wrapper, click } = mountBox();
    await click();
    expect(writeText).toHaveBeenCalledWith(value);
    expect(wrapper.get('button').text()).toBe('Copied');
    expect(wrapper.emitted('copied')).toEqual([[value]]);
    expect(wrapper.find('.gt-copy-box__failed').exists()).toBe(false);
  });

  it('selects the value and says what to do when the browser refuses', async () => {
    writeText.mockRejectedValueOnce(new Error('denied'));
    const { wrapper, click } = mountBox();
    await click();
    expect(wrapper.get('button').text()).toBe('Could not copy');
    expect(wrapper.get('.gt-copy-box__failed').text()).toBe(
      'The text is selected. Copy it from there.',
    );
    expect(getSelection()?.toString()).toBe(value);
    expect(wrapper.emitted('failed')).toEqual([[value]]);

    await click();
    expect(wrapper.find('.gt-copy-box__failed').exists()).toBe(false);
  });

  it('starts over with a new value', async () => {
    writeText.mockRejectedValueOnce(new Error('denied'));
    const { wrapper, click } = mountBox();
    await click();
    await wrapper.setProps({ value: other });
    expect(wrapper.find('.gt-copy-box__failed').exists()).toBe(false);
    expect(wrapper.get('button').text()).toBe('Copy');
  });

  it('takes all texts from outside', async () => {
    writeText.mockRejectedValueOnce(new Error('denied'));
    const { wrapper, click } = mountBox({
      copyText: 'Kopiér',
      copiedText: 'Kopieret',
      failedText: 'Kunne ikke kopiere',
      failedHint: 'Teksten er markeret',
    });
    const button = wrapper.get('button');
    expect(button.text()).toBe('Kopiér');
    await click();
    expect(button.text()).toBe('Kunne ikke kopiere');
    expect(wrapper.text()).toContain('Teksten er markeret');
    await click();
    expect(button.text()).toBe('Kopieret');
  });

  it('can be given focus', () => {
    const { wrapper } = mountBox();
    wrapper.vm.focus();
    expect(document.activeElement).toBe(wrapper.get('button').element);
  });

  it('breaks no axe rule', async () => {
    const { wrapper } = mountBox({ heading: 'New key', hint: 'Keep it' });
    expect(await violations(wrapper.element)).toEqual([]);
  });
});
