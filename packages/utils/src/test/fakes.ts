/**
 * Controllable stand-ins for browser APIs that jsdom and Node do not have.
 * For tests only: nothing in `dist` imports this folder.
 */

/** `matchMedia` where the test decides when the query starts or stops matching. */
export function createFakeMatchMedia(matches = false) {
  const listeners = new Set<(event: MediaQueryListEvent) => void>();
  let current = matches;

  const matchMedia = (media: string) =>
    ({
      media,
      get matches() {
        return current;
      },
      addEventListener: (_type: string, listener: () => void) =>
        listeners.add(listener),
      removeEventListener: (_type: string, listener: () => void) =>
        listeners.delete(listener),
    }) as unknown as MediaQueryList;

  return {
    matchMedia,
    /** Changes the result and tells every listener. */
    dispatch(next: boolean) {
      current = next;
      const event = { matches: next } as MediaQueryListEvent;
      for (const listener of [...listeners]) listener(event);
    },
    listenerCount: () => listeners.size,
  };
}

/**
 * A `ResizeObserver` or `IntersectionObserver` class the test triggers by hand.
 * Pass it to `vi.stubGlobal` under the name of the API.
 */
export function createFakeObserver<Entry = ResizeObserverEntry>() {
  type Callback = (entries: Entry[], observer: unknown) => void;
  const active = new Map<FakeObserver, Set<Element>>();

  class FakeObserver {
    constructor(readonly callback: Callback) {}
    observe(target: Element) {
      active.set(this, (active.get(this) ?? new Set()).add(target));
    }
    unobserve(target: Element) {
      const targets = active.get(this);
      targets?.delete(target);
      if (targets?.size === 0) active.delete(this);
    }
    disconnect() {
      active.delete(this);
    }
    notify(target: Element, entry: Partial<Entry>) {
      if (active.get(this)?.has(target))
        this.callback([{ target, ...entry } as Entry], this);
    }
  }

  return {
    Observer: FakeObserver,
    /** Reports `entry` to every observer that watches `target`. */
    trigger(target: Element, entry: Partial<Entry> = {}) {
      for (const observer of [...active.keys()]) observer.notify(target, entry);
    },
    /** Observers that still watch at least one element. */
    observerCount: () => active.size,
  };
}

/** An in-memory `Storage`. */
export function createFakeStorage(): Storage {
  const items = new Map<string, string>();
  return {
    get length() {
      return items.size;
    },
    clear: () => items.clear(),
    getItem: key => items.get(key) ?? null,
    key: index => [...items.keys()][index] ?? null,
    removeItem: key => void items.delete(key),
    setItem: (key, value) => void items.set(key, String(value)),
  };
}
