import { computed } from 'vue';

export interface CharCountProps {
  modelValue?: string;
  /** Maximum character count (shows counter) */
  maxChars?: number;
  counterText: (remaining: number, max: number) => string;
  overLimitText: (over: number, max: number) => string;
}

const characters = (count: number) =>
  `${count} ${count === 1 ? 'character' : 'characters'}`;

export const defaultCounterText = (remaining: number) =>
  `${characters(remaining)} remaining`;

export const defaultOverLimitText = (over: number) =>
  `${characters(over)} over the limit`;

/** The count under a text field with `maxChars`. It counts and stops nothing. */
export function useCharCount(props: CharCountProps) {
  const remaining = computed(() =>
    // Spread, not `length`: an emoji is one character, not two.
    props.maxChars ? props.maxChars - [...(props.modelValue ?? '')].length : 0,
  );
  const isOverLimit = computed(() => remaining.value < 0);

  /** What the counter says; undefined without `maxChars`. */
  const countText = computed(() => {
    if (!props.maxChars) return undefined;
    return isOverLimit.value
      ? props.overLimitText(-remaining.value, props.maxChars)
      : props.counterText(remaining.value, props.maxChars);
  });

  return { isOverLimit, countText };
}
