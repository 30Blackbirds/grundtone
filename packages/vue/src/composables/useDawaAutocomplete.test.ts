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

  /** A request that answers when told to, and fails when it is cancelled. */
  function openRequest() {
    let answer!: (items: unknown[]) => void;
    fetchMock.mockImplementationOnce(
      (_url: string, { signal }: { signal: AbortSignal }) =>
        new Promise((resolve, reject) => {
          answer = items => resolve({ ok: true, json: async () => items });
          signal.addEventListener('abort', () =>
            reject(new DOMException('cancelled', 'AbortError')),
          );
        }),
    );
    return (items: unknown[]) => answer(items);
  }

  async function type(
    dawa: ReturnType<typeof useDawaAutocomplete>,
    text: string,
  ) {
    dawa.search(text);
    await nextTick();
    await vi.advanceTimersByTimeAsync(250);
  }

  it('keeps loading when a newer search replaces an older one', async () => {
    const scope = effectScope();
    const dawa = scope.run(() => useDawaAutocomplete())!;
    openRequest();
    const answer = openRequest();
    await type(dawa, 'Rock');
    await type(dawa, 'Rocka');
    expect(dawa.loading.value).toBe(true);
    answer([]);
    await vi.advanceTimersByTimeAsync(0);
    expect(dawa.loading.value).toBe(false);
    expect(dawa.error.value).toBeNull();
    scope.stop();
  });

  it('ignores an answer that comes after the field is cleared', async () => {
    const scope = effectScope();
    const dawa = scope.run(() => useDawaAutocomplete())!;
    const answer = openRequest();
    await type(dawa, 'Rock');
    dawa.clear();
    await nextTick();
    answer([
      { tekst: 'Rock', forslagstekst: 'Rock', type: 'vejnavn', data: {} },
    ]);
    await vi.advanceTimersByTimeAsync(0);
    expect(dawa.results.value).toEqual([]);
    expect(dawa.loading.value).toBe(false);
    scope.stop();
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
