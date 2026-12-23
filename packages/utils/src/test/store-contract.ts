import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Store } from '../store';

export interface StoreContract<T> {
  /**
   * Creates the store under test. Import the module inside this function
   * (`await import('./create-thing')`), so that the environment guards run
   * again when the contract takes the browser away.
   */
  create: (options: { signal?: AbortSignal }) => Promise<Store<T>>;
  /** Makes the source report a new value, a different one on every call. */
  change: () => void;
  /** Makes the source report the value it already has. */
  repeat: () => void;
  /** How many listeners the store has on its source right now. */
  sourceListeners: () => number;
  /** What `get()` returns on a server. */
  serverValue: T;
}

/** Takes away the browser globals, as on a server, and re-runs the guards. */
export function withoutBrowser(navigator?: { product: string }): void {
  vi.stubGlobal('window', undefined);
  vi.stubGlobal('document', undefined);
  vi.stubGlobal('navigator', navigator);
  vi.resetModules();
}

/**
 * The rules every store in this package follows. Call it at the top level of
 * the store's test file, which must run in a DOM environment.
 */
export function testStoreContract<T>(
  name: string,
  setup: () => StoreContract<T>,
): void {
  describe(`${name} follows the store contract`, () => {
    let contract: StoreContract<T>;

    beforeEach(() => {
      vi.resetModules();
      contract = setup();
    });
    afterEach(() => {
      vi.unstubAllGlobals();
    });

    it('returns the server value and stays inert without a browser', async () => {
      withoutBrowser();
      const store = await contract.create({});
      expect(store.get()).toEqual(contract.serverValue);
      store.subscribe(() => {});
      expect(contract.sourceListeners()).toBe(0);
    });

    it('listens to its source only while it has subscribers', async () => {
      const store = await contract.create({});
      expect(contract.sourceListeners()).toBe(0);

      const stopFirst = store.subscribe(() => {});
      const attached = contract.sourceListeners();
      expect(attached).toBeGreaterThan(0);
      const stopSecond = store.subscribe(() => {});
      expect(contract.sourceListeners()).toBe(attached);

      stopFirst();
      stopFirst();
      expect(contract.sourceListeners()).toBe(attached);
      stopSecond();
      expect(contract.sourceListeners()).toBe(0);

      store.subscribe(() => {});
      expect(contract.sourceListeners()).toBe(attached);
    });

    it('has the current value while nothing subscribes', async () => {
      const store = await contract.create({});
      const before = store.get();
      expect(store.get()).toBe(before);
      contract.change();
      expect(store.get()).not.toBe(before);
    });

    it('tells subscribers about changes only', async () => {
      const store = await contract.create({});
      const listener = vi.fn();
      store.subscribe(listener);
      expect(listener).not.toHaveBeenCalled();

      contract.change();
      expect(listener).toHaveBeenCalledTimes(1);
      expect(listener).toHaveBeenCalledWith(store.get());

      contract.repeat();
      expect(listener).toHaveBeenCalledTimes(1);
    });

    it('is disposed by its signal, before or after it was created', async () => {
      const controller = new AbortController();
      const store = await contract.create({ signal: controller.signal });
      const listener = vi.fn();
      store.subscribe(listener);
      controller.abort();
      expect(contract.sourceListeners()).toBe(0);
      contract.change();
      expect(listener).not.toHaveBeenCalled();

      const late = await contract.create({ signal: controller.signal });
      late.subscribe(listener);
      expect(contract.sourceListeners()).toBe(0);
    });

    it('is inert after dispose, which can be called twice', async () => {
      const store = await contract.create({});
      const listener = vi.fn();
      const stop = store.subscribe(listener);
      store.dispose();
      store.dispose();
      stop();
      const last = store.get();

      store.subscribe(listener);
      contract.change();
      expect(contract.sourceListeners()).toBe(0);
      expect(listener).not.toHaveBeenCalled();
      expect(store.get()).toBe(last);
    });

    it('works with destructured methods', async () => {
      const { get, subscribe, dispose } = await contract.create({});
      const listener = vi.fn();
      const stop = subscribe(listener);
      contract.change();
      expect(listener).toHaveBeenCalledWith(get());
      stop();
      dispose();
    });
  });
}
