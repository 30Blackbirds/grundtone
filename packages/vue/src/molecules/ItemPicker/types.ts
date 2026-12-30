import type { AutocompleteSuggestion } from '../../atoms/Autocomplete/types';

/** One thing that can be chosen. Your own fields on it are kept. */
export interface ItemPickerItem extends AutocompleteSuggestion {
  /** What is wrong with it once it is chosen, e.g. that it is deleted */
  errorText?: string;
  /** What is good to know about it once it is chosen */
  helpText?: string;
}

/** Slot props for `#item`. */
export interface ItemPickerItemSlotProps<
  T extends ItemPickerItem = ItemPickerItem,
> {
  item: T;
  index: number;
}

/** Slot props for `#actions`. */
export interface ItemPickerActionsSlotProps<
  T extends ItemPickerItem = ItemPickerItem,
> {
  item: T;
  index: number;
  disabled: boolean;
  /** Search for another in its place */
  change: () => void;
  remove: () => void;
  /** Move it one up; none for the first, and without `multiple` */
  moveUp: (() => void) | undefined;
  /** Move it one down; none for the last, and without `multiple` */
  moveDown: (() => void) | undefined;
}

/** What `find` answers: all there are, or the first of a `total`. */
export type ItemPickerFound<T extends ItemPickerItem = ItemPickerItem> =
  T[] | { items: T[]; total: number };

/** Slot props for `#panel`. */
export interface ItemPickerPanelSlotProps<
  T extends ItemPickerItem = ItemPickerItem,
> {
  /** Take this one and close the panel */
  choose: (item: T) => void;
  /** Close the panel and change nothing */
  cancel: () => void;
  /** The chosen item that is being replaced; none when one is added */
  item: T | undefined;
}

/**
 * Choose one item, or several in order, by searching for it. What is chosen is
 * shown as a row with Change and a cross.
 */
export interface ItemPickerProps<T extends ItemPickerItem = ItemPickerItem> {
  /** What is chosen (v-model), in order. A list with one item without `multiple` */
  modelValue?: T[];
  /** What the search found. Items that are chosen already are left out */
  suggestions?: T[];
  /**
   * Searches for this text, `''` when the search is opened. Use it in place of
   * `suggestions`, `loading` and `failed`: it is called when the typing pauses,
   * late answers are dropped, and an error shows `failedText`
   */
  find?: (query: string) => Promise<ItemPickerFound<T>>;
  /**
   * One line: the search box is always there, with the chosen one in it, or
   * with several as tags above it. They cannot be put in order
   */
  compact?: boolean;
  /** Marks what was searched for in the results. Not with your own `suggestion` */
  markMatch?: boolean;
  /** Several can be chosen, and put in order */
  multiple?: boolean;
  /** The most that can be chosen, with `multiple` */
  max?: number;
  /** A search is running */
  loading?: boolean;
  /** The search failed: says so, with a button that sends `search` again */
  failed?: boolean;
  /** Visible label */
  label?: string;
  /** Help text below the label */
  helpText?: string;
  /** Error message for the whole field */
  errorText?: string;
  /** Something has to be chosen */
  required?: boolean;
  /** Nothing can be changed, and nothing is sent with a form */
  disabled?: boolean;
  /** What is chosen is shown without the buttons */
  readonly?: boolean;
  /** Name in a form; the `value` of each chosen item is sent under it */
  name?: string;
  /** HTML id of the field */
  id?: string;
  /** Button that opens the search. Default 'Choose', or 'Add' with `multiple` */
  chooseText?: string;
  /** Button that replaces a chosen item. Default 'Change' */
  changeText?: string;
  /** Button that closes the search. Default 'Cancel' */
  cancelText?: string;
  /** Accessible name and placeholder of the search box. Default 'Search' */
  searchLabel?: string;
  /** Text when the search found nothing. Default 'No results' */
  noResultsText?: string;
  /** Text when the search failed. Default 'The search failed' */
  failedText?: string;
  /** Button that searches again. Default 'Try again' */
  retryText?: string;
  /** Under the results when `find` has more. Default 'The first 20 of 80. Write more to find others.' */
  moreText?: (shown: number, total: number) => string;
  /** Text while a search is running. Default 'Searching…' */
  loadingText?: string;
  /** Text in a `readonly` field where nothing is chosen. Default 'Nothing chosen' */
  emptyText?: string;
  /** Read after the label by screen readers when `required`. Default 'required' */
  requiredLabel?: string;
  /** Accessible name of an item's Change button; start it with `changeText`. Default 'Change {label}' */
  changeLabel?: (label: string) => string;
  /** Accessible name of an item's cross. Default 'Remove {label}' */
  removeLabel?: (label: string) => string;
  /** Accessible name of the cross that empties the search box, with `compact`. Default 'Clear' */
  clearLabel?: string;
  /** Said to screen readers when an item is chosen. Default '{label} chosen' */
  chosenText?: (label: string) => string;
  /** Said to screen readers when an item is removed. Default '{label} removed' */
  removedText?: (label: string) => string;
  /** Accessible name of each Move up button. Default 'Move up' */
  moveUpLabel?: string;
  /** Accessible name of each Move down button. Default 'Move down' */
  moveDownLabel?: string;
  /** Accessible name of each grip. Default 'Drag to reorder' */
  handleLabel?: string;
  /** Said to screen readers when an item is moved. Default '{label}, moved to position 1 of 3' */
  movedText?: (label: string, position: number, total: number) => string;
}
