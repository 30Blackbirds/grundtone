import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildCatalog } from './catalog';

// The catalog has no default field: a consumer of the MCP server reads the
// default from the prop's doc comment, so it has to match the code.
const root = join(__dirname, '../../..');
const vueSrc = join(root, 'packages/vue/src');

/** String defaults of the props that carry text or a locale. */
const TEXT_DEFAULT =
  /^\s+(\w*(?:[Ll]abel|[Tt]ext|[Hh]int)|placeholder|locale|heading|title): '((?:[^'\\]|\\.)+)',?$/gm;

// GTTabs is left out: its default label is changing in a separate change.
const components = buildCatalog(root).components.filter(
  component =>
    component.name !== 'GTTabs' && existsSync(join(vueSrc, component.folder)),
);

const cases = components.flatMap(component => {
  const folder = join(vueSrc, component.folder);
  const file = `${component.name.slice(2)}.vue`;
  if (!readdirSync(folder).includes(file)) return [];
  const source = readFileSync(join(folder, file), 'utf8');
  // Only the `withDefaults` block: a lookup table further down is not a default.
  const block = /withDefaults\([\s\S]*?\n {2}\}\);/.exec(source)?.[0] ?? '';
  return [...block.matchAll(TEXT_DEFAULT)].map(([, prop, value]) => ({
    name: component.name,
    prop: prop!,
    value: value!,
    description: component.props.find(p => p.name === prop)?.description,
  }));
});

describe('documented text defaults', () => {
  it('finds the defaults to check', () => {
    expect(cases.length).toBeGreaterThan(50);
  });

  it.each(cases)(
    '$name $prop says it defaults to "$value"',
    ({ value, description }) => {
      const quoted = value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      expect(description).toMatch(new RegExp(`['\`]${quoted}['\`]`));
    },
  );
});
