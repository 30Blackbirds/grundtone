import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { readChangesets } from '@changesets/read';
import { createMarkdownRenderer, type SiteConfig } from 'vitepress';
import {
  groupReleases,
  parseChangelog,
  pendingReleases,
  type Change,
  type Release,
} from './.vitepress/changelog';

/** A change with its notes rendered to HTML and its link resolved. */
export type RenderedChange = Omit<Change, 'notes' | 'hash' | 'pr'> & {
  html: string;
  link?: { text: string; href: string };
};

export type ChangelogData = (Omit<Release, 'changes'> & {
  changes: RenderedChange[];
})[];

declare const data: ChangelogData;
export { data };

const root = resolve(__dirname, '../..');

/** The renderer of the site itself, so notes look like every other page. */
function siteMarkdown() {
  const { srcDir, markdown, site, logger } = (
    globalThis as unknown as { VITEPRESS_CONFIG: SiteConfig }
  ).VITEPRESS_CONFIG;
  return createMarkdownRenderer(srcDir, markdown, site.base, logger);
}

/** Link to the pull request, or to the commit for changes without one. */
function changeLink({ pr, hash }: Change, repo: string) {
  if (pr) {
    return { text: `#${pr}`, href: `https://github.com/${repo}/pull/${pr}` };
  }
  if (hash) {
    return { text: hash, href: `https://github.com/${repo}/commit/${hash}` };
  }
  return undefined;
}

export default {
  watch: ['../../.changeset/*.md', '../../packages/*/CHANGELOG.md'],
  async load(watchedFiles: string[]): Promise<ChangelogData> {
    const config = JSON.parse(
      readFileSync(resolve(root, '.changeset/config.json'), 'utf8'),
    );
    const repo: string = config.changelog[1].repo;
    const md = await siteMarkdown();

    const released = watchedFiles
      .filter(file => file.endsWith('CHANGELOG.md'))
      .flatMap(file => parseChangelog(readFileSync(file, 'utf8')));

    return [
      ...pendingReleases(await readChangesets(root)),
      ...groupReleases(released, config.linked.flat()),
    ].map(release => ({
      ...release,
      changes: release.changes.map(change => ({
        bump: change.bump,
        packages: change.packages,
        html: change.notes.map(note => md.render(note)).join(''),
        link: changeLink(change, repo),
      })),
    }));
  },
};
