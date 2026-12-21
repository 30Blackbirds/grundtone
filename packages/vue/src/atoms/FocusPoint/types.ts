/** A focal point in relative coordinates: 0..1 from the left and from the top. */
export interface FocusPointValue {
  x: number;
  y: number;
}

/**
 * An image with a focal marker the user places by click or tap and moves with
 * the arrow keys. The value is relative, so it survives any crop or size.
 */
export interface FocusPointProps {
  /** Focal point, or null when none is set (v-model) */
  modelValue?: FocusPointValue | null;
  /** Image URL */
  src: string;
  /** Alternative text for the image */
  alt?: string;
  /** Visible label, also the accessible name of the control */
  label?: string;
  /** Visible instructions under the image, also the control's description */
  hint?: string;
  /** Read-only: the point is shown and can be focused but not changed */
  disabled?: boolean;
  /** Spoken value: receives the point (or null) and returns the text */
  valueText?: (value: FocusPointValue | null) => string;
  /** HTML id of the control */
  id?: string;
}
