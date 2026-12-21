import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * What a component folder exposes besides its props: emitted events, slots and
 * instance members, read from the `.vue` files that `index.ts` exports. Props
 * come from `buildCatalog` (packages/mcp), which already reads `types.ts`.
 */
export interface ComponentApi {
  emits: string[];
  /** Slot names; `default` for the unnamed slot. */
  slots: string[];
  /** Slot name prefixes for slots named at runtime, e.g. `content-`. */
  slotPrefixes: string[];
  exposed: string[];
}

const KEY = String.raw`['"]?([\w:-]+)['"]?`;

/** The text between the brackets that follow `start`, which opens one. */
function balanced(text: string, start: number): string {
  let depth = 0;
  for (let i = start; i < text.length; i++) {
    if (text[i] === '{') depth++;
    else if (text[i] === '}' && --depth === 0) return text.slice(start + 1, i);
  }
  return '';
}

/** Top-level keys of a type literal such as `{ 'a:b': [x: number]; c?: () => void }`. */
function typeKeys(body: string): string[] {
  const keys: string[] = [];
  let depth = 0;
  for (const line of body.split('\n')) {
    const key = depth === 0 && line.match(new RegExp(`^\\s*${KEY}\\??\\s*:`));
    if (key) keys.push(key[1]);
    for (const ch of line) {
      if ('{[('.includes(ch)) depth++;
      else if ('}])'.includes(ch)) depth--;
    }
  }
  return keys;
}

function macroBody(script: string, macro: string): string {
  const at = script.search(new RegExp(`${macro}\\s*<`));
  if (at < 0) return '';
  return balanced(script, script.indexOf('{', at));
}

export function readVueApi(source: string): ComponentApi {
  const script = source.match(/<script[^>]*>([\s\S]*?)<\/script>/)?.[1] ?? '';
  const template = source.slice(source.indexOf('</script>'));
  const slots = new Set(typeKeys(macroBody(script, 'defineSlots')));
  const slotPrefixes = new Set<string>();
  for (const [, attrs = ''] of template.matchAll(/<slot\b([^>]*)\/?>/g)) {
    const name = attrs.match(/(?<![:\w])name="([^"]+)"/);
    const dynamic = attrs.match(/:name="`([^`$]*)\$\{/);
    if (name) slots.add(name[1]);
    else if (dynamic) slotPrefixes.add(dynamic[1]);
    else slots.add('default');
  }
  const exposed = script.match(/defineExpose\(\{([^}]*)\}\)/)?.[1] ?? '';
  return {
    emits: typeKeys(macroBody(script, 'defineEmits')),
    slots: [...slots],
    slotPrefixes: [...slotPrefixes],
    exposed: exposed.match(/\w+/g) ?? [],
  };
}

/** Merge the API of every `.vue` file a folder's `index.ts` exports. */
export function readFolderApi(folderDir: string): ComponentApi {
  const index = readFileSync(join(folderDir, 'index.ts'), 'utf8');
  const files = [...index.matchAll(/from '\.\/(\w+)\.vue'/g)].map(m => m[1]);
  const merged: ComponentApi = {
    emits: [],
    slots: [],
    slotPrefixes: [],
    exposed: [],
  };
  for (const file of files) {
    const api = readVueApi(
      readFileSync(join(folderDir, `${file}.vue`), 'utf8'),
    );
    for (const key of Object.keys(merged) as (keyof ComponentApi)[])
      merged[key] = [...new Set([...merged[key], ...api[key]])];
  }
  return merged;
}
