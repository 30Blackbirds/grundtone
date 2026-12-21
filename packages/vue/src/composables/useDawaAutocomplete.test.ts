import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { effectScope, nextTick } from 'vue';
import { useDawaAutocomplete } from './useDawaAutocomplete';

describe('useDawaAutocomplete', () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.useFakeTimers();
    fetchMock.mockReset();
    fetchMock.mockResolvedValue({ ok: true, json: async () => [] });
    vi.stubGlobal('fetch', fetchMock);
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('searches once after a pause in typing', async () => {
    const scope = effectScope();
    const dawa = scope.run(() => useDawaAutocomplete({ debounce: 200 }))!;
    dawa.search('Rock');
    await nextTick();
    dawa.search('Rocka');
    await nextTick();
    vi.advanceTimersByTime(199);
    expect(fetchMock).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    scope.stop();
  });

  it('drops a pending search when its scope is disposed', async () => {
    const scope = effectScope();
    const dawa = scope.run(() => useDawaAutocomplete({ debounce: 200 }))!;
    dawa.search('Rock');
    await nextTick();
    scope.stop();
    vi.advanceTimersByTime(500);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('does not search below minChars', async () => {
    const scope = effectScope();
    const dawa = scope.run(() => useDawaAutocomplete({ minChars: 3 }))!;
    dawa.search('Ro');
    await nextTick();
    vi.advanceTimersByTime(1000);
    expect(fetchMock).not.toHaveBeenCalled();
    scope.stop();
  });
});
