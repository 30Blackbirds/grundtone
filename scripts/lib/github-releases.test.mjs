// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  ghArguments,
  missingReleases,
  notesFor,
  unwrap,
} from './github-releases.mjs';

const changelog = `# @grundtone/vue

## 3.44.0 - 2027-01-01

### Minor Changes

- Wrapped code

## 3.4.0

- Older

## 3.3.0 - 2026-11-10
`;
const vue = { name: '@grundtone/vue', version: '3.44.0' };
const missing = (published, existing = []) =>
  missingReleases(published, () => changelog, existing);

describe('notesFor', () => {
  it('finds a version with and without a date', () => {
    expect(notesFor(changelog, '3.44.0')).toBe(
      '### Minor Changes\n\n- Wrapped code',
    );
    expect(notesFor(changelog, '3.4.0')).toBe('- Older');
  });

  it('finds nothing for an unknown version or one without text', () => {
    expect(notesFor(changelog, '3.4')).toBeUndefined();
    expect(notesFor(changelog, '3.3.0')).toBeUndefined();
  });

  it('reads the real changelog of every published version', () => {
    const real = readFileSync(
      new URL('../../packages/vue/CHANGELOG.md', import.meta.url),
      'utf8',
    );
    const { version } = JSON.parse(
      readFileSync(
        new URL('../../packages/vue/package.json', import.meta.url),
        'utf8',
      ),
    );
    expect(notesFor(real, version)).toMatch(/^### /);
  });
});

describe('unwrap', () => {
  it('joins wrapped lines, and keeps lists and paragraphs', () => {
    expect(
      unwrap(
        '- One\n  line\n\n  - Nested\n    too\n  - Next\n\n### More\n\n- Last',
      ),
    ).toBe('- One line\n\n  - Nested too\n  - Next\n\n### More\n\n- Last');
  });

  it('leaves notes with a code block alone', () => {
    const notes = '- Use\n\n  ```ts\n  one();\n  two();\n  ```';
    expect(unwrap(notes)).toBe(notes);
  });
});

describe('missingReleases', () => {
  it('marks only the Vue package as latest', () => {
    const nuxt = { name: '@grundtone/nuxt', version: '3.44.0' };
    expect(
      missing([nuxt, vue]).map(({ tag, latest }) => [tag, latest]),
    ).toEqual([
      ['@grundtone/nuxt@3.44.0', false],
      ['@grundtone/vue@3.44.0', true],
    ]);
  });

  it('leaves out a release that exists', () => {
    expect(missing([vue], ['@grundtone/vue@3.44.0'])).toEqual([]);
  });

  it('refuses a version without notes', () => {
    expect(() => missing([{ ...vue, version: '9.9.9' }])).toThrow(
      'No changelog entry for @grundtone/vue@9.9.9',
    );
  });
});

describe('ghArguments', () => {
  it('uses the tag that was pushed', () => {
    const [release] = missing([vue]);
    expect(ghArguments(release)).toEqual([
      'release',
      'create',
      '@grundtone/vue@3.44.0',
      '--verify-tag',
      '--title',
      '@grundtone/vue@3.44.0',
      '--notes-file',
      '-',
      '--latest=true',
    ]);
  });

  it('marks a prerelease, which is never the latest', () => {
    const beta = '4.0.0-beta.1';
    const [release] = missingReleases(
      [{ ...vue, version: beta }],
      () => `## ${beta}\n\n- New`,
      [],
    );
    expect(ghArguments(release).slice(-2)).toEqual([
      '--latest=false',
      '--prerelease',
    ]);
  });
});

it('release.yml creates them in a job of its own, after the release', () => {
  const workflow = readFileSync(
    new URL('../../.github/workflows/release.yml', import.meta.url),
    'utf8',
  );
  const job = workflow.split('\n  github-releases:\n')[1].split(/\n {2}\S/)[0];
  expect(job).toContain('needs: release\n');
  expect(job).toContain('run: node scripts/create-github-releases.mjs');
  expect(job).not.toContain('id-token');
  expect(workflow).toContain('create-github-releases: false');
});
