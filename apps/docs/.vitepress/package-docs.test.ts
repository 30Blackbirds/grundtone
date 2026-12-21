// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import * as core from '../../../packages/core/src';
import * as utils from '../../../packages/utils/src';

const docsDir = resolve(import.meta.dirname, '..');
const repoRoot = resolve(docsDir, '../..');

const read = (path: string) => readFileSync(path, 'utf8');

/** Text of every page in /core/, where the three packages are documented. */
const corePages = readdirSync(resolve(docsDir, 'core'))
  .filter(file => file.endsWith('.md'))
  .map(file => read(resolve(docsDir, 'core', file)))
  .join('\n');

/** An export is named in the docs as code: `name` or `name(...)`. */
const isDocumented = (name: string) =>
  new RegExp(`\`${name}[\`(]`).test(corePages);

const undocumented = (exported: object) =>
  Object.keys(exported).filter(name => !isDocumented(name));

describe('package docs', () => {
  it('name every exported value of @grundtone/utils', () => {
    expect(undocumented(utils)).toEqual([]);
  });

  it('name every exported value of @grundtone/core', () => {
    expect(undocumented(core)).toEqual([]);
  });

  it('name every tool of @grundtone/mcp', () => {
    const server = read(resolve(repoRoot, 'packages/mcp/src/index.ts'));
    const tools = [...server.matchAll(/registerTool\(\s*'([^']+)'/g)].map(
      match => match[1],
    );
    expect(tools.length).toBeGreaterThan(0);
    expect(tools.filter(tool => !isDocumented(tool))).toEqual([]);
  });
});
