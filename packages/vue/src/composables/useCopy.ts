import { onScopeDispose, readonly, ref, watch, type Ref } from 'vue';

export type CopyState = 'idle' | 'copied' | 'failed';

/** How long a button says how the copy went. */
const SHOWN_FOR = 2000;

/**
 * Copies a value and says how it went for two seconds. Shared by the
 * components with a copy button. A new value starts over, so "Copied" never
 * stands next to a value that has not been copied.
 */
export function useCopy(value: () => string): {
  state: Readonly<Ref<CopyState>>;
  copy: () => Promise<boolean>;
} {
  const state = ref<CopyState>('idle');
  let timer: ReturnType<typeof setTimeout> | undefined;
  let latest = 0;

  function reset() {
    latest++;
    clearTimeout(timer);
    state.value = 'idle';
  }

  async function copy() {
    reset();
    const mine = latest;
    let ok = true;
    try {
      // Not there at all outside HTTPS and localhost.
      await navigator.clipboard.writeText(value());
    } catch {
      ok = false;
    }
    if (mine === latest) {
      state.value = ok ? 'copied' : 'failed';
      timer = setTimeout(reset, SHOWN_FOR);
    }
    return ok;
  }

  watch(value, reset);
  onScopeDispose(reset);
  return { state: readonly(state), copy };
}
