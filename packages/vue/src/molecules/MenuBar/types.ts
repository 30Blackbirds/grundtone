import type { OverflowMenuItem } from '../OverflowMenu';

/** A command in a menu. The shared fields are those of GTOverflowMenu items. */
export interface MenuBarItem extends Pick<
  OverflowMenuItem,
  | 'label'
  | 'value'
  | 'href'
  | 'target'
  | 'rel'
  | 'disabled'
  | 'danger'
  | 'checked'
  | 'icon'
> {
  /** Shortcut text, right-aligned, e.g. `⌘S`. Shown only: bind the keys yourself */
  shortcut?: string;
  /** Screen-reader text for the shortcut, e.g. "Command S" */
  shortcutLabel?: string;
  /** Called when the item is chosen, before the bar emits `select` */
  onSelect?: () => void;
  separator?: never;
}

/** A line between two groups of items */
export interface MenuBarSeparator {
  separator: true;
}

export type MenuBarEntry = MenuBarItem | MenuBarSeparator;

/** One top-level item and the menu it opens */
export interface MenuBarMenu {
  /** Text in the bar */
  label: string;
  /** Your own id for the menu, e.g. to recognise it in `select` */
  value?: string;
  /** Items and separators in the menu */
  items: MenuBarEntry[];
}

/** Slot props for `#label` */
export interface MenuBarLabelSlotProps {
  menu: MenuBarMenu;
  /** Whether this menu is open */
  open: boolean;
}

/** Application menu bar (File, Edit, View …) following the WAI-ARIA menubar pattern. */
export interface MenuBarProps {
  /** The menus, from left to right */
  menus: MenuBarMenu[];
  /** Accessible name of the menu bar. Default 'Menu bar' */
  ariaLabel?: string;
}
