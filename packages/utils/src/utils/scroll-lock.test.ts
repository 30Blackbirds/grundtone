// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { createScrollLock } from './scroll-lock';

const { style } = document.body;
afterEach(() => style.removeProperty('overflow'));

describe('createScrollLock', () => {
  it('puts back the overflow the page had', () => {
    style.overflow = 'scroll';
    const lock = createScrollLock();
    lock.lock();
    expect(style.overflow).toBe('hidden');
    lock.unlock();
    expect(style.overflow).toBe('scroll');
  });

  it.each([
    ['the first opened', 0],
    ['the last opened', 1],
  ])('stays locked until both are gone, when %s goes first', (_, first) => {
    const locks = [createScrollLock(), createScrollLock()];
    locks.forEach(lock => lock.lock());
    locks[first]!.unlock();
    expect(style.overflow).toBe('hidden');
    locks[1 - first]!.unlock();
    expect(style.overflow).toBe('');
  });

  it('counts each lock once', () => {
    const [a, b] = [createScrollLock(), createScrollLock()];
    a.lock();
    a.lock();
    b.lock();
    b.unlock();
    b.unlock();
    expect(style.overflow).toBe('hidden');
    a.unlock();
    expect(style.overflow).toBe('');
  });
});
