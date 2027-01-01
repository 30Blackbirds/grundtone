/** The package whose release GitHub shows as "Latest". */
const LATEST = '@grundtone/vue';

/**
 * What a changelog says about one version, without the heading. The heading
 * can carry a date: `## 1.2.3 - 2026-03-04` (add-changelog-dates.ts).
 *
 * @returns {string | undefined} undefined when the version is not there
 */
export function notesFor(changelog, version) {
  const section = changelog
    .split(/^## /m)
    .slice(1)
    .find(text => text.split(/\s/, 1)[0] === version);
  return section?.slice(section.indexOf('\n') + 1).trim() || undefined;
}

/**
 * One line for each paragraph: a release on GitHub shows every line break, and
 * our changelogs are wrapped. Notes with a code block are left as they are.
 */
export const unwrap = notes =>
  notes.includes('```')
    ? notes
    : notes.replace(/(?<=\S)\n +(?=\S)(?![-*+] |\d+\. )/g, ' ');

/**
 * The GitHub releases that are missing for what was published, one for each
 * package. Throws when a version has no notes, before anything is created.
 *
 * @param {{name: string, version: string}[]} published
 * @param {(name: string) => string} changelogOf the text of CHANGELOG.md
 * @param {string[]} existing tags that have a release, so a rerun is safe
 */
export function missingReleases(published, changelogOf, existing) {
  return published
    .map(({ name, version }) => ({ name, version, tag: `${name}@${version}` }))
    .filter(({ tag }) => !existing.includes(tag))
    .map(({ name, version, tag }) => {
      const notes = notesFor(changelogOf(name), version);
      if (!notes) throw new Error(`No changelog entry for ${tag}`);
      return {
        tag,
        notes: unwrap(notes),
        latest: name === LATEST && !version.includes('-'),
        prerelease: version.includes('-'),
      };
    });
}

/** The arguments for `gh`, which reads the notes from stdin. */
export const ghArguments = ({ tag, latest, prerelease }) => [
  ...['release', 'create', tag, '--verify-tag', '--title', tag],
  ...['--notes-file', '-', `--latest=${latest}`],
  ...(prerelease ? ['--prerelease'] : []),
];
