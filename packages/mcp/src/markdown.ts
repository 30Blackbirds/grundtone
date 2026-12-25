import type { ComponentDoc, IconDoc, TokenGroup } from './catalog.js';
import type { CssClassDoc, CssGroupDoc } from './css-classes.js';
import type { ScssDoc } from './scss-api.js';
import type { ExportDoc } from './ts-exports.js';
import type { PropDoc, SlotDoc } from './vue-api.js';

const note = (description: string) => (description ? ` — ${description}` : '');

function propLine(p: PropDoc): string {
  const value = p.default === undefined ? '' : ` = \`${p.default}\``;
  return `- **${p.name}**${p.optional ? '?' : ''}: \`${p.type}\`${value}${note(p.description)}`;
}

function slotLine(s: SlotDoc): string {
  const members = s.scopeProps
    ?.map(p => `${p.name}${p.optional ? '?' : ''}: ${p.type}`)
    .join('; ');
  const scope = s.scope ? `: \`${s.scope}\`` : '';
  return `- \`${s.name}\`${scope}${members ? ` = \`{ ${members} }\`` : ''}${note(s.description)}`;
}

/** A section that says so when it is empty, so "none" is not read as "unknown". */
const section = (title: string, lines: string[], empty = '_None._') =>
  [`\n## ${title}`, ...(lines.length ? lines : [empty])].join('\n');

const optionalSection = (title: string, lines: string[]) =>
  lines.length ? section(title, lines) : '';

export function componentMarkdown(c: ComponentDoc): string {
  return [
    `# ${c.name} (${c.kind})`,
    c.summary && `\n${c.summary}`,
    `\n\`import { ${c.name} } from '${c.importPath}'\``,
    c.docsUrl && `Docs: ${c.docsUrl}`,
    section('Props', c.props.map(propLine), '_No documented props._'),
    section('Slots', c.slots.map(slotLine)),
    section(
      'Events',
      c.events.map(
        e => `- \`${e.name}\`: \`(${e.payload})\`${note(e.description)}`,
      ),
    ),
    optionalSection(
      'Exposed on a template ref',
      c.exposed.map(name => `- \`${name}\``),
    ),
    optionalSection(
      'CSS custom properties',
      c.cssVars.map(
        v => `- \`${v.name}\`${v.default ? `: \`${v.default}\`` : ''}`,
      ),
    ),
  ]
    .filter(Boolean)
    .join('\n');
}

export function iconsMarkdown(icons: IconDoc[], total: number): string {
  const categories = [...new Set(icons.map(i => i.category))];
  return [
    `# Icons in @grundtone/icons — ${icons.length} of ${total}`,
    '\nUse: `<GTIcon name="…" />`. Every name exists in both looks: provide `iconRegistry` (lines, the default) or `pixelIconRegistry` (pixels) as the registry.\n',
    ...categories.map(category => {
      const names = icons.filter(i => i.category === category);
      return `- **${category}**: ${names.map(i => i.name).join(', ')}`;
    }),
  ].join('\n');
}

export function tokensMarkdown(groups: TokenGroup[]): string {
  return groups
    .map(g => {
      const prefix = g.cssVarPrefix && `${g.cssVarPrefix}-`;
      return [
        `## ${g.category}`,
        ...Object.entries(g.tokens).map(([key, value]) => {
          const dark = g.dark?.[key];
          return `- \`${key}\`: ${value}${dark ? `, dark ${dark}` : ''} (→ \`var(--${prefix}${key})\`)`;
        }),
      ].join('\n');
    })
    .join('\n\n');
}

/** `sm:`, `md:` … in front of a class name. */
const variantNote = (c: CssClassDoc) =>
  c.variants ? ` (also ${c.variants.map(v => `\`${v}:\``).join(', ')})` : '';

export const cssClassLine = (c: CssClassDoc) =>
  `- \`.${c.name}\`${note(c.description ?? '')}${c.css ? ` \`{ ${c.css} }\`` : ''}${variantNote(c)}`;

export function cssGroupMarkdown(g: CssGroupDoc): string {
  return [
    `# ${g.name} (${g.kind} classes) — ${g.classes.length}`,
    g.docsUrl && `Docs: ${g.docsUrl}`,
    '',
    ...g.classes.map(cssClassLine),
    optionalSection(
      'Optional custom properties',
      g.cssVars.map(v => `- \`${v.name}\`: \`${v.default}\``),
    ),
  ]
    .filter(line => line !== undefined)
    .join('\n');
}

export function cssGroupsMarkdown(groups: CssGroupDoc[]): string {
  const kinds = [...new Set(groups.map(g => g.kind))];
  return [
    '# CSS classes in @grundtone/design-system',
    '\nGroups with the number of classes. Give `group` for all classes of one, or `query` to search.\n',
    ...kinds.map(
      kind =>
        `- **${kind}**: ${groups
          .filter(g => g.kind === kind)
          .map(g => `${g.name} (${g.classes.length})`)
          .join(', ')}`,
    ),
  ].join('\n');
}

export function scssMarkdown(docs: ScssDoc[], total: number): string {
  return [
    `# SCSS mixins and functions — ${docs.length} of ${total}`,
    "\nUse: `@use '@grundtone/design-system/scss/lib' as gt;`, then `@include gt.<mixin>` or `gt.<function>()`.",
    ...(['mixin', 'function'] as const).map(kind =>
      optionalSection(
        `${kind[0].toUpperCase()}${kind.slice(1)}s`,
        docs
          .filter(d => d.kind === kind)
          .map(d => `- \`${d.name}${d.signature}\`${note(d.description)}`),
      ),
    ),
  ]
    .filter(Boolean)
    .join('\n');
}

export const exportMarkdown = (e: ExportDoc) =>
  [
    `## ${e.name} (${e.kind})`,
    e.description,
    `\`import ${e.kind === 'type' ? 'type ' : ''}{ ${e.name} } from '${e.importPath}'\``,
    '```ts',
    e.kind === 'function'
      ? e.signature
          .split('\n')
          .map(s => `${e.name}${s}`)
          .join('\n')
      : e.kind === 'constant'
        ? `${e.name}: ${e.signature}`
        : e.signature,
    '```',
  ]
    .filter(Boolean)
    .join('\n');

/** Names only, by package and kind: the whole list with signatures is too long. */
export function exportNamesMarkdown(exports: ExportDoc[]): string {
  const paths = [...new Set(exports.map(e => e.importPath))];
  return paths
    .map(path => {
      const own = exports.filter(e => e.importPath === path);
      const kinds = [...new Set(own.map(e => e.kind))];
      return [
        `## ${path}`,
        ...kinds.map(
          kind =>
            `- **${kind}**: ${own
              .filter(e => e.kind === kind)
              .map(e => e.name)
              .join(', ')}`,
        ),
      ].join('\n');
    })
    .join('\n\n');
}
