export interface OverflowMenuItem {
  /** Display label */
  label: string;
  /** Value (emitted on select) */
  value?: string;
  /** Link href: renders a real <a> that navigates (and still emits select) */
  href?: string;
  /** Link target, e.g. `_blank` (href items only) */
  target?: string;
  /** Link rel. Default `noopener noreferrer` when target is `_blank` */
  rel?: string;
  /** Destructive action styling */
  danger?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Active/checked state (for sort menus) */
  active?: boolean;
  /**
   * On/off item: `menuitemcheckbox` with `aria-checked`, and a check column in
   * the menu. Set it on every item that can be checked, also when false
   * (items without href only)
   */
  checked?: boolean;
  /** Second line under the label, e.g. a role or a location */
  description?: string;
  /** Avatar shown before the label (rendered with GTAvatar, decorative) */
  avatar?: OverflowMenuItemAvatar;
  /** The item is the current choice, e.g. the selected workspace: check mark + aria-current */
  current?: boolean;
  /** Show an unread / new-activity dot */
  dot?: boolean;
  /** Leading icon (GTIcon name from the provided registry), decorative */
  icon?: string;
  /** Short trailing text, e.g. a count or a shortcut. Read as the item's description */
  hint?: string;
  /** Screen-reader text for the hint when the visible hint is not enough, e.g. "3 unread" */
  hintLabel?: string;
}

/** A labelled group of items. Groups are separated by a separator. */
export interface OverflowMenuGroup {
  /** Visible group label (names the group for screen readers) */
  label?: string;
  /** Items in the group */
  items: OverflowMenuItem[];
}

/** Slot props for `#trigger` */
export interface OverflowMenuTriggerSlotProps {
  /** Whether the menu is open */
  open: boolean;
}

export interface OverflowMenuItemAvatar {
  /** Name the initials are derived from */
  name?: string;
  /** Explicit initials */
  initials?: string;
  /** Photo URL (falls back to initials) */
  src?: string;
  /** `square` for organisation or place logos */
  shape?: 'circle' | 'square';
}

export interface OverflowMenuProps {
  /**
   * Whether the menu is open (v-model:open). Leave it out and the menu keeps
   * its own state
   */
  open?: boolean;
  /** Menu items (ignored when `groups` has entries) */
  items?: OverflowMenuItem[];
  /** Grouped items with optional visible labels, separated by separators */
  groups?: OverflowMenuGroup[];
  /** Trigger label text (optional — icon-only by default) */
  label?: string;
  /** The trigger cannot be used. An open menu closes, and stays closed */
  disabled?: boolean;
  /** Classes on the trigger in place of its own look, e.g. those of a button */
  triggerClass?: string;
  /** Side of the trigger the panel lines up with. The other side when there is no room */
  align?: 'left' | 'right';
  /** Accessible label for the trigger. Default 'More options' */
  ariaLabel?: string;
  /** Screen-reader text for the unread dot on an item and on the trigger. Default 'new activity' */
  dotLabel?: string;
  /** Also show the dot on the closed trigger while any item has one */
  triggerDot?: boolean;
  /**
   * Role of the trigger. `menuitem` makes the menu a submenu of a surrounding
   * `role="menubar"`; GTMenuBar sets it
   */
  triggerRole?: 'menuitem';
  /** Tab index of the trigger, for a surrounding widget with one tab stop */
  triggerTabindex?: number;
}
