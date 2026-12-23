import type { RefObject } from 'react';
import type { ScrollView } from 'react-native';

export interface BackToTopProps {
  /** Label text (optional on mobile — icon only if omitted) */
  label?: string;
  /** Name read by screen readers; defaults to `label`, else 'Back to top' */
  accessibilityLabel?: string;
  /** Ref to the ScrollView to scroll */
  scrollRef: RefObject<ScrollView | null>;
}
