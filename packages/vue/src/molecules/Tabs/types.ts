export type TabsVariant = 'underline' | 'segment' | 'pill';
export type TabsOrientation = 'horizontal' | 'vertical';

export interface TabItem {
  /** Unique identifier — used for panel matching and v-model */
  id: string;
  /** Tab label text */
  label: string;
  /** Optional icon name from the icon registry */
  icon?: string;
}

export interface TabsProps {
  /** Tab definitions */
  tabs: TabItem[];
  /** Active tab ID (v-model) */
  modelValue?: string;
  /** Visual variant */
  variant?: TabsVariant;
  /** `vertical` puts the tab list to the left of the panel. Default `horizontal` */
  orientation?: TabsOrientation;
  /** Accessible label for the tab list. Default `Tabs` */
  ariaLabel?: string;
}

export interface TabPanelProps {
  /** Must match a TabItem.id */
  id: string;
}
