import { describe, expect, it } from 'vitest';
import { formatSummary, syncTokens, type FigmaApi } from './sync';
import { grundtoneTokens } from './tokens';

/** Minimal in-memory stand-in for the parts of the Figma API the sync uses. */
function fakeFigma(opts: { missingFonts?: string[] } = {}) {
  let id = 0;
  const collections: any[] = [];
  const variables: any[] = [];
  const paintStyles: any[] = [];
  const textStyles: any[] = [];
  const api = {
    variables: {
      getLocalVariableCollectionsAsync: async () => [...collections],
      getLocalVariablesAsync: async () => [...variables],
      createVariableCollection(name: string) {
        const c: any = {
          id: `c${++id}`,
          name,
          modes: [{ modeId: `m${++id}`, name: 'Mode 1' }],
          renameMode(modeId: string, n: string) {
            this.modes.find((m: any) => m.modeId === modeId).name = n;
          },
          addMode(n: string) {
            this.modes.push({ modeId: `m${++id}`, name: n });
          },
        };
        collections.push(c);
        return c;
      },
      createVariable(name: string, collection: any, type: string) {
        const v: any = {
          id: `v${++id}`,
          name,
          resolvedType: type,
          variableCollectionId: collection.id,
          valuesByMode: {},
          setValueForMode(modeId: string, value: unknown) {
            this.valuesByMode[modeId] = value;
          },
        };
        variables.push(v);
        return v;
      },
      setBoundVariableForPaint: (paint: any, _f: string, variable: any) => ({
        ...paint,
        boundVariables: { color: { id: variable.id } },
      }),
    },
    getLocalPaintStylesAsync: async () => [...paintStyles],
    getLocalTextStylesAsync: async () => [...textStyles],
    createPaintStyle() {
      const s: any = { name: '', paints: [] };
      paintStyles.push(s);
      return s;
    },
    createTextStyle() {
      const s: any = { name: '', setBoundVariable() {} };
      textStyles.push(s);
      return s;
    },
    loadFontAsync: async (f: { family: string }) => {
      if (opts.missingFonts?.includes(f.family))
        throw new Error('missing font');
    },
  };
  return {
    api: api as unknown as FigmaApi,
    collections,
    variables,
    paintStyles,
    textStyles,
  };
}

describe('syncTokens', () => {
  it('creates collections, variables and styles on first run', async () => {
    const f = fakeFigma();
    const s = await syncTokens(f.api, grundtoneTokens);
    expect(f.collections.map(c => c.name)).toEqual([
      'Grundtone / Color',
      'Grundtone / Spacing',
      'Grundtone / Radius',
      'Grundtone / Typography',
    ]);
    expect(f.collections[0].modes.map((m: any) => m.name)).toEqual([
      'Light',
      'Dark',
    ]);
    expect(f.collections[1].modes.map((m: any) => m.name)).toEqual(['Default']);
    expect(s.variables.created).toBe(f.variables.length);
    expect(s.variables.updated + s.variables.unchanged).toBe(0);
    expect(f.paintStyles).toHaveLength(
      Object.keys(grundtoneTokens.colorsLight).length,
    );
    expect(f.textStyles.length).toBeGreaterThan(0);
  });

  it('is idempotent: a second run creates nothing and changes nothing', async () => {
    const f = fakeFigma();
    await syncTokens(f.api, grundtoneTokens);
    const counts = [
      f.collections.length,
      f.variables.length,
      f.paintStyles.length,
      f.textStyles.length,
    ];
    const second = await syncTokens(f.api, grundtoneTokens);
    expect([
      f.collections.length,
      f.variables.length,
      f.paintStyles.length,
      f.textStyles.length,
    ]).toEqual(counts);
    expect(second.collections.created).toBe(0);
    expect(second.variables).toMatchObject({ created: 0, updated: 0 });
    expect(second.variables.unchanged).toBe(f.variables.length);
    expect(second.paintStyles.created + second.textStyles.created).toBe(0);
  });

  it('updates a changed value in place instead of duplicating', async () => {
    const f = fakeFigma();
    await syncTokens(f.api, grundtoneTokens);
    const before = f.variables.length;
    const changed = {
      ...grundtoneTokens,
      spacing: { ...grundtoneTokens.spacing, md: '1.25rem' },
    };
    const s = await syncTokens(f.api, changed);
    expect(f.variables).toHaveLength(before);
    expect(s.variables.updated).toBe(1);
    const md = f.variables.find(v => v.name === 'spacing/md');
    expect(Object.values(md.valuesByMode)).toEqual([20]);
  });

  it('falls back to Inter when the brand font is missing', async () => {
    const f = fakeFigma({ missingFonts: ['IBM Plex Sans'] });
    const s = await syncTokens(f.api, grundtoneTokens);
    expect(s.textStyles.fallbackFont).toBe(s.textStyles.created);
    expect(formatSummary(s)).toContain('used Inter');
  });
});
