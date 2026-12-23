// @vitest-environment jsdom
import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import { testStoreContract } from '../test/store-contract';
import { createStore } from './create-store';
import { derive } from './derive';
import type { Store } from './types';

testStoreContract('derive', () => {
  let listeners = 0;
  let value = 1;
  let announce = () => {};
  return {
    async create({ signal }) {
      const fresh = await import('./index');
      const source = fresh.createStore(
        value,
        set => {
          listeners += 1;
          announce = () => set(value);
          return () => {
            listeners -= 1;
          };
        },
        { ssrValue: 5, read: () => value },
      );
      return fresh.derive([source], each => each * 2, { signal });
    },
    change: () => {
      value += 1;
      announce();
    },
    repeat: () => announce(),
    sourceListeners: () => listeners,
    serverValue: 10,
  };
});

describe('derive', () => {
  it('combines stores and computes only when a source changed', () => {
    const price = createStore(100);
    const seats = createStore(2);
    const compute = vi.fn((each: number, count: number) => ({
      total: each * count,
    }));
    const order = derive([price, seats], compute);
    expect(order.get()).toBe(order.get());
    expect(compute).toHaveBeenCalledTimes(1);

    seats.set(3);
    expect(order.get()).toEqual({ total: 300 });
    expect(compute).toHaveBeenCalledTimes(2);
  });

  it('is quiet when the result stays the same', () => {
    const count = createStore(1);
    const isOdd = derive([count], value => value % 2 === 1);
    const listener = vi.fn();
    isOdd.subscribe(listener);
    count.set(3);
    expect(listener).not.toHaveBeenCalled();
    count.set(4);
    expect(listener).toHaveBeenCalledExactlyOnceWith(false);
  });

  it('never shows a mix of old and new values', () => {
    const count = createStore(1);
    const double = derive([count], value => value * 2);
    const both = derive([count, double], (one, two) => `${one}/${two}`);
    const listener = vi.fn();
    both.subscribe(listener);
    count.set(2);
    expect(listener.mock.calls).toEqual([['2/4']]);
  });

  it('leaves its sources alone when disposed', () => {
    const count = createStore(1);
    const double = derive([count], value => value * 2);
    double.dispose();
    count.set(2);
    expect(count.get()).toBe(2);
    expect(double.get()).toBe(2);
  });

  it('is typed and read-only', () => {
    const label = derive([createStore(1), createStore('a')], (count, text) => {
      expectTypeOf(count).toEqualTypeOf<number>();
      expectTypeOf(text).toEqualTypeOf<string>();
      return `${count}${text}`;
    });
    expectTypeOf(label).toEqualTypeOf<Store<string>>();
    expect(label).not.toHaveProperty('set');
  });
});
