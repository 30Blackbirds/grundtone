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

  it('gives colours their dark value', async () => {
    const { text } = await call('grundtone_list_tokens', {
      category: 'colors',
    });
    expect(text).toMatch(
      /- `desk`: #e9ecef, dark #\w+ \(→ `var\(--color-desk\)`\)/,
    );
  });

  it('lists the CSS groups, one group, or the best matches', async () => {
    const groups = await call('grundtone_search_css');
    expect(groups.text).toMatch(/- \*\*component\*\*: .*card \(\d+\)/);

    const card = await call('grundtone_search_css', { group: 'card' });
    expect(card.text).toContain('- `.card--fill`');
    expect(card.text).toContain('## Optional custom properties');

    const hits = await call('grundtone_search_css', { query: 'shadow hard' });
    expect((hits.data.classes as { name: string }[])[0].name).toBe(
      'shadow-hard',
    );
    const many = await call('grundtone_search_css', { query: 'flex' });
    expect(many.text).toMatch(/— 40 best of \d+/);
    expect(many.data.classes).toHaveLength(40);
  });

  it('answers with the groups when a CSS group or class is unknown', async () => {
    const group = await call('grundtone_search_css', { group: 'nope' });
    expect(group.text).toMatch(/^No CSS group "nope"\.[^]*\*\*utility\*\*/);
    const query = await call('grundtone_search_css', { query: 'zzz' });
    expect(query.text).toMatch(/^No CSS class matches "zzz"/);
    expect(query.data.count).toBe(0);
  });

  it('searches SCSS mixins and functions, or lists all', async () => {
    const all = await call('grundtone_search_scss');
    expect(all.text).toContain('## Mixins');
    expect(all.text).toContain('## Functions');
    const raised = await call('grundtone_search_scss', { query: 'raised' });
    expect(raised.text).toContain("- `button-raised($line: 'border-strong')`");
    expect(raised.data.count).toBeLessThan(all.data.count as number);
    const none = await call('grundtone_search_scss', { query: 'zzz' });
    expect(none.text).toMatch(/^No mixin or function matches/);
  });

  it('searches exports, exact name first', async () => {
    const trap = await call('grundtone_search_exports', {
      query: 'focus trap',
    });
    expect(trap.text).toContain(
      "`import { createFocusTrap } from '@grundtone/utils'`",
    );
    const url = await call('grundtone_search_exports', { query: 'url' });
    expect((url.data.exports as { name: string }[])[0].name).toBe('url');
    const type = await call('grundtone_search_exports', {
      query: 'MenuBarMenu',
    });
    expect(type.text).toContain('import type { MenuBarMenu }');
    const none = await call('grundtone_search_exports', { query: 'zzz' });
    expect(none.text).toMatch(/^No export matches/);
  });

  it('lists export names by package and kind', async () => {
    const { text, data } = await call('grundtone_search_exports', {
      package: 'vue',
      kind: 'function',
    });
    expect(text).toMatch(/^## @grundtone\/vue\n- \*\*function\*\*: .*useTheme/);
    expect(text).not.toContain('@grundtone/utils');
    expect(data.count).toBeGreaterThan(10);
  });
});
