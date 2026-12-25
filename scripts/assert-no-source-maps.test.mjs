// @vitest-environment node
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const script = fileURLToPath(
  new URL('./assert-no-source-maps.mjs', import.meta.url),
);
const run = dir =>
  spawnSync(process.execPath, [script, dir], { encoding: 'utf8' });

describe('assert-no-source-maps', () => {
  let dir;
  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'no-source-maps-'));
    mkdirSync(join(dir, '_nuxt'));
    writeFileSync(join(dir, 'index.html'), '');
    writeFileSync(join(dir, '_nuxt/a.js'), '');
  });
  afterEach(() => rmSync(dir, { recursive: true }));

  it('passes a site without maps', () => {
    expect(run(dir).status).toBe(0);
  });

  it('fails on a map in a subfolder and names it', () => {
    writeFileSync(join(dir, '_nuxt/a.js.map'), '');
    const { status, stderr } = run(dir);
    expect(status).toBe(1);
    expect(stderr).toContain(join('_nuxt', 'a.js.map'));
  });

  it('fails on a folder that is not a generated site', () => {
    rmSync(join(dir, 'index.html'));
    expect(run(dir).status).toBe(1);
  });
});
