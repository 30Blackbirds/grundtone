export type TabsVariant = 'underline' | 'segment' | 'pill';
export type TabsSize = 'sm' | 'md';
export type TabsOrientation = 'horizontal' | 'vertical';

export interface TabItem {
  /** Unique identifier — used for panel matching and v-model */
  id: string;
  /** Tab label text */
  label: string;
  /** Optional icon name from the icon registry */
  icon?: string;
}

/** Gets the wanted tab and the current one; `false` keeps the current one. */
export type TabsBeforeChange = (
  to: string,
  from: string,
) => boolean | void | Promise<boolean | void>;

export interface TabsProps {
  /** Tab definitions */
  tabs: TabItem[];
  /** Active tab ID (v-model) */
  modelValue?: string;
  /** Visual variant */
  variant?: TabsVariant;
  /** `vertical` puts the tab list to the left of the panel. Default `horizontal` */
  orientation?: TabsOrientation;
  /** `sm` for tight places, such as a side panel. Default `md` */
  size?: TabsSize;
  /** Tabs that do not fit go to the next line instead of scrolling. Not when `vertical` */
  wrap?: boolean;
  /**
   * `segment`: the tabs are only as wide as their text, instead of sharing the
   * whole width
   */
  fit?: boolean;
  /**
   * What is in the `controls` slot stays on one line and shrinks, instead of
   * wrapping when it is narrow
   */
  controlsNowrap?: boolean;
  /**
   * Shows the icons alone, with the label as a tooltip and as the accessible
   * name. A tab without an icon keeps its text.
   */
  iconOnly?: boolean;
  /** Side of the panel the list is on when `vertical`. Default `start` */
  listPosition?: 'start' | 'end';
  /** Accessible label for the tab list. Default `Tabs` */
  ariaLabel?: string;
  /**
   * Asked before another tab is chosen. Return `false`, or a promise of it, to
   * stay on the current tab, for example while there are unsaved changes.
   */
  beforeChange?: TabsBeforeChange;
}

export interface TabPanelProps {
  /** Must match a TabItem.id */
  id: string;
}
