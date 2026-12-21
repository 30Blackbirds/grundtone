import { describe, expect, it, vi } from 'vitest';

const downloadBlob = vi.hoisted(() => vi.fn(() => true));
vi.mock('@grundtone/utils', async importOriginal => ({
  ...(await importOriginal<object>()),
  downloadBlob,
}));

import { useDownload } from './useDownload';

describe('useDownload', () => {
  it('delegates to downloadBlob', () => {
    const blob = new Blob(['x']);
    expect(useDownload().download(blob, 'x.txt')).toBe(true);
    expect(downloadBlob).toHaveBeenCalledWith(blob, 'x.txt');
  });
});
