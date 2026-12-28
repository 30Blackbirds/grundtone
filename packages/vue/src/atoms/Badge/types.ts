export type BadgeVariant = 'info' | 'success' | 'warning' | 'error' | 'neutral';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps {
  /** Visual variant */
  variant?: BadgeVariant;
  /** A thin line around the text and no fill, where a filled badge is too heavy */
  outlined?: boolean;
  /** Size */
  size?: BadgeSize;
  /** Icon name from the icon registry (renders GTIcon) */
  icon?: string;
  /** Show a colored dot indicator before the text */
  dot?: boolean;
  /** Accessible label (overrides slot text for screen readers) */
  ariaLabel?: string;
}
