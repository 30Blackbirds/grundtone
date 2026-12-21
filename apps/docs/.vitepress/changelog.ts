import { byName } from '../../../scripts/lib/order.mjs';
import { gt } from '../../../scripts/lib/semver-gt.mjs';

export type Bump = 'major' | 'minor' | 'patch';

/** A package a change touched. A pending change has no version yet. */
export interface TouchedPackage {
  name: string;
  version?: string;
}

/** One change, shown once per release however many packages list it. */
export interface Change {
  bump: Bump;
  hash?: string;
  pr?: string;
  packages: TouchedPackage[];
  /** Markdown. A commit can carry several changesets, each with its own note. */
  notes: string[];
}

export interface Release {
  /** Stable anchor, for example `v3-8-1` or `email-0-3-7`. */
  id: string;
  title: string;
  date: string;
  changes: Change[];
}

/** One list item in one package's CHANGELOG.md. */
export interface Entry {
  bump: Bump;
  hash?: string;
  pr?: string;
  text: string;
}

/** One version section in one package's CHANGELOG.md. */
export interface PackageRelease {
  name: string;
  version: string;
  date: string;
  entries: Entry[];
}

/** The part of a parsed changeset file this page needs. */
export interface PendingChangeset {
  summary: string;
  releases: { name: string; type: string }[];
}

const BUMPS: Bump[] = ['major', 'minor', 'patch'];

const VERSION_HEADING = /^(\d+\.\d+\.\d+(?:-\S+)?)(?:\s+-\s+(\S+))?\s*$/;

/** `[#12](…) [`abc1234`](…) Thanks [@user](…)! - ` or the older `abc1234: `. */
const ENTRY_PREFIX =
  /^(?:\[#(\d+)\]\([^)]*\)\s+)?(?:\[`([0-9a-f]{7,40})`\]\([^)]*\)|([0-9a-f]{7,40}):)\s*(?:Thanks\s[^!]*!\s*)?(?:-\s+)?/;

const collapse = (text: string) => text.replace(/\s+/g, ' ').trim();

const bumpRank = (bump: string) => BUMPS.indexOf(bump as Bump);

const byBump = (a: Change, b: Change) => bumpRank(a.bump) - bumpRank(b.bump);

const anchor = (prefix: string, version: string) =>
  `${prefix}${version.replace(/[^0-9a-z]+/gi, '-')}`;

function byVersionDesc(a: string, b: string): number {
  if (a === b) return 0;
  return gt(a, b) ? -1 : 1;
}

/** Split on a pattern that marks the start of a section; drops what precedes it. */
const sections = (text: string, start: RegExp) => text.split(start).slice(1);

function parseEntry(raw: string, bump: Bump): Entry | null {
  // The text of a list item is indented by two spaces.
  const text = raw.replace(/^ {2}/gm, '').trim();
  if (!text || text.startsWith('Updated dependencies')) return null;

  const match = ENTRY_PREFIX.exec(text);
  if (!match) return { bump, text };
  return {
    bump,
    pr: match[1],
    hash: (match[2] ?? match[3]).slice(0, 7),
    text: text.slice(match[0].length),
  };
}

function parseEntries(body: string): Entry[] {
  return sections(body, /^### /m).flatMap(section => {
    const [heading, ...lines] = section.split('\n');
    const bump = BUMPS.find(b => heading.toLowerCase().startsWith(b));
    return lines
      .join('\n')
      .split(/^- /m)
      .map(raw => parseEntry(raw, bump ?? 'patch'))
      .filter(entry => entry !== null);
  });
}

/** Parse a CHANGELOG.md written by changesets into its released versions. */
export function parseChangelog(markdown: string): PackageRelease[] {
  const name = /^# (\S+)/.exec(markdown)?.[1] ?? '';
  return sections(markdown, /^## /m).flatMap(section => {
    const [heading, ...lines] = section.split('\n');
    const match = VERSION_HEADING.exec(heading);
    if (!match) return [];
    const [, version, date = ''] = match;
    return [{ name, version, date, entries: parseEntries(lines.join('\n')) }];
  });
}

/** Without a hash, only the same text on the same day is the same change. */
const changeKey = (entry: Entry, date: string) =>
  entry.hash ?? `${date} ${collapse(entry.text)}`;

/** Merge every package's entries into one change per commit. */
function collectChanges(packageReleases: PackageRelease[]) {
  const changes = new Map<string, Change>();
  for (const { name, version, date, entries } of packageReleases) {
    for (const entry of entries) {
      const key = changeKey(entry, date);
      const change = changes.get(key) ?? {
        bump: entry.bump,
        hash: entry.hash,
        packages: [],
        notes: [],
      };
      changes.set(key, change);

      change.pr ??= entry.pr;
      if (bumpRank(entry.bump) < bumpRank(change.bump)) {
        change.bump = entry.bump;
      }
      if (
        !change.packages.some(p => p.name === name && p.version === version)
      ) {
        change.packages.push({ name, version });
      }
      if (!change.notes.some(note => collapse(note) === collapse(entry.text))) {
        change.notes.push(entry.text);
      }
    }
  }
  return changes;
}

const keysOf = ({ entries, date }: PackageRelease) =>
  entries.map(entry => changeKey(entry, date));

/**
 * Group the changelogs of all packages into releases, newest first.
 *
 * The linked packages share one version line, so each of their versions is a
 * release, also when it only updated dependencies. A version of any other
 * package gets its own heading only for changes no linked release shows.
 */
export function groupReleases(
  packageReleases: PackageRelease[],
  linkedNames: string[],
): Release[] {
  const changes = collectChanges(packageReleases);
  const pick = (keys: Iterable<string>) =>
    [...new Set(keys)].map(key => changes.get(key)!).sort(byBump);

  const isLinked = ({ name }: PackageRelease) => linkedNames.includes(name);
  const linked = packageReleases.filter(isLinked);
  const linkedKeys = new Set(linked.flatMap(keysOf));

  const main = [...new Set(linked.map(r => r.version))]
    .sort(byVersionDesc)
    .map(version => {
      const parts = linked.filter(r => r.version === version);
      return {
        id: anchor('v', version),
        title: version,
        date: parts
          .map(r => r.date)
          .sort(byName)
          .at(-1)!,
        changes: pick(parts.flatMap(keysOf)),
      };
    });

  const independent = packageReleases
    .filter(r => !isLinked(r))
    .sort(
      (a, b) => byName(a.name, b.name) || byVersionDesc(a.version, b.version),
    )
    .map(r => ({
      id: anchor(`${r.name.split('/').at(-1)}-`, r.version),
      title: `${r.name} ${r.version}`,
      date: r.date,
      changes: pick(keysOf(r).filter(key => !linkedKeys.has(key))),
    }))
    .filter(r => r.changes.length > 0);

  // The sort is stable: on a shared date the main line comes first, by version.
  // A version without a date was made just now, so it is the newest.
  const sortDate = (r: Release) => r.date || '9999';
  return [...main, ...independent].sort((a, b) =>
    byName(sortDate(b), sortDate(a)),
  );
}

/** The release that pending changesets will become, or none when empty. */
export function pendingReleases(changesets: PendingChangeset[]): Release[] {
  const changes = changesets
    .map(({ summary, releases }) => ({
      bump: BUMPS.find(b => releases.some(r => r.type === b)) ?? 'patch',
      packages: releases.map(({ name }) => ({ name })),
      notes: [summary],
    }))
    .sort(byBump);
  if (changes.length === 0) return [];
  return [{ id: 'unreleased', title: 'Unreleased', date: '', changes }];
}
