import type { KbdKeyNames, KbdKeys, KbdPlatform } from '@grundtone/utils';

export type KbdSize = 'sm' | 'md';

/**
 * A keycap, or a row of keycaps for a combination. Modifiers follow the
 * platform: `mod` is ⌘ on Apple platforms and Ctrl elsewhere.
 */
export interface KbdProps {
  /** Keys: `'mod+k'` or `['mod', 'k']`. Named keys: mod, shift, alt, ctrl, enter, esc, up, down, left, right, tab, space */
  keys: KbdKeys;
  /** Accessible name for the whole combination. Default: the key names joined, e.g. "Command K" / "Ctrl K" */
  label?: string;
  /** Accessible names per key, e.g. `{ up: 'Arrow up' }`. Default 'Up arrow', 'Down arrow', 'Left arrow', 'Right arrow', 'Space' */
  keyNames?: KbdKeyNames;
  /** `auto` renders the non-Apple form on the server and switches after mount */
  platform?: KbdPlatform;
  /** Keycap size */
  size?: KbdSize;
}
