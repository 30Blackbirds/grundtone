import { onBeforeUnmount, onMounted, type Ref } from 'vue';
import {
  isApplePlatform,
  isTypingTarget,
  matchesKeys,
  normaliseKey,
  parseKeys,
  type KbdKeys,
} from '@grundtone/utils';

/**
 * Toggles `open` on a global shortcut, `mod+k` by default (⌘K on Apple
 * platforms, Ctrl+K elsewhere). Listens on the document from mount to unmount,
 * so it does nothing on the server. Call it in the component that owns `open`.
 *
 * While focus is in a text field (see `isTypingTarget`) the shortcut is
 * skipped, unless the chord includes `mod`: ⌘K / Ctrl+K still opens the palette
 * from a field, a bare key such as `/` does not steal typed text.
 */
export function useCommandPaletteShortcut(
  open: Ref<boolean>,
  keys: KbdKeys = 'mod+k',
): void {
  let apple = false;
  const hasMod = parseKeys(keys).some(k => normaliseKey(k) === 'mod');

  function onKeydown(e: KeyboardEvent) {
    if (e.repeat || e.defaultPrevented) return;
    if (!matchesKeys(e, keys, apple)) return;
    if (!hasMod && isTypingTarget(e.target)) return;
    e.preventDefault();
    open.value = !open.value;
  }

  onMounted(() => {
    apple = isApplePlatform();
    document.addEventListener('keydown', onKeydown);
  });

  onBeforeUnmount(() => {
    document.removeEventListener('keydown', onKeydown);
  });
}
