// @vitest-environment node
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

// Starts the real server over stdio, the way a client does.
const packageDir = resolve(__dirname, '..');
const client = new Client({ name: 'server-test', version: '1.0.0' });

async function call(name: string, args: Record<string, unknown> = {}) {
  const result = await client.callTool({ name, arguments: args });
  const [{ text }] = result.content as { text: string }[];
  return { text, data: result.structuredContent as Record<string, unknown> };
}

beforeAll(async () => {
  await client.connect(
    new StdioClientTransport({
      command: process.execPath,
      args: ['--import', 'tsx', 'src/index.ts'],
      cwd: packageDir,
      stderr: 'ignore',
    }),
  );
}, 60_000);

afterAll(() => client.close());

describe('mcp server', () => {
  it('reports the version of its package.json', () => {
    const { version } = JSON.parse(
      readFileSync(resolve(packageDir, 'package.json'), 'utf8'),
    );
    expect(client.getServerVersion()?.version).toBe(version);
  });

  it('gives a component its own props, slots, events and docs page', async () => {
    const tabs = await call('grundtone_get_component', { name: 'tabs' });
    expect(tabs.text).toContain('https://docs.grundtone.dev/vue/tabs.html');
    expect(tabs.text).toContain('- `update:modelValue`: `(id: string)`');
    expect(tabs.text).toContain('## Slots\n- `default`');
    expect(tabs.text).not.toContain('- **id**');

    const panel = await call('grundtone_get_component', { name: 'GTTabPanel' });
    expect(panel.text).toContain('- **id**: `string`');
    expect(panel.text).toContain('## Events\n_None._');
  });

  it('keeps the fields clients already read', async () => {
    const { data } = await call('grundtone_get_component', { name: 'GTTabs' });
    expect(data).toMatchObject({
      name: 'GTTabs',
      kind: 'molecule',
      importPath: '@grundtone/vue',
      folder: 'molecules/Tabs',
      summary: expect.any(String),
    });
    expect((data.props as unknown[])[0]).toMatchObject({
      name: 'tabs',
      type: 'TabItem[]',
      optional: false,
      description: 'Tab definitions',
    });
  });

  it('searches components word by word', async () => {
    const { data } = await call('grundtone_search_components', {
      query: 'grid layout dashboard card panel',
    });
    const names = (data.components as { name: string }[]).map(c => c.name);
    expect(names).toEqual(expect.arrayContaining(['GTCard', 'GTTabPanel']));
  });

  it('searches icons, best match first', async () => {
    const { data, text } = await call('grundtone_search_icons', {
      query: 'arrow left',
    });
    expect((data.icons as { name: string }[])[0].name).toBe('arrow-left');
    expect(text).toContain('- **navigation**: arrow-left');
    expect(text).toContain('`pixelIconRegistry`');
  });

  it('lists every icon, or one category', async () => {
    const all = await call('grundtone_search_icons');
    const status = await call('grundtone_search_icons', { category: 'status' });
    expect(all.data.count).toBeGreaterThan(status.data.count as number);
    expect(status.data.count).toBeGreaterThan(0);
  });

  it('names the categories when no icon matches', async () => {
    const { text } = await call('grundtone_search_icons', { query: 'zzz' });
    expect(text).toMatch(/^No icon matches\. Categories: .*navigation/);
  });
});
