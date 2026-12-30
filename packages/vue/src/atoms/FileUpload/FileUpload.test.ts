import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import FileUpload from './FileUpload.vue';

const BASE = 'gt-file-upload';
const stubs = { GTIcon: true };

function mountUpload(props = {}) {
  return mount(FileUpload, { props, global: { stubs } });
}

describe('FileUpload', () => {
  it('renders dropzone', () => {
    const wrapper = mountUpload();
    expect(wrapper.find(`.${BASE}__dropzone`).exists()).toBe(true);
  });

  it('renders hidden file input', () => {
    const wrapper = mountUpload();
    const input = wrapper.find('input[type="file"]');
    expect(input.exists()).toBe(true);
  });

  it('renders label', () => {
    const wrapper = mountUpload({ label: 'Vedhæft fil' });
    expect(wrapper.find('.gt-input-label').text()).toBe('Vedhæft fil');
  });

  it('renders help text', () => {
    const wrapper = mountUpload({ helpText: 'PDF eller billeder' });
    expect(wrapper.find('.gt-input-hint').text()).toBe('PDF eller billeder');
  });

  it('renders error text', () => {
    const wrapper = mountUpload({ errorText: 'Fil er påkrævet' });
    const error = wrapper.find('.gt-input-error');
    expect(error.text()).toBe('Fil er påkrævet');
    expect(error.attributes('role')).toBe('alert');
  });

  it('applies error class on dropzone', () => {
    const wrapper = mountUpload({ errorText: 'Error' });
    expect(wrapper.find(`.${BASE}__dropzone`).classes()).toContain(
      `${BASE}__dropzone--error`,
    );
  });

  it('applies disabled class', () => {
    const wrapper = mountUpload({ disabled: true });
    expect(wrapper.find(`.${BASE}__dropzone`).classes()).toContain(
      `${BASE}__dropzone--disabled`,
    );
  });

  it('sets accept attribute', () => {
    const wrapper = mountUpload({ accept: 'image/*,.pdf' });
    expect(wrapper.find('input[type="file"]').attributes('accept')).toBe(
      'image/*,.pdf',
    );
  });

  it('sets multiple attribute', () => {
    const wrapper = mountUpload({ multiple: true });
    expect(
      wrapper.find('input[type="file"]').attributes('multiple'),
    ).toBeDefined();
  });

  it('no file list initially', () => {
    const wrapper = mountUpload();
    expect(wrapper.find(`.${BASE}__files`).exists()).toBe(false);
  });

  it('shows drop text', () => {
    const wrapper = mountUpload();
    expect(wrapper.find(`.${BASE}__text`).text()).toContain('Drag files');
  });

  it('shows max size hint', () => {
    const wrapper = mountUpload({ maxSize: 2 * 1024 * 1024 });
    expect(wrapper.find(`.${BASE}__hint`).text()).toContain('2.0 MB');
  });

  it('formats sizes with the locale prop', async () => {
    const wrapper = mountUpload({ maxSize: 1536, locale: 'en-GB' });
    expect(wrapper.find(`.${BASE}__hint`).text()).toContain('1.5 KB');

    const input = wrapper.find('input[type="file"]');
    const pick = async (size: number) => {
      Object.defineProperty(input.element, 'files', {
        value: [new File([new Uint8Array(size)], 'a.bin')],
        configurable: true,
      });
      await input.trigger('change');
    };
    await pick(1126);
    expect(wrapper.find(`.${BASE}__filesize`).text()).toBe('1.1 KB');
    await pick(2048);
    expect(wrapper.emitted('error')?.[0]?.[0]).toContain('1.5 KB');
  });
});

describe('FileUpload per-file progress', () => {
  const UPLOADS = [
    { id: 1, name: 'a.jpg', progress: 0.456 },
    { id: 'b', name: 'b.pdf', progress: 1 },
    { id: 3, name: 'c.png', progress: 0.2, error: 'Netværksfejl' },
  ];

  it('renders nothing new without uploads (backward compatible)', () => {
    const wrapper = mountUpload();
    expect(wrapper.find(`.${BASE}__uploads`).exists()).toBe(false);
    expect(wrapper.find('[role="progressbar"]').exists()).toBe(false);
  });

  it('renders one row per upload with a named progressbar', () => {
    const wrapper = mountUpload({ uploads: UPLOADS });
    const rows = wrapper.findAll(`.${BASE}__upload`);
    expect(rows).toHaveLength(3);
    const bar = rows[0]!.find('[role="progressbar"]');
    expect(bar.attributes('aria-valuenow')).toBe('46');
    expect(bar.attributes('aria-valuemin')).toBe('0');
    expect(bar.attributes('aria-valuemax')).toBe('100');
    expect(bar.attributes('aria-label')).toBe('Uploading a.jpg');
    const status = rows[0]!.find(`.${BASE}__upload-status`);
    expect(status.text()).toBe('46 %');
    expect(status.attributes('aria-hidden')).toBe('true');
  });

  it('shows the done text at 100 %', () => {
    const wrapper = mountUpload({ uploads: UPLOADS });
    const row = wrapper.findAll(`.${BASE}__upload`)[1]!;
    expect(row.find(`.${BASE}__upload-status`).text()).toBe('Done');
    expect(row.find('.gt-meter__fill').attributes('style')).toContain(
      'var(--color-success)',
    );
  });

  it('clamps progress outside 0..1 and survives NaN', () => {
    const wrapper = mountUpload({
      uploads: [
        { id: 1, name: 'x', progress: 3 },
        { id: 2, name: 'y', progress: -1 },
        { id: 3, name: 'z', progress: Number.NaN },
      ],
    });
    const now = wrapper
      .findAll('[role="progressbar"]')
      .map(b => b.attributes('aria-valuenow'));
    expect(now).toEqual(['100', '0', '0']);
  });

  it('shows the error as an alert with a retry button that emits the id', async () => {
    const wrapper = mountUpload({ uploads: UPLOADS });
    const row = wrapper.findAll(`.${BASE}__upload`)[2]!;
    expect(row.classes()).toContain(`${BASE}__upload--error`);
    const err = row.find(`.${BASE}__upload-error`);
    expect(err.text()).toBe('Netværksfejl');
    expect(err.attributes('role')).toBe('alert');
    expect(row.find(`.${BASE}__upload-status`).exists()).toBe(false);
    const retry = row.find(`.${BASE}__retry`);
    expect(retry.attributes('type')).toBe('button');
    expect(retry.text()).toBe('Retry: c.png');
    expect(retry.find('.sr-only').text()).toBe(': c.png');
    await retry.trigger('click');
    expect(wrapper.emitted('retry')).toEqual([[3]]);
    expect(wrapper.findAll(`.${BASE}__retry`)).toHaveLength(1);
  });

  const failed = (retryable?: boolean) => [
    { id: 3, name: 'c.png', progress: 0.2, error: 'Too large', retryable },
  ];

  it('leaves the retry button out only when retryable is false', async () => {
    const wrapper = mountUpload({ uploads: failed(false) });
    expect(wrapper.find(`.${BASE}__retry`).exists()).toBe(false);
    expect(wrapper.find(`.${BASE}__upload-error`).text()).toBe('Too large');
    await wrapper.setProps({ uploads: failed(true) });
    expect(wrapper.find(`.${BASE}__retry`).exists()).toBe(true);
    await wrapper.setProps({ uploads: failed() });
    expect(wrapper.find(`.${BASE}__retry`).exists()).toBe(true);
  });

  it.each([
    ['fails for good', failed(false)],
    ['starts again', [{ id: 3, name: 'c.png', progress: 0.3 }]],
  ])('moves focus from retry to the row when it %s', async (_, uploads) => {
    const wrapper = mount(FileUpload, {
      props: { uploads: failed() },
      attachTo: document.body,
    });
    const retry = wrapper.find<HTMLElement>(`.${BASE}__retry`).element;
    retry.focus();
    await wrapper.setProps({ uploads });
    expect(retry.isConnected).toBe(false);
    expect(document.activeElement).toBe(
      wrapper.find(`.${BASE}__upload`).element,
    );
    wrapper.unmount();
  });

  it('leaves focus alone while the retry button stays', async () => {
    const wrapper = mount(FileUpload, {
      props: { uploads: failed() },
      attachTo: document.body,
    });
    const retry = wrapper.find<HTMLElement>(`.${BASE}__retry`).element;
    retry.focus();
    await wrapper.setProps({ uploads: failed(true) });
    expect(document.activeElement).toBe(retry);
    wrapper.unmount();
  });

  it('takes overridden labels', () => {
    const wrapper = mountUpload({
      uploads: UPLOADS,
      uploadProgressLabel: (n: string) => `Uploading ${n}`,
      uploadDoneLabel: 'Done',
      retryLabel: 'Retry',
    });
    const rows = wrapper.findAll(`.${BASE}__upload`);
    expect(rows[0]!.find('[role="progressbar"]').attributes('aria-label')).toBe(
      'Uploading a.jpg',
    );
    expect(rows[1]!.find(`.${BASE}__upload-status`).text()).toBe('Done');
    expect(rows[2]!.find(`.${BASE}__retry`).text()).toBe('Retry: c.png');
  });
});

describe('FileUpload change', () => {
  const file = (name: string, size = 1) =>
    new File([new Uint8Array(size)], name);
  const drop = (wrapper: ReturnType<typeof mountUpload>, ...files: File[]) =>
    wrapper
      .find(`.${BASE}__dropzone`)
      .trigger('drop', { dataTransfer: { files } });

  it('is not emitted when every file is refused', async () => {
    const wrapper = mountUpload({ maxSize: 10, multiple: true });
    await drop(wrapper, file('big.png', 20));
    expect(wrapper.emitted('error')).toHaveLength(1);
    expect(wrapper.emitted('change')).toBeUndefined();

    const small = file('small.png');
    await drop(wrapper, file('big.png', 20), small);
    expect(wrapper.emitted('change')).toEqual([[[small]]]);
  });

  it('carries every listed file without uploads', async () => {
    const wrapper = mountUpload({ multiple: true });
    const [a, b] = [file('a.png'), file('b.png')];
    await drop(wrapper, a);
    await drop(wrapper, b);
    expect(wrapper.emitted('change')).toEqual([[[a]], [[a, b]]]);
  });

  it('carries only the new files with uploads, and lists none itself', async () => {
    const wrapper = mountUpload({ multiple: true, uploads: [] });
    const [a, b] = [file('a.png'), file('b.png')];
    await drop(wrapper, a);
    await drop(wrapper, b);
    expect(wrapper.emitted('change')).toEqual([[[a]], [[b]]]);
    expect(wrapper.find(`.${BASE}__files`).exists()).toBe(false);
  });

  it('carries one file with uploads and without multiple', async () => {
    const wrapper = mountUpload({ uploads: [] });
    const [a, b] = [file('a.png'), file('b.png')];
    await drop(wrapper, a, b);
    expect(wrapper.emitted('change')).toEqual([[[b]]]);
  });

  it('is not required any more once there is an upload', async () => {
    const wrapper = mountUpload({ required: true, uploads: [] });
    const input = wrapper.find('input');
    expect(input.attributes('required')).toBeDefined();
    await wrapper.setProps({ uploads: [{ id: 1, name: 'a', progress: 0 }] });
    expect(input.attributes('required')).toBeUndefined();
  });
});

describe('FileUpload drag and drop', () => {
  const fileDrag = { types: ['Files'], files: [], dropEffect: 'none' };

  it('highlights for a file drag and keeps it over child elements', async () => {
    const wrapper = mountUpload();
    const zone = wrapper.find(`.${BASE}__dropzone`);
    await zone.trigger('dragenter', { dataTransfer: fileDrag });
    await zone.trigger('dragenter', { dataTransfer: fileDrag });
    await zone.trigger('dragleave');
    expect(zone.classes()).toContain(`${BASE}__dropzone--dragover`);
    await zone.trigger('dragleave');
    expect(zone.classes()).not.toContain(`${BASE}__dropzone--dragover`);
  });

  it('ignores drags without files, such as media tiles', async () => {
    const wrapper = mountUpload();
    const zone = wrapper.find(`.${BASE}__dropzone`);
    await zone.trigger('dragenter', {
      dataTransfer: { types: ['application/x-grundtone-media'] },
    });
    expect(zone.classes()).not.toContain(`${BASE}__dropzone--dragover`);
  });

  it('lists dropped files with their size in the default locale', async () => {
    const wrapper = mountUpload();
    const file = new File([new Uint8Array(1536)], 'a.pdf');
    await wrapper
      .find(`.${BASE}__dropzone`)
      .trigger('drop', { dataTransfer: { files: [file] } });
    expect(wrapper.find(`.${BASE}__filesize`).text()).toBe('1.5 KB');
    expect(wrapper.emitted('change')![0]![0]).toEqual([file]);
  });

  it('formats the max-size error with the shared byte formatter', async () => {
    const wrapper = mountUpload({ maxSize: 1024 });
    const file = new File([new Uint8Array(2048)], 'big.png');
    await wrapper
      .find(`.${BASE}__dropzone`)
      .trigger('drop', { dataTransfer: { files: [file] } });
    expect(wrapper.emitted('error')![0]![0]).toBe(
      'big.png is too large (max 1.0 KB)',
    );
  });

  describe('texts', () => {
    it('keeps the English drop text and size line by default', () => {
      const wrapper = mountUpload({ maxSize: 1024 });
      expect(wrapper.find(`.${BASE}__text`).text()).toBe(
        'Drag files here or click to browse',
      );
      expect(wrapper.find(`.${BASE}__hint`).text()).toBe('Max 1.0 KB');
    });

    it('takes the drop text and browse action as props', () => {
      const wrapper = mountUpload({
        dropText: 'Drop files here or',
        browseText: 'click to choose',
      });
      const text = wrapper.find(`.${BASE}__text`);
      expect(text.text()).toBe('Drop files here or click to choose');
      expect(text.find('span').text()).toBe('click to choose');
    });

    it('replaces the drop text with the drop-text slot', () => {
      const wrapper = mount(FileUpload, {
        global: { stubs },
        slots: { 'drop-text': '<b class="own">Own text</b>' },
      });
      expect(wrapper.find(`.${BASE}__text .own`).text()).toBe('Own text');
      expect(wrapper.find(`.${BASE}__text span`).exists()).toBe(false);
    });

    it('formats the size line with maxSizeLabel', () => {
      const wrapper = mountUpload({
        maxSize: 2048,
        accept: 'image/*',
        maxSizeLabel: (size: string) => `Max ${size}`,
      });
      expect(wrapper.find(`.${BASE}__hint`).text()).toBe('Max 2.0 KB · Images');
    });

    it('names the accepted types, or uses acceptLabel', async () => {
      const accept = 'image/png,image/webp,.pdf';
      const wrapper = mountUpload({ accept });
      const hint = wrapper.find(`.${BASE}__hint`);
      expect(hint.text()).toBe('PNG, WebP, PDF');
      expect(wrapper.find('input').attributes('accept')).toBe(accept);
      await wrapper.setProps({ acceptLabel: (a: string) => `Only ${a}` });
      expect(hint.text()).toBe(`Only ${accept}`);
    });

    it('builds the too-large error with tooLargeMessage', async () => {
      const wrapper = mountUpload({
        maxSize: 1024,
        tooLargeMessage: (name: string, size: string) =>
          `${name} is too large (max ${size})`,
      });
      const file = new File([new Uint8Array(2048)], 'big.png');
      await wrapper
        .find(`.${BASE}__dropzone`)
        .trigger('drop', { dataTransfer: { files: [file] } });
      expect(wrapper.emitted('error')![0]![0]).toBe(
        'big.png is too large (max 1.0 KB)',
      );
    });
  });
});

describe('FileUpload with compact', () => {
  const compact = (props = {}, attrs = {}) =>
    mount(FileUpload, {
      props: { compact: true, ...props },
      attrs,
      global: { stubs },
      attachTo: document.body,
    });
  /** The text of the elements that aria-labelledby points at. */
  const named = (w: ReturnType<typeof compact>) =>
    w
      .get('input')
      .attributes('aria-labelledby')!
      .split(' ')
      .map(id => {
        const el = document.getElementById(id)!;
        return el.getAttribute('aria-label') ?? el.textContent!.trim();
      })
      .join(' ');

  it('has a button in place of the drop zone', () => {
    const w = compact({ label: 'Logo', helpText: 'PNG', errorText: 'Missing' });
    expect(w.find(`.${BASE}__dropzone`).exists()).toBe(false);
    expect(w.get(`.${BASE}__button`).text()).toBe('Choose file');
    expect(w.get('.gt-input-label').text()).toBe('Logo');
    expect(w.get('.gt-input-error').text()).toBe('Missing');
    expect(w.get(`.${BASE}__button`).classes()).toContain(
      `${BASE}__button--error`,
    );
    w.unmount();
  });

  it('is named by the label and the text on the button', () => {
    const withLabel = compact({ label: 'Logo', buttonText: 'Choose picture' });
    expect(named(withLabel)).toBe('Logo Choose picture');
    withLabel.unmount();
    const withAttr = compact({}, { 'aria-label': 'Photo' });
    expect(named(withAttr)).toBe('Photo Choose file');
    withAttr.unmount();
    const alone = compact();
    expect(named(alone)).toBe('Choose file');
    alone.unmount();
  });

  it('passes the same attributes to the input as the drop zone', () => {
    const props = { accept: 'image/*', multiple: true, required: true };
    const attributes = (isCompact: boolean) => {
      const w = compact({ ...props, id: 'x', compact: isCompact });
      const {
        class: _,
        'aria-labelledby': __,
        ...rest
      } = w.get('input').attributes();
      w.unmount();
      return rest;
    };
    expect(attributes(true)).toEqual(attributes(false));
  });

  it('lists the chosen files, or shows the uploads', async () => {
    const w = compact();
    const file = new File(['x'], 'harbour.jpg');
    Object.defineProperty(w.get('input').element, 'files', { value: [file] });
    await w.get('input').trigger('change');
    expect(w.emitted('change')).toEqual([[[file]]]);
    expect(w.findAll(`.${BASE}__file`)).toHaveLength(1);
    await w.setProps({ uploads: [{ id: 1, name: 'a.jpg', progress: 0.5 }] });
    expect(w.findAll(`.${BASE}__file`)).toHaveLength(0);
    expect(w.findAll(`.${BASE}__upload`)).toHaveLength(1);
    w.unmount();
  });
});
