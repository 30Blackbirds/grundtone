export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';
export type TooltipTrigger = 'click' | 'hover';

export interface TooltipProps {
  /** Tooltip text content */
  content: string;
  /** Preferred position (auto-flips if no space) */
  position?: TooltipPosition;
  /** Trigger mode */
  trigger?: TooltipTrigger;
  /** Hover delay in ms (only for trigger="hover") */
  delay?: number;
  /** It only repeats the name of what it is on: screen readers skip it */
  decorative?: boolean;
}
