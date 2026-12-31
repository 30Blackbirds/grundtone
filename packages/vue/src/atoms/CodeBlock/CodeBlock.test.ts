import { describe, it, expect, vi, beforeEach } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import CodeBlock from './CodeBlock.vue';

const BASE = 'gt-code-block';
const writeText = vi.fn(() => Promise.resolve());
vi.stubGlobal('navigator', { clipboard: { writeText } });

function mountCode(props: Record<string, unknown> = {}) {
  return mount(CodeBlock, {
    props: { code: 'npm install @grundtone/vue', ...props },
  });
}

describe('CodeBlock', () => {
  beforeEach(() => writeText.mockReset());

  it('renders the code', () => {
    expect(mountCode().find(`.${BASE}__code`).text()).toContain(
      'npm install @grundtone/vue',
    );
  });

  it('can be scrolled with the keyboard', () => {
    expect(mountCode().find('pre').attributes('tabindex')).toBe('0');
  });

  it('shows the label / language in the header', () => {
    expect(mountCode({ label: 'Install' }).find(`.${BASE}__label`).text()).toBe(
      'Install',
    );
    expect(mountCode({ language: 'bash' }).find(`.${BASE}__label`).text()).toBe(
      'bash',
    );
  });

  it('renders a copy button by default and copies the code', async () => {
    const wrapper = mountCode({ code: 'sk_live_x' });
    const btn = wrapper.find(`.${BASE}__copy`);
    expect(btn.exists()).toBe(true);
    await btn.trigger('click');
    await flushPromises();
    expect(writeText).toHaveBeenCalledWith('sk_live_x');
    expect(btn.text()).toContain('Copied');
  });

  it('says so when the browser refuses the clipboard', async () => {
    writeText.mockRejectedValueOnce(new Error('denied'));
    const btn = mountCode().find(`.${BASE}__copy`);
    await btn.trigger('click');
    await flushPromises();
    expect(btn.text()).toBe('Could not copy');
    expect(btn.attributes('aria-label')).toBe('Could not copy');
  });

  it('hides the copy button when copyable is false', () => {
    expect(mountCode({ copyable: false }).find(`.${BASE}__copy`).exists()).toBe(
      false,
    );
  });

  it('omits the header entirely when nothing to show', () => {
    // no label, no language, not copyable → no header
    expect(
      mountCode({ copyable: false }).find(`.${BASE}__header`).exists(),
    ).toBe(false);
  });

  it('tells whether the code was copied', async () => {
    const wrapper = mountCode({ code: 'one' });
    await wrapper.find(`.${BASE}__copy`).trigger('click');
    await flushPromises();
    expect(wrapper.emitted('copied')).toEqual([['one']]);
    expect(wrapper.emitted('failed')).toBeUndefined();

    writeText.mockRejectedValueOnce(new Error('denied'));
    await wrapper.find(`.${BASE}__copy`).trigger('click');
    await flushPromises();
    expect(wrapper.emitted('copied')).toHaveLength(1);
    expect(wrapper.emitted('failed')).toEqual([['one']]);
  });
});
