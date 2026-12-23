// @vitest-environment jsdom
import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import { listen } from './listen';

describe('listen', () => {
  it('listens until stopped', () => {
    const button = document.createElement('button');
    const handler = vi.fn();
    const stop = listen(button, 'click', handler);
    button.click();
    stop();
    stop();
    button.click();
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it('removes a capture listener', () => {
    const handler = vi.fn();
    listen(window, 'resize', handler, { capture: true })();
    window.dispatchEvent(new Event('resize'));
    expect(handler).not.toHaveBeenCalled();
  });

  it('stops when the signal is aborted', () => {
    const controller = new AbortController();
    const handler = vi.fn();
    listen(document, 'keydown', handler, { signal: controller.signal });
    document.dispatchEvent(new KeyboardEvent('keydown'));
    controller.abort();
    document.dispatchEvent(new KeyboardEvent('keydown'));
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it('does nothing without a target', () => {
    expect(() => listen(null, 'click', () => {})()).not.toThrow();
  });

  it('types the event by target and name', () => {
    listen(window, 'storage', event =>
      expectTypeOf(event).toEqualTypeOf<StorageEvent>(),
    );
    listen(document.body, 'keydown', event =>
      expectTypeOf(event).toEqualTypeOf<KeyboardEvent>(),
    );
    listen(new EventTarget(), 'anything', event =>
      expectTypeOf(event).toEqualTypeOf<Event>(),
    );
  });
});
