import type { ButtonSize, ButtonVariant } from '../Button/types';
import type { TooltipPosition } from '../Tooltip/types';

/** Other props of GTButton, such as `as` and `raised`, go to the button. */
export interface IconButtonProps {
  /** Icon name from the icon registry */
  icon: string;
  /** What the button does: its accessible name, and the text of its tooltip */
  label: string;
  /** Visual style variant. Default 'outlined' */
  variant?: Exclude<ButtonVariant, 'link'>;
  /** Size preset; as high as a GTButton of the same size. Default 'md' */
  size?: ButtonSize;
  /** Disabled state */
  disabled?: boolean;
  /** Loading state: disables the button and shows a spinner */
  loading?: boolean;
  /** Preferred side of the tooltip; it flips when there is no room. Default 'top' */
  tooltipPosition?: TooltipPosition;
}
