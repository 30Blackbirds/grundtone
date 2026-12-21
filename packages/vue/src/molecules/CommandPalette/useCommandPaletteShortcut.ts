import { onBeforeUnmount, onMounted, type Ref } from 'vue';
import {
  isApplePlatform,
  matchesKeys,
  type KbdKeys,
} from '../../atoms/Kbd/keys';

/**
 * Toggles `open` on a global shortcut, `mod+k` by default (⌘K on Apple
 * platforms, Ctrl+K elsewhere). Listens on the document from mount to unmount,
 * so it does nothing on the server. Call it in the component that owns `open`.
 */
export function useCommandPaletteShortcut(
  open: Ref<boolean>,
  keys: KbdKeys = 'mod+k',
): void {
  let apple = false;

  function onKeydown(e: KeyboardEvent) {
    if (e.repeat || e.defaultPrevented) return;
    if (!matchesKeys(e, keys, apple)) return;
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
