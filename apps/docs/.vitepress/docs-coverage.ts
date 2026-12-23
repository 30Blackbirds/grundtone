import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  DOCS_URL,
  type Catalog,
  type ComponentDoc,
} from '../../../packages/mcp/src/catalog';
import { kebab } from '../../../packages/mcp/src/names';

/** What a component page has to document. */
type Kind = 'prop' | 'event' | 'slot' | 'exposed';

const KIND_OF_HEADER: [RegExp, Kind][] = [
  [/^props?$/i, 'prop'],
  [/^(event|emit)s?$/i, 'event'],
  [/^slots?$/i, 'slot'],
  [/^(method|exposed|member|name)s?$/i, 'exposed'],
];

interface Documented {
  kind: Kind;
  name: string;
  /** Components the headings above the table name; empty when they name none. */
  owners: string[];
}

/** `GTTabs Props`, `Props — GTTabs` and `Tabs` all name GTTabs. */
function ownersIn(headings: string[], components: string[]): string[] {
  return components.filter(name =>
    headings.some(h =>
      new RegExp(String.raw`\b(GT)?${name.replace(/^GT/, '')}\b`).test(h),
    ),
  );
}

/**
 * Names in a table's first cell, without backticks, link syntax and the `@`,
 * `#` and `v-model:` prefixes, split at ` / `, commas and spaces. `v-model`
 * alone stands for `modelValue`.
 */
function namesIn(cell: string): string[] {
  return cell
    .replace(/[`[\]]|\([^)]*\)/g, '')
    .split(/[\s,/]+/)
    .filter(Boolean)
    .map(token => token.replace(/^[@#]|^v-model:?/, '') || 'modelValue');
}

/**
 * Everything the tables of a page document. The header's first cell says what
 * a table lists. A `Property` or `Option` table describes a type, not a prop.
 */
export function documentedNames(
  markdown: string,
  components: string[],
): Documented[] {
  const found: Documented[] = [];
  const headings: string[] = [];
  let kind: Kind | undefined;
  let inTable = false;
  const prose = markdown.replace(/^```[\s\S]*?^```/gm, '');
  for (const line of prose.split('\n')) {
    const heading = /^(#{2,6}) (.+)/.exec(line);
    if (heading) headings.splice(heading[1].length - 2, Infinity, heading[2]);
    const cell = /^\|\s*([^|]+?)\s*\|/.exec(line)?.[1];
    if (cell && !inTable)
      kind = KIND_OF_HEADER.find(([re]) => re.test(cell))?.[1];
    else if (cell && kind) {
      const owners = ownersIn(headings.filter(Boolean), components);
      for (const name of namesIn(cell)) found.push({ kind, name, owners });
    }
    inTable = !!cell;
  }
  return found;
}

/** `cell-*` in the catalog is `cell-{key}`, `cell-<key>` or similar in the docs. */
const matches = (name: string, documented: string) =>
  name.endsWith('*')
    ? documented.startsWith(name.slice(0, -1))
    : documented === name || documented === kebab(name);

/**
 * What a component's page leaves out, as `<component> <kind> <name>`, or
 * `<component> page` when it has none. In a folder with several components a
 * table under a heading that names one of them counts for that one only.
 */
export function componentGaps(
  component: ComponentDoc,
  siblings: string[],
  readPage: (path: string) => string,
): string[] {
  if (!component.docsUrl) return [`${component.name} page`];
  const page = component.docsUrl
    .slice(DOCS_URL.length + 1)
    .replace(/\.html$/, '.md');
  const documented = documentedNames(readPage(page), siblings).filter(
    d => d.owners.length === 0 || d.owners.includes(component.name),
  );
  const expected: [Kind, string[]][] = [
    ['prop', component.props.map(p => p.name)],
    ['event', component.events.map(e => e.name)],
    ['slot', component.slots.map(s => s.name)],
    ['exposed', component.exposed],
  ];
  return expected.flatMap(([kind, names]) =>
    names
      .filter(
        name => !documented.some(d => d.kind === kind && matches(name, d.name)),
      )
      .map(name => `${component.name} ${kind} ${name}`),
  );
}

export function docsGaps(catalog: Catalog, docsDir: string): string[] {
  return catalog.components.flatMap(component =>
    componentGaps(
      component,
      catalog.components
        .filter(c => c.folder === component.folder)
        .map(c => c.name),
      path => readFileSync(join(docsDir, path), 'utf8'),
    ),
  );
}
