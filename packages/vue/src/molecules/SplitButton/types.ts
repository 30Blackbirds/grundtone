import type { ButtonSize, ButtonVariant } from '../../atoms/Button/types';
import type {
  OverflowMenuGroup,
  OverflowMenuItem,
} from '../OverflowMenu/types';

/** Other props of GTButton, such as `as`, and attributes go to the main button. */
export interface SplitButtonProps {
  /** The other actions, as in GTOverflowMenu (ignored when `groups` has entries) */
  items?: OverflowMenuItem[];
  /** The other actions in groups, with a line between them */
  groups?: OverflowMenuGroup[];
  /** Accessible name of the arrow. Say what the menu is for. Default 'More options' */
  menuLabel?: string;
  /** Visual style of both halves. Default 'primary' */
  variant?: Exclude<ButtonVariant, 'link' | 'unstyled'>;
  /** Size of both halves. Default 'md' */
  size?: ButtonSize;
  /** The main button cannot be used; the menu still can */
  disabled?: boolean;
  /** The menu cannot be opened; the main button still works */
  menuDisabled?: boolean;
  /** Loading state of the main button: disables it and shows a spinner */
  loading?: boolean;
  /** Both halves stand up from the surface, as in GTButton */
  raised?: boolean;
  /** As wide as its container */
  block?: boolean;
}
