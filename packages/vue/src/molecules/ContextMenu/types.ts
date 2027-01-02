import type {
  OverflowMenuGroup,
  OverflowMenuItem,
} from '../OverflowMenu/types';

export interface ContextMenuProps {
  /** Menu items, as GTOverflowMenu (ignored when `groups` has entries) */
  items?: OverflowMenuItem[];
  /** Grouped items with optional visible labels, separated by separators */
  groups?: OverflowMenuGroup[];
  /** Accessible name of the menu. Default 'Actions' */
  ariaLabel?: string;
  /** Leaves the browser's own menu in place */
  disabled?: boolean;
  /** Screen-reader text for the unread dot on an item. Default 'new activity' */
  dotLabel?: string;
}
