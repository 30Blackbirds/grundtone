import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import {
  createSSRApp,
  defineComponent,
  effectScope,
  h,
  isReactive,
  nextTick,
  ref,
} from 'vue';
import { renderToString } from 'vue/server-renderer';
import { createStore, derive } from '@grundtone/utils';
import { useStore } from './useStore';

/** A store that counts how often it is connected to its source. */
function trackedStore(initial: number) {
  const connected = { count: 0 };
  const store = createStore(initial, () => {
    connected.count += 1;
    return () => {
      connected.count -= 1;
    };
  });
  return { store, connected };
}

describe('useStore', () => {
  afterEach(() => {
    vi.doUnmock('@grundtone/utils');
    vi.resetModules();
  });

  it('follows the store and re-renders', async () => {
    const { store } = trackedStore(1);
    const wrapper = mount({
      setup: () => {
        const value = useStore(store);
        return () => h('p', value.value);
      },
    });
    expect(wrapper.text()).toBe('1');
    store.set(2);
    await nextTick();
    expect(wrapper.text()).toBe('2');
  });

  it('leaves a shared store alive when one user unmounts', () => {
    const { store, connected } = trackedStore(1);
    const scopes = [effectScope(), effectScope()];
    const values = scopes.map(scope => scope.run(() => useStore(store))!);
    scopes[0].stop();
    store.set(2);
    expect(values.map(value => value.value)).toEqual([1, 2]);

    scopes[1].stop();
    expect(connected.count).toBe(0);
    store.set(3);
    expect(store.get()).toBe(3);
  });

  it('disposes a store it created', () => {
    const { store, connected } = trackedStore(1);
    const scope = effectScope();
    scope.run(() => useStore(() => store));
    expect(connected.count).toBe(1);
    scope.stop();
    expect(connected.count).toBe(0);
    store.set(2);
    expect(store.get()).toBe(1);
  });

  it('rebuilds a store it created when a ref changes', () => {
    const count = createStore(2);
    const factor = ref(1);
    const built: Array<{ dispose: () => void }> = [];
    const scope = effectScope();
    const value = scope.run(() =>
      useStore(() => {
        const by = factor.value;
        const store = derive([count], n => n * by);
        const dispose = vi.fn(store.dispose);
        built.push({ dispose });
        return { ...store, dispose };
      }),
    )!;
    factor.value = 10;
    expect(value.value).toBe(20);
    expect(built[0].dispose).toHaveBeenCalledTimes(1);
    count.set(3);
    expect(value.value).toBe(30);
    scope.stop();
    expect(built[1].dispose).toHaveBeenCalledTimes(1);
  });

  it('does not make the value reactive', () => {
    const scope = effectScope();
    const value = scope.run(() => useStore(createStore({ a: 1 })))!;
    expect(isReactive(value.value)).toBe(false);
    scope.stop();
  });

  it('hydrates from ssrValue without a mismatch, then reads the store', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { store, connected } = trackedStore(7);
    const App = defineComponent(() => {
      const value = useStore(store, { ssrValue: 0 });
      return () => h('p', value.value);
    });
    const root = document.createElement('div');
    root.innerHTML = '<p>0</p>';
    const app = createSSRApp(App);
    app.mount(root);
    await nextTick();
    expect(root.innerHTML).toBe('<p>7</p>');
    expect(warn).not.toHaveBeenCalled();
    app.unmount();
    expect(connected.count).toBe(0);
    warn.mockRestore();
  });

  it.each([
    ['ssrValue', { ssrValue: 5 }, '<p>5</p>'],
    ['the value of the store', {}, '<p>7</p>'],
  ])('renders %s on the server, unsubscribed', async (_what, options, html) => {
    vi.resetModules();
    vi.doMock('@grundtone/utils', async importOriginal => ({
      ...(await importOriginal<object>()),
      isClient: false,
    }));
    const server = await import('./useStore');
    const { store, connected } = trackedStore(7);
    const App = defineComponent(() => {
      const value = server.useStore(store, options);
      expect(connected.count).toBe(0);
      return () => h('p', value.value);
    });
    expect(await renderToString(createSSRApp(App))).toBe(html);
  });
});
