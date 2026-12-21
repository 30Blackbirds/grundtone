import { describe, it, expect, vi, beforeEach } from 'vitest';

const addPlugin = vi.hoisted(() => vi.fn());

vi.mock('@nuxt/kit', async importOriginal => ({
  ...(await importOriginal<typeof import('@nuxt/kit')>()),
  addPlugin,
}));

import module from './module';

function fakeNuxt() {
  return {
    _version: '4.5.1',
    options: {
      css: [] as string[],
      vite: {} as Record<string, unknown>,
      runtimeConfig: { public: {} as Record<string, unknown> },
      devtools: false,
    },
    hook: () => {},
    callHook: async () => {},
    hooks: { hook: () => {}, callHook: async () => {} },
  };
}

const run = (opts: unknown) =>
  (module as unknown as (o: unknown, n: unknown) => Promise<void>)(
    { components: false, composables: false, ...(opts as object) },
    fakeNuxt(),
  );

describe('theme runtime plugin registration', () => {
  beforeEach(() => addPlugin.mockClear());

  it('registers the runtime plugin when a theme is configured', async () => {
    await run({ theme: { light: {}, dark: {} } });

    expect(addPlugin).toHaveBeenCalledTimes(1);
    const arg = addPlugin.mock.calls[0]![0];
    expect(arg.src).toMatch(/runtime\/plugin$/);
  });

  // applyThemeToDOM / getSystemThemeMode need document and matchMedia.
  it('registers the plugin client-only so it never touches the DOM on the server', async () => {
    await run({ theme: { light: {}, dark: {} } });

    expect(addPlugin.mock.calls[0]![0].mode).toBe('client');
  });

  it('registers nothing when no theme is configured', async () => {
    await run({});

    expect(addPlugin).not.toHaveBeenCalled();
  });
});

describe('dialog defaults plugin registration', () => {
  beforeEach(() => addPlugin.mockClear());

  // A plain path means both sides: a client-only plugin would render the
  // built-in look on the server and break hydration.
  it('registers the plugin for server and client when defaults are given', async () => {
    await run({ dialogDefaults: { variant: 'window' } });

    expect(addPlugin).toHaveBeenCalledTimes(1);
    expect(addPlugin.mock.calls[0]![0]).toMatch(/runtime\/dialog-defaults$/);
  });
});
