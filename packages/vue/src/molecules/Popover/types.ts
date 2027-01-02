import type { ButtonSize, ButtonVariant } from '../../atoms/Button/types';

/** Attributes such as `aria-label` and `id` go to the trigger. */
export interface PopoverProps {
  /**
   * Whether the panel is open (v-model:open). Leave it out and the popover
   * keeps its own state
   */
  open?: boolean;
  /** Text of the trigger; the `trigger` slot replaces it */
  label?: string;
  /** Accessible name of the panel. Default: the name of the trigger */
  panelLabel?: string;
  /** The trigger cannot be used. An open panel closes, and stays closed */
  disabled?: boolean;
  /** Style of the trigger, as GTButton. Default 'outlined' */
  variant?: Exclude<ButtonVariant, 'link'>;
  /** Size of the trigger, as GTButton. Default 'md' */
  size?: ButtonSize;
  /** Classes on the trigger in place of the look of a button */
  triggerClass?: string;
  /** Side the panel opens to. The other side when there is no room. Default 'bottom' */
  position?: 'top' | 'bottom';
  /** Where the panel lines up with the trigger; it stays in the window. Default 'left' */
  align?: 'left' | 'center' | 'right';
  /** Selector of what takes focus on opening, in place of the first control */
  initialFocus?: string;
}

export interface PopoverTriggerSlotProps {
  /** Whether the panel is open */
  open: boolean;
}

export interface PopoverSlotProps {
  /** Close the panel and give focus back to the trigger */
  close: () => void;
}
