import { useAttrs } from 'vue';

/** What is about the whole field; listeners there hear what bubbles up. */
const ON_FRAME = /^(class|style|hidden|inert|data-.*|on[A-Z].*)$/;

/**
 * Shares the attributes that are not props between the frame of a field and the
 * control in it. `maxlength`, `aria-*` and the like only work on the control.
 *
 * The component must set `inheritAttrs: false`. These are functions to call in
 * the template and not computed: Vue does not track attributes added later.
 *
 * @param alsoOnFrame Names that belong to the frame in this component too.
 */
export function useControlAttrs(
  alsoOnFrame: (name: string) => boolean = () => false,
) {
  const attrs = useAttrs();

  const pick = (frame: boolean) =>
    Object.fromEntries(
      Object.entries(attrs).filter(
        ([name]) => (ON_FRAME.test(name) || alsoOnFrame(name)) === frame,
      ),
    );

  return {
    frameAttrs: () => pick(true),
    controlAttrs: () => pick(false),
    /** The field's own help or error text, and what the consumer points at. */
    describedBy: (own?: string) =>
      [own, attrs['aria-describedby']].filter(Boolean).join(' ') || undefined,
    /**
     * The field's own error first, then what the consumer says.
     *
     * @param otherwise What the field has when neither says anything.
     */
    invalid: (own: boolean, otherwise?: 'false') =>
      own ? 'true' : (attrs['aria-invalid'] ?? otherwise),
  };
}
