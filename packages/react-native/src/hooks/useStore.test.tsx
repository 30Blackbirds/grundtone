// @vitest-environment jsdom
import { StrictMode, act } from 'react';
import type { ReactNode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createStore, derive } from '@grundtone/utils';
import type { Store } from '@grundtone/utils';
import { useStore } from './useStore';

// The hook uses React alone, so react-dom can render it. The workspace has two
// copies of React; the hook must use the one react-dom was installed with.
vi.mock('react', async () => {
  const { createRequire } = await import('node:module');
  const fromReactDom = createRequire(
    createRequire(import.meta.url).resolve('react-dom'),
  );
  const react = fromReactDom('react');
  return { ...react, default: react };
});

let root: Root;
let host: HTMLElement;
const render = (node: ReactNode) => act(() => root.render(node));

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  host = document.createElement('div');
  root = createRoot(host);
});
afterEach(() => {
  act(() => root.unmount());
  vi.unstubAllGlobals();
});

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

function Shared({
  store,
  ssrValue,
}: {
  store: Store<number>;
  ssrValue?: number;
}) {
  return <p>{useStore(store, [], ssrValue)}</p>;
}

describe('useStore', () => {
  it('follows a shared store and only unsubscribes from it', () => {
    const { store, connected } = trackedStore(1);
    render(<Shared store={store} />);
    expect(host.textContent).toBe('1');
    act(() => store.set(2));
    expect(host.textContent).toBe('2');

    render(null);
    expect(connected.count).toBe(0);
    store.set(3);
    expect(store.get()).toBe(3);
  });

  it('switches when it gets another store', () => {
    const [first, second] = [trackedStore(1), trackedStore(2)];
    render(<Shared store={first.store} />);
    render(<Shared store={second.store} />);
    expect(host.textContent).toBe('2');
    expect([first.connected.count, second.connected.count]).toEqual([0, 1]);
  });

  it('rebuilds a store it created when deps change, and disposes it', () => {
    const { store: count, connected } = trackedStore(2);
    const dispose = vi.fn();
    const Scaled = ({ by }: { by: number }) => {
      const value = useStore(() => {
        const store = derive([count], n => n * by);
        return {
          ...store,
          dispose: () => {
            dispose(by);
            store.dispose();
          },
        };
      }, [by]);
      return <p>{value}</p>;
    };
    render(<Scaled by={1} />);
    render(<Scaled by={10} />);
    expect(host.textContent).toBe('20');
    expect(dispose.mock.calls).toEqual([[1]]);
    act(() => count.set(3));
    expect(host.textContent).toBe('30');

    render(null);
    expect(dispose.mock.calls).toEqual([[1], [10]]);
    expect(connected.count).toBe(0);
  });

  it('stays alive in StrictMode', () => {
    const { store: count, connected } = trackedStore(1);
    const Double = () => <p>{useStore(() => derive([count], n => n * 2))}</p>;
    render(
      <StrictMode>
        <Double />
      </StrictMode>,
    );
    act(() => count.set(4));
    expect(host.textContent).toBe('8');
    render(null);
    expect(connected.count).toBe(0);
  });

  it('renders and hydrates with ssrValue, then shows the real value', () => {
    const { store } = trackedStore(7);
    const app = <Shared store={store} ssrValue={0} />;
    const page = document.createElement('div');
    page.innerHTML = renderToString(app);
    expect(page.textContent).toBe('0');

    const onRecoverableError = vi.fn();
    let hydrated: Root | undefined;
    act(() => {
      hydrated = hydrateRoot(page, app, { onRecoverableError });
    });
    expect(page.textContent).toBe('7');
    expect(onRecoverableError).not.toHaveBeenCalled();
    act(() => hydrated?.unmount());
  });

  it('renders the value of the store on the server without ssrValue', () => {
    expect(renderToString(<Shared store={createStore(3)} />)).toBe('<p>3</p>');
  });
});
