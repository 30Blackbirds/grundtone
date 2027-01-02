export interface ToggleGroupOption {
  /** Option value */
  value: string;
  /** Display label; with `iconOnly` the accessible name and the tooltip */
  label: string;
  /** Icon name from the icon registry */
  icon?: string;
  /** Disabled state for this option */
  disabled?: boolean;
}

export interface ToggleGroupProps<T extends string | string[] = string> {
  /** The chosen value, or with `multiple` the chosen values (v-model) */
  modelValue?: T;
  /** Available options */
  options: ToggleGroupOption[];
  /** Any number can be on. Without it exactly one is */
  multiple?: boolean;
  /** Accessible name of the group: what is chosen here. Always give it one */
  ariaLabel?: string;
  /** As high as a GTButton of the same size. Default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** Shows the icons alone. An option without an icon keeps its text */
  iconOnly?: boolean;
  /** As wide as its container, with options of equal width */
  block?: boolean;
  /** Disable all options */
  disabled?: boolean;
  /** HTML name attribute, for a form. Generated for a single choice */
  name?: string;
}
