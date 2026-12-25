import type { Component } from 'vue';

export type ButtonVariant =
  'primary' | 'secondary' | 'outlined' | 'negative' | 'unstyled' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonRadius = 'none' | 'sm' | 'md' | 'lg' | 'full';

export interface ButtonProps {
  /** Visual style variant */
  variant?: ButtonVariant;
  /** Size preset */
  size?: ButtonSize;
  /** Border radius using design-system radius tokens */
  rounded?: ButtonRadius;
  /**
   * Render as another element or component: a tag name (`'a'`) or a component
   * such as a router link. Anything but a native `<button>` gets no `disabled`
   * attribute; when disabled it gets `aria-disabled="true"`, no `href`/`to`,
   * `tabindex="-1"`, and click and keyboard activation are blocked.
   */
  as?: string | Component;
  /** Disabled state */
  disabled?: boolean;
  /** Loading state — disables button and shows spinner */
  loading?: boolean;
  /** Full-width button */
  block?: boolean;
  /**
   * Stands up from the surface with a thicker bottom edge and goes down while
   * pressed. No effect on `link` and `unstyled`. `.buttons-raised` on an
   * ancestor does the same for every button inside it.
   */
  raised?: boolean;
}
