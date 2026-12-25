import { join } from 'node:path';
import ts from 'typescript';

export interface ExportDoc {
  name: string;
  /** function | constant | class | type. */
  kind: string;
  /** Package to import it from. */
  importPath: string;
  /** Call signature, value type, or the definition of a type. */
  signature: string;
  description: string;
}

/** Packages without framework code first: a re-export is listed only there. */
const PACKAGES = ['core', 'utils', 'vue'];
const entry = (root: string, name: string) =>
  join(root, 'packages', name, 'src/index.ts');

/** Long definitions are cut; the docs and the editor show the rest. */
const MAX_SIGNATURE = 1200;

function createProgram(root: string) {
  return ts.createProgram(
    PACKAGES.map(name => entry(root, name)),
    {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      lib: ['lib.es2023.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'],
      strict: true,
      noEmit: true,
      skipLibCheck: true,
      types: [],
      baseUrl: root,
      // The sources, so that no package has to be built first
      paths: Object.fromEntries(
        PACKAGES.map(name => [
          `@grundtone/${name}`,
          [`packages/${name}/src/index.ts`],
        ]),
      ),
    },
  );
}

/** Definition of a type without its doc comment, on one line per member. */
function typeText(declaration: ts.Declaration): string {
  return declaration
    .getText()
    .replace(/^export\s+(default\s+)?/, '')
    .replace(/\n\s*\n/g, '\n');
}

function describe(
  checker: ts.TypeChecker,
  symbol: ts.Symbol,
): Pick<ExportDoc, 'kind' | 'signature'> | undefined {
  const declaration = symbol.declarations?.[0];
  if (!declaration) return undefined;
  if (!(symbol.flags & ts.SymbolFlags.Value))
    return { kind: 'type', signature: typeText(declaration) };
  if (symbol.flags & ts.SymbolFlags.Class)
    return { kind: 'class', signature: `class ${symbol.name}` };
  const type = checker.getTypeOfSymbolAtLocation(symbol, declaration);
  const format =
    ts.TypeFormatFlags.NoTruncation |
    ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope;
  const calls = type.getCallSignatures();
  return calls.length
    ? {
        kind: 'function',
        signature: calls
          .map(c => checker.signatureToString(c, undefined, format))
          .join('\n'),
      }
    : {
        kind: 'constant',
        signature: checker.typeToString(type, undefined, format),
      };
}

/** Names each package exports, with the package that defines them first. */
function exportsOf(program: ts.Program, root: string) {
  const checker = program.getTypeChecker();
  return PACKAGES.map(name => {
    const file = program.getSourceFile(entry(root, name));
    const module = file && checker.getSymbolAtLocation(file);
    if (!module) throw new Error(`No exports found in @grundtone/${name}`);
    return { name, symbols: checker.getExportsOfModule(module) };
  });
}

/**
 * Helper functions, composables, constants and types of the packages, with
 * signatures from the type checker. Components are left out: each `.vue` file
 * is described on its own (see vue-api.ts).
 */
export function readExports(root: string): ExportDoc[] {
  const program = createProgram(root);
  const checker = program.getTypeChecker();
  const seen = new Set<ts.Symbol>();
  return exportsOf(program, root).flatMap(({ name: pkg, symbols }) =>
    symbols.flatMap(exported => {
      const symbol =
        exported.flags & ts.SymbolFlags.Alias
          ? checker.getAliasedSymbol(exported)
          : exported;
      if (seen.has(symbol)) return [];
      const doc = describe(checker, symbol);
      if (!doc) return []; // a `.vue` file
      seen.add(symbol);
      return [
        {
          name: exported.name,
          kind: doc.kind,
          importPath: `@grundtone/${pkg}`,
          signature:
            doc.signature.length > MAX_SIGNATURE
              ? `${doc.signature.slice(0, MAX_SIGNATURE)} …`
              : doc.signature,
          description: ts
            .displayPartsToString(symbol.getDocumentationComment(checker))
            .replace(/\s+/g, ' ')
            .trim(),
        },
      ];
    }),
  );
}

/** Every name the packages export, components included. */
export function publishedExports(root: string): Set<string> {
  return new Set(
    exportsOf(createProgram(root), root).flatMap(p =>
      p.symbols.map(s => s.name),
    ),
  );
}
