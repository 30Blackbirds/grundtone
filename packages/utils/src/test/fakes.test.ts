// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import {
  createFakeMatchMedia,
  createFakeObserver,
  createFakeStorage,
} from './fakes';

describe('createFakeMatchMedia', () => {
  it('reports changes until the listener is removed', () => {
    const fake = createFakeMatchMedia();
    const query = fake.matchMedia('(min-width: 1px)');
    const listener = vi.fn();
    query.addEventListener('change', listener);
    fake.dispatch(true);
    expect(query.matches).toBe(true);
    expect(listener).toHaveBeenCalledWith({ matches: true });

    query.removeEventListener('change', listener);
    expect(fake.listenerCount()).toBe(0);
  });
});

describe('createFakeObserver', () => {
  it('reports only watched elements and counts active observers', () => {
    const fake = createFakeObserver<IntersectionObserverEntry>();
    const callback = vi.fn();
    const observer = new fake.Observer(callback);
    const [first, second] = [
      document.createElement('i'),
      document.createElement('b'),
    ];
    observer.observe(first);
    observer.observe(second);

    fake.trigger(first, { isIntersecting: true });
    expect(callback).toHaveBeenCalledWith(
      [{ target: first, isIntersecting: true }],
      observer,
    );

    observer.unobserve(first);
    fake.trigger(first);
    expect(callback).toHaveBeenCalledTimes(1);
    expect(fake.observerCount()).toBe(1);
    observer.unobserve(second);
    expect(fake.observerCount()).toBe(0);

    observer.observe(first);
    observer.disconnect();
    expect(fake.observerCount()).toBe(0);
  });
});

describe('createFakeStorage', () => {
  it('stores strings like the real one', () => {
    const storage = createFakeStorage();
    storage.setItem('a', '1');
    expect([storage.length, storage.key(0), storage.getItem('a')]).toEqual([
      1,
      'a',
      '1',
    ]);
    storage.removeItem('a');
    expect(storage.getItem('a')).toBeNull();
    storage.setItem('b', '2');
    storage.clear();
    expect([storage.length, storage.key(0)]).toEqual([0, null]);
  });
});
