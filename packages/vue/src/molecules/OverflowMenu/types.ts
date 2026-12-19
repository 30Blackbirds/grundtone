export interface OverflowMenuItem {
  /** Display label */
  label: string;
  /** Value (emitted on select) */
  value?: string;
  /** Link href (renders as <a>) */
  href?: string;
  /** Destructive action styling */
  danger?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Active/checked state (for sort menus) */
  active?: boolean;
  /** Second line under the label, e.g. a role or a location */
  description?: string;
  /** Avatar shown before the label (rendered with GTAvatar, decorative) */
  avatar?: OverflowMenuItemAvatar;
  /** The item is the current choice, e.g. the selected workspace: check mark + aria-current */
  current?: boolean;
  /** Show an unread / new-activity dot */
  dot?: boolean;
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
  /** Menu items */
  items: OverflowMenuItem[];
  /** Trigger label text (optional — icon-only by default) */
  label?: string;
  /** Panel alignment relative to trigger */
  align?: 'left' | 'right';
  /** Accessible label for the trigger */
  ariaLabel?: string;
  /** Screen-reader text for an item's unread dot */
  dotLabel?: string;
}
