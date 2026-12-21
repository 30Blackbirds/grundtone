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
      app: { head: {} as { script?: { innerHTML: string }[] } },
      runtimeConfig: { public: {} as Record<string, unknown> },
      devtools: false,
    },
    hook: () => {},
    callHook: async () => {},
    hooks: { hook: () => {}, callHook: async () => {} },
  };
}

async function run(opts: unknown) {
  const nuxt = fakeNuxt();
  await (module as unknown as (o: unknown, n: unknown) => Promise<void>)(
    { components: false, composables: false, ...(opts as object) },
    nuxt,
  );
  return nuxt.options;
}

type Plugin = string | { src: string; mode?: string };

/** The registered plugin whose file has this name. */
function registered(name: string): Plugin | undefined {
  const plugins = addPlugin.mock.calls.map(call => call[0] as Plugin);
  return plugins.find(plugin =>
    (typeof plugin === 'string' ? plugin : plugin.src).endsWith(
      `runtime/${name}`,
    ),
  );
}

describe('theme runtime plugin registration', () => {
  beforeEach(() => addPlugin.mockClear());

  // applyThemeToDOM / getSystemThemeMode need document and matchMedia.
  it('registers the plugin client-only so it never touches the DOM on the server', async () => {
    await run({ theme: { light: {}, dark: {} } });

    expect(registered('plugin')).toMatchObject({ mode: 'client' });
  });

  it('does not register it when no theme is configured', async () => {
    await run({});

    expect(registered('plugin')).toBeUndefined();
  });
});

describe('dialog defaults plugin registration', () => {
  beforeEach(() => addPlugin.mockClear());

  // A plain path means both sides: a client-only plugin would render the
  // built-in look on the server and break hydration.
  it('registers the plugin for server and client when defaults are given', async () => {
    await run({ dialogDefaults: { variant: 'window' } });

    expect(registered('dialog-defaults')).toBeTypeOf('string');
  });

  it('does not register it without defaults', async () => {
    await run({});

    expect(registered('dialog-defaults')).toBeUndefined();
  });
});

describe('themeMode option', () => {
  beforeEach(() => addPlugin.mockClear());
  const config = (options: Awaited<ReturnType<typeof run>>) =>
    (options.runtimeConfig.public.grundtone as { themeMode: unknown })
      .themeMode;

  it('works without configuration, on server and client, with no script', async () => {
    const options = await run({});

    expect(registered('theme-mode-plugin')).toBeTypeOf('string');
    expect(config(options)).toEqual({
      cookieName: 'grundtone-theme-mode',
      default: 'system',
    });
    expect(options.app.head.script).toBeUndefined();
  });

  it('keeps the other defaults when one key is set', async () => {
    const options = await run({ themeMode: { default: 'dark' } });

    expect(config(options)).toEqual({
      cookieName: 'grundtone-theme-mode',
      default: 'dark',
    });
  });

  it('adds the head script on request, for the configured cookie', async () => {
    const options = await run({
      themeMode: { cookieName: 'mode', inlineScript: true },
    });

    expect(options.app.head.script).toHaveLength(1);
    expect(options.app.head.script![0].innerHTML).toContain('"mode="');
  });
});
