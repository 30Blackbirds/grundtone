// Keyboard helpers: parse key combinations, label them per platform, match
// them against keyboard events and tell whether an event target is a place the
// user types text. Pure, and safe to import on the server.

/** Platform used to label modifier keys. `auto` detects it after mount. */
export type KbdPlatform = 'auto' | 'apple' | 'other';

/** A key combination: `'mod+k'` or `['mod', 'k']`. */
export type KbdKeys = string | string[];

/** Accessible names for named keys, keyed by the lower-case key. */
export type KbdKeyNames = Partial<Record<string, string>>;

/**
 * Splits a combination into keys. `'mod+k'` gives `['mod', 'k']`; a trailing
 * `+` is the plus key itself, so `'mod++'` gives `['mod', '+']`.
 */
export function parseKeys(keys: KbdKeys): string[] {
  if (Array.isArray(keys)) return keys.filter(k => k !== '');
  const out: string[] = [];
  let rest = keys.trim();
  while (rest.length) {
    const i = rest.indexOf('+', 1);
    if (i === -1) {
      out.push(rest);
      break;
    }
    out.push(rest.slice(0, i));
    rest = rest.slice(i + 1);
  }
  return out.map(k => k.trim()).filter(k => k !== '');
}

const ALIASES: Record<string, string> = {
  cmd: 'mod',
  command: 'mod',
  meta: 'mod',
  control: 'ctrl',
  option: 'alt',
  opt: 'alt',
  return: 'enter',
  escape: 'esc',
  arrowup: 'up',
  arrowdown: 'down',
  arrowleft: 'left',
  arrowright: 'right',
};

/** The canonical lower-case name of a key (`Cmd` -> `mod`, `Escape` -> `esc`). */
export function normaliseKey(key: string): string {
  const k = key.toLowerCase();
  return ALIASES[k] ?? k;
}

/**
 * True on macOS, iOS and iPadOS. Reads `navigator` only when it exists, so it
 * is safe to import on the server; call it after mount to avoid a hydration
 * mismatch.
 */
export function isApplePlatform(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & {
    userAgentData?: { platform?: string };
  };
  const platform =
    nav.userAgentData?.platform || nav.platform || nav.userAgent || '';
  return /mac|iphone|ipad|ipod/i.test(platform);
}

const APPLE_SYMBOLS: Record<string, string> = {
  mod: '⌘',
  shift: '⇧',
  alt: '⌥',
  ctrl: '⌃',
};

const OTHER_SYMBOLS: Record<string, string> = {
  mod: 'Ctrl',
  shift: 'Shift',
  alt: 'Alt',
  ctrl: 'Ctrl',
};

const SHARED_SYMBOLS: Record<string, string> = {
  enter: '↵',
  esc: 'Esc',
  up: '↑',
  down: '↓',
  left: '←',
  right: '→',
  tab: 'Tab',
  backspace: '⌫',
  delete: 'Del',
};

const APPLE_NAMES: Record<string, string> = {
  mod: 'Command',
  shift: 'Shift',
  alt: 'Option',
  ctrl: 'Control',
};

const OTHER_NAMES: Record<string, string> = {
  mod: 'Ctrl',
  shift: 'Shift',
  alt: 'Alt',
  ctrl: 'Ctrl',
};

/** Default accessible names for keys whose symbol is not a word (Danish). */
export const DEFAULT_KEY_NAMES: Record<string, string> = {
  enter: 'Enter',
  esc: 'Escape',
  up: 'Pil op',
  down: 'Pil ned',
  left: 'Pil venstre',
  right: 'Pil højre',
  tab: 'Tab',
  backspace: 'Backspace',
  delete: 'Delete',
  space: 'Mellemrum',
};

function display(key: string): string {
  return key.length === 1
    ? key.toUpperCase()
    : key[0]!.toUpperCase() + key.slice(1);
}

/** Visible symbol and accessible name of one key. */
export function describeKey(
  key: string,
  apple: boolean,
  names: KbdKeyNames = {},
): { symbol: string; name: string } {
  const k = normaliseKey(key);
  const symbol =
    (apple ? APPLE_SYMBOLS[k] : OTHER_SYMBOLS[k]) ??
    SHARED_SYMBOLS[k] ??
    (k === 'space' ? (names.space ?? DEFAULT_KEY_NAMES.space!) : display(key));
  const name =
    names[k] ??
    (apple ? APPLE_NAMES[k] : OTHER_NAMES[k]) ??
    DEFAULT_KEY_NAMES[k] ??
    display(key);
  return { symbol, name };
}

/**
 * True when a keyboard event matches the combination. `mod` is the Command key
 * on Apple platforms and Ctrl elsewhere; modifiers not named must be up.
 */
export function matchesKeys(
  e: KeyboardEvent,
  keys: KbdKeys,
  apple: boolean,
): boolean {
  const parts = parseKeys(keys).map(normaliseKey);
  const want = {
    meta: false,
    ctrl: false,
    alt: false,
    shift: false,
  };
  let main: string | undefined;
  for (const part of parts) {
    if (part === 'mod') want[apple ? 'meta' : 'ctrl'] = true;
    else if (part === 'ctrl') want.ctrl = true;
    else if (part === 'alt') want.alt = true;
    else if (part === 'shift') want.shift = true;
    else main = part;
  }
  if (
    e.metaKey !== want.meta ||
    e.ctrlKey !== want.ctrl ||
    e.altKey !== want.alt ||
    e.shiftKey !== want.shift
  )
    return false;
  return main === undefined || normaliseKey(e.key) === main;
}

/** The visible symbol of one key on the given platform (`mod` is ⌘ or Ctrl). */
export function keyLabel(
  key: string,
  apple: boolean,
  names: KbdKeyNames = {},
): string {
  return describeKey(key, apple, names).symbol;
}

/** Input types that are controls, not places to type text. */
const NON_TEXT_INPUT_TYPES = new Set([
  'checkbox',
  'radio',
  'button',
  'submit',
  'reset',
  'image',
  'file',
  'range',
  'color',
]);

/**
 * True when the event target is somewhere the user types: a text-like
 * `input`, a `textarea`, a `select`, a `contenteditable` element (or anything
 * inside one), or an element with `role="textbox"` or `role="combobox"`.
 * Checkbox, radio and button inputs are not typing targets. Use it to keep
 * single-key shortcuts from firing while someone is typing.
 */
export function isTypingTarget(target: EventTarget | null): boolean {
  if (typeof Element === 'undefined' || !(target instanceof Element))
    return false;
  const tag = target.tagName.toLowerCase();
  if (tag === 'textarea' || tag === 'select') return true;
  if (tag === 'input') {
    const type = (target.getAttribute('type') ?? 'text').toLowerCase();
    return !NON_TEXT_INPUT_TYPES.has(type);
  }
  const role = target.getAttribute('role')?.toLowerCase();
  if (role === 'textbox' || role === 'combobox') return true;
  return (
    target.closest('[contenteditable]:not([contenteditable="false"])') !== null
  );
}
