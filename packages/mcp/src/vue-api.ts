import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import ts from 'typescript';

// Reads the public API of one component from its `.vue` file: the compiler
// macros in `<script setup>`, parsed with the TypeScript compiler, and the
// `<slot>` tags in the template. Anything the reader cannot follow throws, so
// a new way of declaring an API fails the build instead of going missing.

export interface PropDoc {
  name: string;
  type: string;
  optional: boolean;
  description: string;
  /** Default as a JavaScript expression, e.g. `'md'`, `5` or `[]`. */
  default?: string;
}

export interface SlotDoc {
  /** Slot name; `cell-*` for a slot whose name is completed at runtime. */
  name: string;
  /** Type of the slot scope, or only its keys when the component has no `defineSlots`. */
  scope?: string;
  /** Members of `scope` when it names an interface. */
  scopeProps?: PropDoc[];
  description: string;
}

export interface EventDoc {
  name: string;
  /** Payload as a parameter list, e.g. `item: MenuBarItem`; empty without one. */
  payload: string;
  description: string;
}

export interface VueApi {
  summary: string;
  props: PropDoc[];
  slots: SlotDoc[];
  events: EventDoc[];
  /** Members a template ref gives access to. */
  exposed: string[];
}

const squash = (text: string) => text.replace(/\s+/g, ' ').trim();

function jsDocText(node: ts.Node): string {
  const doc = ts.getJSDocCommentsAndTags(node).find(ts.isJSDoc);
  return squash(ts.getTextOfJSDocComment(doc?.comment) ?? '');
}

function parse(path: string, text: string): ts.SourceFile {
  return ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true);
}

/** A property name without the quotes around keys such as `'update:open'`. */
function keyOf(name: ts.PropertyName): string {
  return ts.isStringLiteralLike(name) ? name.text : name.getText();
}

// ── Interfaces ───────────────────────────────────────────────────────────────

/** Source file behind a relative or `@grundtone/*` import; undefined for others. */
function sourceOf(sf: ts.SourceFile, from: string): string | undefined {
  const workspace = /^@grundtone\/([\w-]+)$/.exec(from)?.[1];
  const packages = /^.*\/packages\//.exec(sf.fileName)?.[0];
  if (workspace && packages) return join(packages, workspace, 'src/index.ts');
  if (!from.startsWith('.')) return undefined;
  const base = join(dirname(sf.fileName), from);
  return [`${base}.ts`, join(base, 'index.ts')].find(existsSync);
}

/** True when a statement imports or re-exports `name`, or re-exports everything. */
function bringsIn(
  stmt: ts.ImportDeclaration | ts.ExportDeclaration,
  name: string,
): boolean {
  if (ts.isExportDeclaration(stmt) && !stmt.exportClause) return true;
  const named = ts.isExportDeclaration(stmt)
    ? stmt.exportClause
    : stmt.importClause?.namedBindings;
  return (
    !!named &&
    (ts.isNamedImports(named) || ts.isNamedExports(named)) &&
    named.elements.some(e => e.name.text === name)
  );
}

/** Find an interface in the file itself or behind its imports and re-exports. */
function findInterface(
  sf: ts.SourceFile,
  name: string,
): ts.InterfaceDeclaration | undefined {
  for (const stmt of sf.statements)
    if (ts.isInterfaceDeclaration(stmt) && stmt.name.text === name) return stmt;
  for (const stmt of sf.statements) {
    if (!ts.isImportDeclaration(stmt) && !ts.isExportDeclaration(stmt))
      continue;
    const from = stmt.moduleSpecifier;
    if (!from || !ts.isStringLiteral(from) || !bringsIn(stmt, name)) continue;
    const path = sourceOf(sf, from.text);
    const found =
      path && findInterface(parse(path, readFileSync(path, 'utf8')), name);
    if (found) return found;
  }
  return undefined;
}

function memberDocs(
  members: ts.NodeArray<ts.TypeElement>,
  sf: ts.SourceFile,
): PropDoc[] {
  return members.filter(ts.isPropertySignature).map(member => ({
    name: keyOf(member.name),
    type: member.type ? squash(member.type.getText(sf)) : 'unknown',
    optional: !!member.questionToken,
    description: jsDocText(member),
  }));
}

/** Own members plus those of plain `extends` clauses. */
function interfaceDocs(node: ts.InterfaceDeclaration): PropDoc[] {
  const sf = node.getSourceFile();
  const inherited = (node.heritageClauses ?? []).flatMap(clause =>
    clause.types.flatMap(({ expression }) => {
      const base = findInterface(sf, expression.getText(sf));
      if (!base)
        throw new Error(
          `${sf.fileName}: cannot read what ${node.name.text} extends (${expression.getText(sf)})`,
        );
      return interfaceDocs(base);
    }),
  );
  return [...inherited, ...memberDocs(node.members, sf)];
}

// ── Macros ───────────────────────────────────────────────────────────────────

function findCalls(sf: ts.SourceFile, name: string): ts.CallExpression[] {
  const calls: ts.CallExpression[] = [];
  const visit = (node: ts.Node) => {
    if (ts.isCallExpression(node) && node.expression.getText(sf) === name)
      calls.push(node);
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return calls;
}

/** The type argument of a macro call; a macro without one cannot be read. */
function typeArgument(call: ts.CallExpression): ts.TypeNode {
  const type = call.typeArguments?.[0];
  if (type) return type;
  const sf = call.getSourceFile();
  throw new Error(
    `${sf.fileName}: ${call.expression.getText(sf)} has no type argument to read`,
  );
}

/**
 * Source text of a default. An object or array default is written as a factory
 * (`() => []`); its result is the default, unless the prop is a function.
 */
function defaultText(
  value: ts.Expression,
  propType: string,
): string | undefined {
  const isFactory =
    ts.isArrowFunction(value) &&
    value.parameters.length === 0 &&
    !propType.includes('=>') &&
    !ts.isBlock(value.body);
  let result: ts.Node = isFactory ? value.body : value;
  while (ts.isParenthesizedExpression(result)) result = result.expression;
  const text = ts.isArrayLiteralExpression(result)
    ? `[${result.elements.map(e => squash(e.getText())).join(', ')}]`
    : squash(result.getText());
  return text === 'undefined' ? undefined : text;
}

/** Defaults from `withDefaults(…)` or `const { size = 'md' } = defineProps()`. */
function propDefaults(
  sf: ts.SourceFile,
  call: ts.CallExpression,
): Map<string, ts.Expression> {
  const defaults = new Map<string, ts.Expression>();
  const literal = findCalls(sf, 'withDefaults')[0]?.arguments[1];
  if (literal && ts.isObjectLiteralExpression(literal)) {
    for (const p of literal.properties)
      if (ts.isPropertyAssignment(p))
        defaults.set(keyOf(p.name), p.initializer);
  }
  const { parent } = call;
  if (
    ts.isVariableDeclaration(parent) &&
    ts.isObjectBindingPattern(parent.name)
  )
    for (const e of parent.name.elements)
      if (e.initializer)
        defaults.set((e.propertyName ?? e.name).getText(sf), e.initializer);
  return defaults;
}

function readProps(sf: ts.SourceFile): { props: PropDoc[]; summary: string } {
  const call = findCalls(sf, 'defineProps')[0];
  if (!call) return { props: [], summary: '' };
  const type = typeArgument(call);
  let props: PropDoc[];
  let summary = '';
  if (ts.isTypeLiteralNode(type)) {
    props = memberDocs(type.members, sf);
  } else {
    const name = ts.isTypeReferenceNode(type) ? type.typeName.getText(sf) : '';
    const node = findInterface(sf, name);
    if (!node)
      throw new Error(
        `${sf.fileName}: cannot find the props type ${type.getText(sf)}`,
      );
    props = interfaceDocs(node);
    summary = jsDocText(node);
  }
  const defaults = propDefaults(sf, call);
  for (const prop of props) {
    const value = defaults.get(prop.name);
    const text = value && defaultText(value, prop.type);
    if (text !== undefined) prop.default = text;
  }
  return { props, summary };
}

/** Prop and event of every `defineModel<T>('name', { … })`. */
function readModels(sf: ts.SourceFile): {
  props: PropDoc[];
  events: EventDoc[];
} {
  const props: PropDoc[] = [];
  const events: EventDoc[] = [];
  for (const call of findCalls(sf, 'defineModel')) {
    const [first, second] = call.arguments;
    const named = first && ts.isStringLiteralLike(first);
    const name = named ? first.text : 'modelValue';
    const options = named ? second : first;
    const type = squash(typeArgument(call).getText(sf));
    const option = (key: string) =>
      options && ts.isObjectLiteralExpression(options)
        ? options.properties
            .filter(ts.isPropertyAssignment)
            .find(p => keyOf(p.name) === key)?.initializer
        : undefined;
    const value = option('default');
    const text = value && defaultText(value, type);
    const description = jsDocText(
      ts.findAncestor(call, ts.isStatement) ?? call,
    );
    props.push({
      name,
      type,
      optional: option('required')?.kind !== ts.SyntaxKind.TrueKeyword,
      description,
      ...(text !== undefined && { default: text }),
    });
    events.push({
      name: `update:${name}`,
      payload: `value: ${type}`,
      description: '',
    });
  }
  return { props, events };
}

function payloadText(member: ts.TypeElement, sf: ts.SourceFile): string {
  if (ts.isPropertySignature(member) && member.type) {
    if (ts.isTupleTypeNode(member.type))
      return member.type.elements.map(e => squash(e.getText(sf))).join(', ');
    if (ts.isFunctionTypeNode(member.type))
      return member.type.parameters.map(p => squash(p.getText(sf))).join(', ');
  }
  throw new Error(
    `${sf.fileName}: cannot read the event ${squash(member.getText(sf))}`,
  );
}

function readEvents(sf: ts.SourceFile): EventDoc[] {
  return findCalls(sf, 'defineEmits').flatMap(call => {
    const type = typeArgument(call);
    if (!ts.isTypeLiteralNode(type))
      throw new Error(`${sf.fileName}: defineEmits needs a type literal`);
    return type.members.map(member => ({
      name: member.name ? keyOf(member.name) : '',
      payload: payloadText(member, sf),
      description: jsDocText(member),
    }));
  });
}

function readExposed(sf: ts.SourceFile): string[] {
  return findCalls(sf, 'defineExpose').flatMap(({ arguments: [value] }) =>
    value && ts.isObjectLiteralExpression(value)
      ? value.properties.flatMap(p => (p.name ? [keyOf(p.name)] : []))
      : [],
  );
}

// ── Slots ────────────────────────────────────────────────────────────────────

function slotDoc(
  name: string,
  type: ts.TypeNode | undefined,
  description: string,
  sf: ts.SourceFile,
): SlotDoc {
  const scope =
    type && ts.isFunctionTypeNode(type) ? type.parameters[0]?.type : undefined;
  if (!scope) return { name, description };
  const node =
    ts.isTypeReferenceNode(scope) &&
    findInterface(sf, scope.typeName.getText(sf));
  return {
    name,
    scope: squash(scope.getText(sf)),
    ...(node && { scopeProps: interfaceDocs(node) }),
    description,
  };
}

/** Slots of a `defineSlots` type: literals, intersections and `Record<`x-${string}`, …>`. */
function declaredSlots(type: ts.TypeNode, sf: ts.SourceFile): SlotDoc[] {
  if (ts.isIntersectionTypeNode(type))
    return type.types.flatMap(t => declaredSlots(t, sf));
  if (ts.isTypeLiteralNode(type))
    return type.members.map(member => {
      const slot = ts.isPropertySignature(member) ? member.type : undefined;
      if (!slot || !member.name)
        throw new Error(
          `${sf.fileName}: cannot read the slot ${squash(member.getText(sf))}`,
        );
      return slotDoc(keyOf(member.name), slot, jsDocText(member), sf);
    });
  if (ts.isTypeReferenceNode(type) && type.typeName.getText(sf) === 'Record') {
    const [key, value] = type.typeArguments ?? [];
    if (key && ts.isTemplateLiteralTypeNode(key))
      return [slotDoc(`${key.head.text}*`, value, '', sf)];
  }
  throw new Error(
    `${sf.fileName}: cannot read the slots ${squash(type.getText(sf))}`,
  );
}

const camel = (name: string) =>
  name.replace(/-(\w)/g, (_, ch: string) => ch.toUpperCase());

/** Slots from the `<slot>` tags; the keys they bind stand in for the scope type. */
function templateSlots(template: string): SlotDoc[] {
  const slots = new Map<string, SlotDoc>();
  // Comments are matched too, so that a slot tag inside one is passed over.
  const tags = template.matchAll(
    /<!--[\s\S]*?-->|<slot\b((?:"[^"]*"|'[^']*'|[^>"'])*)>/g,
  );
  for (const [, attrs] of tags) {
    if (attrs === undefined) continue;
    const values = new Map(
      [...attrs.matchAll(/([\w:@.-]+)(?:="([^"]*)")?/g)].map(m => [m[1], m[2]]),
    );
    const dynamic = values.get(':name');
    const name =
      dynamic === undefined
        ? (values.get('name') ?? 'default')
        : `${/^`([^`$]*)\$\{/.exec(dynamic)?.[1] ?? ''}*`;
    const keys = [...values.keys()]
      .filter(k => k.startsWith(':') && k !== ':name' && k !== ':key')
      .map(k => camel(k.slice(1)));
    if (slots.get(name)?.scope) continue;
    slots.set(name, {
      name,
      ...(keys.length > 0 && { scope: `{ ${keys.join(', ')} }` }),
      description: '',
    });
  }
  return [...slots.values()];
}

function readSlots(sf: ts.SourceFile, template: string): SlotDoc[] {
  const declared = findCalls(sf, 'defineSlots').flatMap(call =>
    declaredSlots(typeArgument(call), sf),
  );
  const names = new Set(declared.map(s => s.name));
  return [
    ...declared,
    ...templateSlots(template).filter(s => !names.has(s.name)),
  ];
}

// ── Component ────────────────────────────────────────────────────────────────

/** Text of the script blocks; an attribute such as `generic` may hold a `>`. */
function scriptText(source: string): string {
  const openings = source.matchAll(/<script\b(?:"[^"]*"|'[^']*'|[^>"'])*>/gi);
  return [...openings]
    .map(m => {
      const start = m.index + m[0].length;
      return source.slice(start, source.indexOf('</script>', start));
    })
    .join('\n');
}

/** Read the API of a `.vue` file. `source` replaces the file's text in tests. */
export function readVueApi(
  path: string,
  source = readFileSync(path, 'utf8'),
): VueApi {
  const sf = parse(path, scriptText(source));
  const template = /<template>[\s\S]*<\/template>/.exec(source)?.[0] ?? '';
  const { props, summary } = readProps(sf);
  const models = readModels(sf);
  return {
    summary,
    props: [...props, ...models.props],
    slots: readSlots(sf, template),
    events: [...readEvents(sf), ...models.events],
    exposed: readExposed(sf),
  };
}
