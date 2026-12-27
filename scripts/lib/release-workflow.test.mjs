import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  CHANGESETS_ACTION_CONTRACTS,
  releaseCommandViolations,
} from './release-workflow.mjs';

const V2 = 'ae32849d5ba541f9ae29e40e22a623bc13562f51';

const countOf = (text, s) => text.split(s).length - 1;

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const workflow = readFileSync(
  join(root, '.github/workflows/release.yml'),
  'utf8',
);
const { scripts, devDependencies } = JSON.parse(
  readFileSync(join(root, 'package.json'), 'utf8'),
);

const SPEC = {
  job: 'release',
  releaseScript: 'release',
  gatesScript: 'release:gates',
  gateMarkers: [
    'osv-scanner --recursive',
    'assert-osv-ignores-expire.py',
    'scripts/assert-release-invariants.mjs',
    'scripts/assert-no-downgrade-publish.mjs',
    'scripts/assert-no-public-api-loss.mjs',
  ],
  installMarker: 'osv-scanner_linux_amd64',
};

const check = (files = {}) =>
  releaseCommandViolations({ workflow, scripts, ...files }, SPEC).join('\n');

describe('release.yml publishes only through the gated release command', () => {
  it('holds on the real release.yml and package.json', () => {
    expect(releaseCommandViolations({ workflow, scripts }, SPEC)).toEqual([]);
  });
});

// Each mutant breaks exactly one property of the real files and must be seen.
describe('releaseCommandViolations sees each way a publish could go around the gates', () => {
  const mutateWorkflow = (from, to) => {
    expect(workflow.includes(from)).toBe(true);
    return workflow.replace(from, to);
  };

  it('a publish input that calls changeset publish directly', () => {
    expect(
      check({
        workflow: mutateWorkflow(
          'publish-script: pnpm release\n',
          'publish-script: pnpm build:packages && changeset publish\n',
        ),
      }),
    ).toMatch(/must have exactly `publish-script: pnpm release`/);
  });

  it('a release script that publishes before its gates', () => {
    expect(
      check({
        scripts: {
          ...scripts,
          release:
            'pnpm build:packages && changeset publish && pnpm release:gates',
        },
      }),
    ).toMatch(/publishes before its gates/);
  });

  it('a release script without the gates', () => {
    expect(
      check({
        scripts: {
          ...scripts,
          release: 'pnpm build:packages && changeset publish',
        },
      }),
    ).toMatch(/does not run "pnpm release:gates"/);
  });

  it('a gate chained with ; or || so a failure does not stop the chain', () => {
    const semicolon = scripts['release:gates'].replace(
      ' && node scripts/assert-no',
      '; node scripts/assert-no',
    );
    const orElse = scripts['release:gates'].replace(
      ' && node scripts/assert-no',
      ' || node scripts/assert-no',
    );
    expect(
      check({ scripts: { ...scripts, 'release:gates': semicolon } }),
    ).toMatch(/must be a plain && chain/);
    expect(check({ scripts: { ...scripts, 'release:gates': orElse } })).toMatch(
      /must be a plain && chain/,
    );
  });

  it('a gate removed from the gates script', () => {
    expect(
      check({
        scripts: {
          ...scripts,
          'release:gates': scripts['release:gates'].replace(
            ' && node scripts/assert-no-downgrade-publish.mjs',
            '',
          ),
        },
      }),
    ).toMatch(
      /assert-no-downgrade-publish\.mjs" must occur exactly once .* found 0/,
    );
  });

  it('continue-on-error anywhere in the job', () => {
    expect(
      check({
        workflow: mutateWorkflow(
          '        id: changesets\n',
          '        id: changesets\n        continue-on-error: true\n',
        ),
      }),
    ).toMatch(/must not continue on error/);
  });

  it('a conditional scanner install', () => {
    expect(
      check({
        workflow: mutateWorkflow(
          '      - name: Install osv-scanner (checksum verified)\n',
          "      - name: Install osv-scanner (checksum verified)\n        if: github.event_name == 'workflow_dispatch'\n",
        ),
      }),
    ).toMatch(/install step must not be conditional/);
  });

  it('a pin without a recorded contract, or not pinned to a SHA', () => {
    expect(
      check({
        workflow: mutateWorkflow(
          `changesets/action@${V2}`,
          'changesets/action@0000000000000000000000000000000000000000',
        ),
      }),
    ).toMatch(/no recorded contract for changesets\/action@0{40}/);
    expect(
      check({
        workflow: mutateWorkflow(
          `changesets/action@${V2}`,
          'changesets/action@v1',
        ),
      }),
    ).toMatch(/must be pinned to a full commit SHA, found "v1"/);
  });

  it('an input the pinned action does not declare', () => {
    expect(
      check({
        workflow: mutateWorkflow(
          'publish-script: pnpm release\n',
          'publish-script: pnpm release\n          publish-command: pnpm release\n',
        ),
      }),
    ).toMatch(
      /input "publish-command" is not an input of changesets\/action v2\.1\.2/,
    );
  });

  // v2 renamed inputs and outputs. The runner only warns about an undeclared
  // input, and an output that is never set reads as an empty string.
  it.each([
    ['publish', 'publish-script'],
    ['version', 'version-script'],
    ['commit', 'commit-message'],
    ['title', 'pr-title'],
  ])('the v1 input name "%s", naming its rename', (from, to) => {
    expect(
      check({
        workflow: mutateWorkflow(`          ${to}: `, `          ${from}: `),
      }),
    ).toContain(
      `input "${from}" is not read by changesets/action v2.1.2: it was renamed to "${to}"`,
    );
  });

  it.each([
    ['publishedPackages', 'published-packages', 3],
    ['pullRequestNumber', 'pr-number', 1],
  ])('one v1 output name "%s" left, naming its rename', (from, to, reads) => {
    expect(countOf(workflow, `steps.changesets.outputs.${to}`)).toBe(reads);
    expect(
      check({
        workflow: mutateWorkflow(
          `steps.changesets.outputs.${to}`,
          `steps.changesets.outputs.${from}`,
        ),
      }),
    ).toContain(
      `output "${from}" is not read by changesets/action v2.1.2: it was renamed to "${to}" (read 1x`,
    );
  });
});

// v1 reads the published packages from `New tag:` lines, which cli v3 does not
// print: every release then says `published: false` and email-cdn never runs.
describe('the release job learns what was published', () => {
  it('the action and @changesets/cli are the pair that share an output file', () => {
    expect(CHANGESETS_ACTION_CONTRACTS[V2].version).toMatch(/^v2\./);
    expect(devDependencies['@changesets/cli']).toMatch(/^\^3\./);
  });

  it('the email job reads the outputs the release job sets', () => {
    for (const [name, output] of [
      ['published', 'published'],
      ['publishedPackages', 'published-packages'],
    ]) {
      expect(workflow).toContain(
        `      ${name}: \${{ steps.changesets.outputs.${output} }}\n`,
      );
      expect(workflow).toContain(`needs.release.outputs.${name}`);
    }
  });

  it('the tags are pushed once, by the step that fails when a push fails', () => {
    expect(workflow).toContain('          push-git-tags: false\n');
    expect(countOf(workflow, 'run: git push origin --tags')).toBe(1);
  });
});

describe('releaseCommandViolations on the job itself', () => {
  it('release.yml pins the SHA from the contract table', () => {
    expect(workflow).toContain(`uses: changesets/action@${V2} `);
    expect(Object.keys(CHANGESETS_ACTION_CONTRACTS)).toEqual([V2]);
  });

  it('a missing job', () => {
    expect(
      releaseCommandViolations(
        { workflow, scripts },
        { ...SPEC, job: 'publish' },
      ),
    ).toEqual(['job "publish" not found']);
  });
});
