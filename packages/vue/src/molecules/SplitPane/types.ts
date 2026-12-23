/** `horizontal`: panes side by side; `vertical`: one above the other. */
export type SplitPaneOrientation = 'horizontal' | 'vertical';

/** Unit of `size`, `defaultSize`, `min`, `max`, `endMin`, `endMax` and `step`. */
export type SplitPaneUnit = '%' | 'px';

/**
 * Two panes with a draggable divider (WAI-ARIA window splitter). The divider
 * is a focusable separator: arrows step, Home / End go to the limits, Enter
 * collapses and restores the first pane, a double-click resets the size.
 * Pointer drag works with mouse, touch and pen.
 */
export interface SplitPaneProps {
  /** `horizontal` puts the panes side by side, `vertical` stacks them */
  orientation?: SplitPaneOrientation;
  /** Size of the first pane (v-model:size), in `unit` */
  size?: number;
  /** Size before any change, and what a double-click on the divider resets to */
  defaultSize?: number;
  /** Unit of the sizes: percent of the container or pixels */
  unit?: SplitPaneUnit;
  /** Smallest size of the first pane */
  min?: number;
  /** Largest size of the first pane */
  max?: number;
  /** Smallest size of the second pane */
  endMin?: number;
  /** Largest size of the second pane */
  endMax?: number;
  /** Keyboard step. Default 5 for `%`, 20 for `px`. */
  step?: number;
  /** Enter on the divider hides the first pane and brings it back */
  collapsible?: boolean;
  /** First pane hidden (v-model:collapsed) */
  collapsed?: boolean;
  /** Remember size and collapsed state in localStorage under this key */
  persistKey?: string;
  /** Container width in px below which the panes stack without a divider */
  stackBelow?: number;
  /** Accessible name of the divider */
  label?: string;
  /** aria-valuetext of the divider; receives the size and unit */
  valueText?: (size: number, unit: SplitPaneUnit) => string;
  /** aria-valuetext while the first pane is collapsed */
  collapsedText?: string;
}
