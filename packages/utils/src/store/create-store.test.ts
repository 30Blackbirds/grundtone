// @vitest-environment jsdom
import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import { createFakeMatchMedia } from '../test/fakes';
import { testStoreContract, withoutBrowser } from '../test/store-contract';
import { createStore } from './create-store';
import type { Store, WritableStore } from './types';

// The shape every browser store has: read on demand, listen while subscribed.
testStoreContract('createStore with a source', () => {
  const media = createFakeMatchMedia();
  let matches = false;
  return {
    async create({ signal }) {
      const fresh = await import('./create-store');
      const query = media.matchMedia('(min-width: 1px)');
      return fresh.createStore<boolean>(
        false,
        set => {
          const onChange = () => set(query.matches);
          query.addEventListener('change', onChange);
          return () => query.removeEventListener('change', onChange);
        },
        { signal, ssrValue: true, read: () => query.matches },
      );
    },
    change: () => media.dispatch((matches = !matches)),
    repeat: () => media.dispatch(matches),
    sourceListeners: media.listenerCount,
    serverValue: true,
  };
});

describe('createStore', () => {
  it('holds a value that can be set or computed from the previous one', () => {
    const count = createStore(1);
    count.set(2);
    count.set(previous => previous + 1);
    expect(count.get()).toBe(3);
  });

  it('is writable on a server too', async () => {
    withoutBrowser();
    const fresh = await import('./create-store');
    vi.unstubAllGlobals();
    const count = fresh.createStore(1);
    const listener = vi.fn();
    count.subscribe(listener);
    count.set(2);
    expect(count.get()).toBe(2);
    expect(listener).toHaveBeenCalledWith(2);
  });

  it('connects to its source in React Native', async () => {
    withoutBrowser({ product: 'ReactNative' });
    const fresh = await import('./create-store');
    vi.unstubAllGlobals();
    const start = vi.fn();
    fresh.createStore(0, start, { ssrValue: 9 }).subscribe(() => {});
    expect(start).toHaveBeenCalledTimes(1);
  });

  it('still reports a change that was read before its event arrived', () => {
    let source = 'a';
    let announce = () => {};
    const store = createStore(
      source,
      set => {
        announce = () => set(source);
      },
      { read: () => source },
    );
    const listener = vi.fn();
    store.subscribe(listener);
    source = 'b';
    expect(store.get()).toBe('b');
    announce();
    expect(listener).toHaveBeenCalledWith('b');
  });

  it('never leaves a subscriber on an old value after a nested set', () => {
    const store = createStore(0);
    const seen: number[] = [];
    store.subscribe(value => {
      if (value === 1) store.set(2);
    });
    store.subscribe(value => seen.push(value));
    store.set(1);
    expect(seen).toEqual([2]);
  });

  it('skips a subscriber that another one just removed', () => {
    const store = createStore(0);
    const listener = vi.fn();
    let stop = () => {};
    store.subscribe(() => stop());
    stop = store.subscribe(listener);
    store.set(1);
    expect(listener).not.toHaveBeenCalled();
  });

  it('keeps two subscriptions of one function apart', () => {
    const store = createStore(0);
    const listener = vi.fn();
    const stop = store.subscribe(listener);
    store.subscribe(listener);
    stop();
    store.set(1);
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it('ignores set after dispose', () => {
    const store = createStore(0);
    store.dispose();
    store.set(1);
    expect(store.get()).toBe(0);
  });

  it('is typed', () => {
    expectTypeOf(createStore(0)).toEqualTypeOf<WritableStore<number>>();
    expectTypeOf<WritableStore<number>>().toExtend<Store<unknown>>();
  });
});
