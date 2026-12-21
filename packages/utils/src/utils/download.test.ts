// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { downloadBlob } from './download';

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('downloadBlob', () => {
  it('clicks an anchor with the filename and revokes the URL afterwards', () => {
    vi.useFakeTimers();
    const create = vi.fn(() => 'blob:fake');
    const revoke = vi.fn();
    Object.assign(URL, { createObjectURL: create, revokeObjectURL: revoke });
    let clicked: HTMLAnchorElement | undefined;
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      clicked = this;
      expect(document.body.contains(this)).toBe(true);
    });

    const blob = new Blob(['a,b'], { type: 'text/csv' });
    expect(downloadBlob(blob, 'export.csv')).toBe(true);

    expect(create).toHaveBeenCalledWith(blob);
    expect(clicked?.download).toBe('export.csv');
    expect(clicked?.getAttribute('href')).toBe('blob:fake');
    expect(document.body.contains(clicked!)).toBe(false);
    expect(revoke).not.toHaveBeenCalled();
    vi.runAllTimers();
    expect(revoke).toHaveBeenCalledWith('blob:fake');
  });

  it('is a no-op without a document', () => {
    vi.stubGlobal('document', undefined);
    expect(downloadBlob(new Blob(['x']), 'x.txt')).toBe(false);
  });
});
