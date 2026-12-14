import {
  buildCollections,
  buildTextStyles,
  fontStyleName,
  type CollectionSpec,
  type Rgba,
  type TokenInput,
  type VariableValue,
} from './mapping';

export interface SyncSummary {
  collections: { created: number; existing: number };
  variables: { created: number; updated: number; unchanged: number };
  paintStyles: { created: number; updated: number };
  textStyles: { created: number; updated: number; fallbackFont: number };
}

/** The slice of the Figma Plugin API this module uses (keeps tests simple). */
export type FigmaApi = Pick<
  PluginAPI,
  | 'variables'
  | 'getLocalPaintStylesAsync'
  | 'getLocalTextStylesAsync'
  | 'createPaintStyle'
  | 'createTextStyle'
  | 'loadFontAsync'
>;

const FALLBACK_FONT: FontName = { family: 'Inter', style: 'Regular' };

function sameValue(a: unknown, b: VariableValue): boolean {
  if (typeof b === 'object' && a && typeof a === 'object') {
    const x = a as Rgba;
    const eps = 1 / 512; // below one 8-bit step
    return (
      Math.abs(x.r - b.r) < eps &&
      Math.abs(x.g - b.g) < eps &&
      Math.abs(x.b - b.b) < eps &&
      Math.abs((x.a ?? 1) - b.a) < eps
    );
  }
  return a === b;
}

async function syncCollection(
  figma: FigmaApi,
  spec: CollectionSpec,
  existing: VariableCollection[],
  allVariables: Variable[],
  summary: SyncSummary,
): Promise<Map<string, Variable>> {
  let collection = existing.find(c => c.name === spec.name);
  if (collection) {
    summary.collections.existing++;
  } else {
    collection = figma.variables.createVariableCollection(spec.name);
    collection.renameMode(collection.modes[0].modeId, spec.modes[0]);
    summary.collections.created++;
  }
  for (const mode of spec.modes) {
    if (!collection.modes.some(m => m.name === mode)) collection.addMode(mode);
  }
  const modeId = (name: string) =>
    collection!.modes.find(m => m.name === name)!.modeId;

  const byName = new Map<string, Variable>();
  for (const v of allVariables) {
    if (v.variableCollectionId === collection.id) byName.set(v.name, v);
  }

  for (const spec_ of spec.variables) {
    let variable = byName.get(spec_.name);
    let touched = false;
    if (!variable) {
      variable = figma.variables.createVariable(
        spec_.name,
        collection,
        spec_.type,
      );
      byName.set(spec_.name, variable);
      summary.variables.created++;
      for (const [mode, value] of Object.entries(spec_.values)) {
        variable.setValueForMode(modeId(mode), value as VariableValue as never);
      }
    } else {
      for (const [mode, value] of Object.entries(spec_.values)) {
        const id = modeId(mode);
        if (!sameValue(variable.valuesByMode[id], value)) {
          variable.setValueForMode(id, value as never);
          touched = true;
        }
      }
      if (touched) summary.variables.updated++;
      else summary.variables.unchanged++;
    }
  }
  return byName;
}

async function syncPaintStyles(
  figma: FigmaApi,
  colorVars: Map<string, Variable>,
  summary: SyncSummary,
): Promise<void> {
  const styles = await figma.getLocalPaintStylesAsync();
  for (const [name, variable] of colorVars) {
    const styleName = `Grundtone/${name}`;
    const base: SolidPaint = { type: 'SOLID', color: { r: 0, g: 0, b: 0 } };
    const paint = figma.variables.setBoundVariableForPaint(
      base,
      'color',
      variable,
    );
    let style = styles.find(s => s.name === styleName);
    if (style) summary.paintStyles.updated++;
    else {
      style = figma.createPaintStyle();
      style.name = styleName;
      summary.paintStyles.created++;
    }
    style.paints = [paint];
  }
}

async function syncTextStyles(
  figma: FigmaApi,
  tokens: TokenInput,
  sizeVars: Map<string, Variable>,
  summary: SyncSummary,
): Promise<void> {
  const styles = await figma.getLocalTextStylesAsync();
  for (const spec of buildTextStyles(tokens.typography)) {
    let font: FontName = {
      family: spec.fontFamily,
      style: fontStyleName(spec.fontWeight),
    };
    try {
      await figma.loadFontAsync(font);
    } catch {
      font = FALLBACK_FONT;
      await figma.loadFontAsync(font);
      summary.textStyles.fallbackFont++;
    }
    let style = styles.find(s => s.name === spec.name);
    if (style) summary.textStyles.updated++;
    else {
      style = figma.createTextStyle();
      style.name = spec.name;
      summary.textStyles.created++;
    }
    style.fontName = font;
    style.fontSize = spec.fontSize;
    style.lineHeight = { unit: 'PERCENT', value: spec.lineHeight * 100 };
    const sizeVar = sizeVars.get(spec.name.replace('Grundtone/', 'font-size/'));
    if (sizeVar) style.setBoundVariable('fontSize', sizeVar);
  }
}

/** Creates or updates Grundtone variable collections, colour styles and text styles. */
export async function syncTokens(
  figma: FigmaApi,
  tokens: TokenInput,
): Promise<SyncSummary> {
  const summary: SyncSummary = {
    collections: { created: 0, existing: 0 },
    variables: { created: 0, updated: 0, unchanged: 0 },
    paintStyles: { created: 0, updated: 0 },
    textStyles: { created: 0, updated: 0, fallbackFont: 0 },
  };
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  const allVariables = await figma.variables.getLocalVariablesAsync();

  const maps = new Map<string, Map<string, Variable>>();
  for (const spec of buildCollections(tokens)) {
    maps.set(
      spec.name,
      await syncCollection(figma, spec, collections, allVariables, summary),
    );
  }
  await syncPaintStyles(figma, maps.get('Grundtone / Color')!, summary);
  await syncTextStyles(
    figma,
    tokens,
    maps.get('Grundtone / Typography')!,
    summary,
  );
  return summary;
}

export function formatSummary(s: SyncSummary): string {
  return [
    `Collections: ${s.collections.created} created, ${s.collections.existing} existing`,
    `Variables: ${s.variables.created} created, ${s.variables.updated} updated, ${s.variables.unchanged} unchanged`,
    `Colour styles: ${s.paintStyles.created} created, ${s.paintStyles.updated} updated`,
    `Text styles: ${s.textStyles.created} created, ${s.textStyles.updated} updated` +
      (s.textStyles.fallbackFont
        ? ` (${s.textStyles.fallbackFont} used Inter: brand font not installed)`
        : ''),
  ].join('\n');
}
