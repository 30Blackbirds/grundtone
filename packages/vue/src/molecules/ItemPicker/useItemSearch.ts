import { computed, onScopeDispose, ref, shallowRef } from 'vue';
import { debounce } from '@grundtone/utils';
import type { ItemPickerItem, ItemPickerProps } from './types';

/** How long the typing must pause before `find` is called. */
const PAUSE = 200;

/**
 * What the search found, and how it goes: from the props, or from `find`, which
 * is then called when the typing pauses.
 */
export function useItemSearch<T extends ItemPickerItem>(
  props: ItemPickerProps<T>,
) {
  const found = shallowRef<T[]>([]);
  const total = ref(0);
  const loading = ref(false);
  const failed = ref(false);
  // A slow answer to an older question is dropped.
  let latest = 0;

  async function ask(query: string) {
    const mine = ++latest;
    try {
      const answer = await props.find!(query);
      if (mine !== latest) return;
      found.value = Array.isArray(answer) ? answer : answer.items;
      total.value = Array.isArray(answer) ? answer.length : answer.total;
    } catch {
      if (mine !== latest) return;
      failed.value = true;
    }
    loading.value = false;
  }
  const askLater = debounce(ask, PAUSE);

  function search(query: string) {
    if (!props.find) return;
    latest++;
    askLater.cancel();
    loading.value = true;
    // Opening the search, or trying again, is not typing.
    const now = !query || failed.value;
    failed.value = false;
    if (now) void ask(query);
    else askLater(query);
  }

  onScopeDispose(() => {
    latest++;
    askLater.cancel();
  });

  return {
    search,
    suggestions: computed(() =>
      props.find ? found.value : (props.suggestions ?? []),
    ),
    loading: computed(() => (props.find ? loading.value : !!props.loading)),
    failed: computed(() => (props.find ? failed.value : !!props.failed)),
    /** Says that there are more than those shown; undefined when there are not. */
    more: computed(() =>
      props.find && !loading.value && total.value > found.value.length
        ? props.moreText!(found.value.length, total.value)
        : undefined,
    ),
  };
}
