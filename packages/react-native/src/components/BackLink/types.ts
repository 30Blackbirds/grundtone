export interface BackLinkProps {
  /** Link text (optional on RN — shows chevron icon alone if omitted) */
  label?: string;
  /** Name read by screen readers; defaults to `label`, else 'Back' */
  accessibilityLabel?: string;
  /** Navigation callback */
  onPress: () => void;
}
