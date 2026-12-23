import type { ComponentDoc, IconDoc } from './catalog.js';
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
