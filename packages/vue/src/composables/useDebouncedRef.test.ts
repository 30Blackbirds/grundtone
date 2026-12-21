import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { effectScope, nextTick, ref } from 'vue';
import { useDebouncedRef } from './useDebouncedRef';

describe('useDebouncedRef', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('starts with the source value', () => {
    const source = ref('a');
    expect(useDebouncedRef(source, 200).value).toBe('a');
  });

  it('follows the source only after the delay since the last change', async () => {
    const source = ref('');
    const settled = useDebouncedRef(source, 200);

    source.value = 'r';
    await nextTick();
    vi.advanceTimersByTime(150);
    source.value = 'ro';
    await nextTick();
    vi.advanceTimersByTime(150);
    expect(settled.value).toBe('');

    vi.advanceTimersByTime(50);
    expect(settled.value).toBe('ro');
  });

  it('follows at once with a delay of 0', async () => {
    const source = ref(1);
    const settled = useDebouncedRef(source, 0);
    source.value = 2;
    await nextTick();
    expect(settled.value).toBe(2);
  });

  it('accepts a getter', async () => {
    const source = ref(2);
    const settled = useDebouncedRef(() => source.value * 2, 100);
    source.value = 5;
    await nextTick();
    vi.advanceTimersByTime(100);
    expect(settled.value).toBe(10);
  });

  it('drops a pending update when its scope is disposed', async () => {
    const source = ref('a');
    const scope = effectScope();
    const settled = scope.run(() => useDebouncedRef(source, 100))!;
    source.value = 'b';
    await nextTick();
    scope.stop();
    vi.advanceTimersByTime(500);
    expect(settled.value).toBe('a');
  });
});
