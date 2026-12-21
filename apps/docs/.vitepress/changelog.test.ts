import { describe, expect, it } from 'vitest';
import {
  groupReleases,
  parseChangelog,
  pendingReleases,
  type PackageRelease,
} from './changelog';

const REPO = 'https://github.com/example/repo';

const item = (hash: string, pr: number, text: string) =>
  `- [#${pr}](${REPO}/pull/${pr})\n  [\`${hash}\`](${REPO}/commit/${hash}00)\n` +
  `  Thanks [@user](https://github.com/user)! - ${text}\n`;

const LINKED = ['@x/core', '@x/vue'];

/** Build one package version; `entries` are `hash:text`, or text alone. */
const release = (
  name: string,
  version: string,
  date: string,
  ...entries: string[]
): PackageRelease => ({
  name,
  version,
  date,
  entries: entries.map(entry => {
    const [, hash, text] = /^(?:(\w{7}):)?(.+)$/s.exec(entry)!;
    return { bump: 'patch', hash, text };
  }),
});

const titles = (releases: PackageRelease[]) =>
  groupReleases(releases, LINKED).map(r => r.title);

describe('parseChangelog', () => {
  it('reads name, version, date, bump, PR and hash, and drops the thanks', () => {
    const markdown =
      '# @x/vue\n\n## 3.1.0 - 2026-12-21\n\n### Minor Changes\n\n' +
      item('abc1234', 12, 'Add a thing\n  over two lines:\n\n  - `one`');

    expect(parseChangelog(markdown)).toEqual([
      {
        name: '@x/vue',
        version: '3.1.0',
        date: '2026-12-21',
        entries: [
          {
            bump: 'minor',
            pr: '12',
            hash: 'abc1234',
            text: 'Add a thing\nover two lines:\n\n- `one`',
          },
        ],
      },
    ]);
  });

  it('leaves out "Updated dependencies" but keeps the version', () => {
    const markdown =
      '# @x/vue\n\n## 1.0.1 - 2026-01-02\n\n### Patch Changes\n\n' +
      `- Updated dependencies\n  [[\`abc1234\`](${REPO}/commit/abc1234)]:\n  - @x/core@1.0.1\n\n` +
      '## 1.0.0 - 2026-01-01\n\n### Patch Changes\n\n- Updated dependencies [abc1234]\n';

    expect(parseChangelog(markdown).map(r => [r.version, r.entries])).toEqual([
      ['1.0.1', []],
      ['1.0.0', []],
    ]);
  });

  it.each([
    ['- abc1234: Old format', { hash: 'abc1234', text: 'Old format' }],
    [
      `- [\`abc1234\`](${REPO}/commit/abc1234) Thanks [@user](u)! - No PR`,
      { hash: 'abc1234', text: 'No PR' },
    ],
    [
      `- [\`abc1234\`](${REPO}/commit/abc1234) - No thanks`,
      { hash: 'abc1234', text: 'No thanks' },
    ],
    ['- No hash, Thanks! - all kept', { text: 'No hash, Thanks! - all kept' }],
  ])('reads %s', (line, expected) => {
    const [{ entries }] = parseChangelog(
      `# @x/vue\n\n## 1.0.0\n\n### Patch Changes\n\n${line}\n`,
    );
    expect(entries).toEqual([{ bump: 'patch', pr: undefined, ...expected }]);
  });
});

describe('groupReleases', () => {
  it('shows a change once per release, with every package it touched', () => {
    const [{ id, changes }] = groupReleases(
      [
        release('@x/core', '3.0.0', '2026-01-01', 'abc1234:Same\n text'),
        release('@x/mail', '0.3.0', '2026-01-01', 'abc1234:Same text'),
        release('@x/vue', '3.0.0', '2026-01-01', 'abc1234:Same text'),
      ],
      LINKED,
    );

    expect(id).toBe('v3-0-0');
    expect(changes).toHaveLength(1);
    expect(changes[0].notes).toHaveLength(1);
    expect(changes[0].packages).toEqual([
      { name: '@x/core', version: '3.0.0' },
      { name: '@x/mail', version: '0.3.0' },
      { name: '@x/vue', version: '3.0.0' },
    ]);
  });

  it('keeps every note of a commit with several changesets', () => {
    const [{ changes }] = groupReleases(
      [release('@x/vue', '3.0.0', '2026-01-01', 'abc1234:One', 'abc1234:Two')],
      LINKED,
    );
    expect(changes.map(c => c.notes)).toEqual([['One', 'Two']]);
  });

  it('uses the largest bump and lists larger bumps first', () => {
    const core = release('@x/core', '3.0.0', '2026-01-01', 'aaaaaaa:A');
    const vue = release('@x/vue', '3.0.0', '2026-01-01', 'bbbbbbb:B');
    const minor = structuredClone(vue);
    minor.name = '@x/mail';
    minor.entries[0].bump = 'minor';

    const [{ changes }] = groupReleases([core, vue, minor], LINKED);
    expect(changes.map(c => [c.hash, c.bump])).toEqual([
      ['bbbbbbb', 'minor'],
      ['aaaaaaa', 'patch'],
    ]);
  });

  it('gives an independent package a heading only for changes of its own', () => {
    const releases = groupReleases(
      [
        release('@x/vue', '3.0.0', '2026-01-02', 'aaaaaaa:Shared'),
        release('@x/mail', '0.3.1', '2026-01-02', 'aaaaaaa:Shared'),
        release('@x/mail', '0.3.0', '2026-01-01', 'bbbbbbb:Mail only'),
        release('@x/mail', '0.2.9', '2026-01-01'),
      ],
      LINKED,
    );
    expect(releases.map(r => [r.id, r.title])).toEqual([
      ['v3-0-0', '3.0.0'],
      ['mail-0-3-0', '@x/mail 0.3.0'],
    ]);
  });

  it('keeps changes without a hash, merged by text on the same day only', () => {
    const releases = groupReleases(
      [
        release('@x/core', '3.0.1', '2026-01-02', 'Same words'),
        release('@x/vue', '3.0.1', '2026-01-02', 'Same words', 'Other'),
        release('@x/vue', '3.0.0', '2026-01-01', 'Same words'),
      ],
      LINKED,
    );
    expect(releases.map(r => r.changes.map(c => c.packages.length))).toEqual([
      [2, 1],
      [1],
    ]);
  });

  it('keeps a linked version that only updated dependencies', () => {
    expect(titles([release('@x/vue', '3.0.1', '2026-01-01')])).toEqual([
      '3.0.1',
    ]);
  });

  it('sorts by date, then the main line by version, then other packages', () => {
    expect(
      titles([
        release('@x/mail', '0.3.9', '2026-01-02', 'aaaaaaa:A'),
        release('@x/mail', '0.3.10', '2026-01-02', 'bbbbbbb:B'),
        release('@x/vue', '3.9.0', '2026-01-02', 'ccccccc:C'),
        release('@x/vue', '3.10.0', '2026-01-02', 'ddddddd:D'),
        release('@x/vue', '3.8.0', '2026-01-01', 'eeeeeee:E'),
        release('@x/vue', '3.11.0', '', 'fffffff:F'),
      ]),
    ).toEqual([
      '3.11.0',
      '3.10.0',
      '3.9.0',
      '@x/mail 0.3.10',
      '@x/mail 0.3.9',
      '3.8.0',
    ]);
  });
});

describe('pendingReleases', () => {
  it('is empty without changesets', () => {
    expect(pendingReleases([])).toEqual([]);
  });

  it('collects changesets under one heading, largest bump first', () => {
    const [{ id, changes }] = pendingReleases([
      { summary: 'Fix', releases: [{ name: '@x/vue', type: 'patch' }] },
      {
        summary: 'Add',
        releases: [
          { name: '@x/core', type: 'patch' },
          { name: '@x/vue', type: 'minor' },
        ],
      },
    ]);
    expect(id).toBe('unreleased');
    expect(changes.map(c => [c.bump, c.notes[0], c.packages.length])).toEqual([
      ['minor', 'Add', 2],
      ['patch', 'Fix', 1],
    ]);
  });
});
