import type { KbdKeyNames } from '@grundtone/utils';
import type {
  ModalCloseIcon,
  ModalClosePosition,
  ModalSize,
  ModalTitleAlign,
  ModalTransition,
  ModalVariant,
} from '../Modal/types';

/** One command in the palette. */
export interface CommandPaletteItem {
  /** Unique id (used for the option id and emitted with the item) */
  id: string;
  /** Visible title, also what the built-in filter matches */
  title: string;
  /** Second line, e.g. where the command leads. Matched by the built-in filter */
  detail?: string;
  /** Leading icon (GTIcon name from the provided registry), decorative */
  icon?: string;
  /** Shown but cannot be chosen; skipped by the arrow keys */
  disabled?: boolean;
}

/** A labelled group of commands. Groups without matches are hidden. */
export interface CommandPaletteGroup {
  /** Visible group heading, names the group for screen readers */
  label: string;
  /** Commands in the group */
  items: CommandPaletteItem[];
}

export interface CommandPaletteProps {
  /** Visibility (v-model:open) */
  open: boolean;
  /** Grouped commands */
  groups: CommandPaletteGroup[];
  /** Search text (v-model:query). Optional; the palette keeps its own when unbound */
  query?: string;
  /** Built-in filter: case-insensitive contains on title and detail. `false` = the caller filters `groups` */
  filter?: boolean;
  /** Results are loading (announced with `loadingText`) */
  loading?: boolean;
  /** Loading failed (announced with `errorText`) */
  error?: boolean;
  /** Dialog title (visible, names the dialog and the list). Default 'Commands' */
  title?: string;
  /** Accessible label of the search field. Default 'Search for a command' */
  inputLabel?: string;
  /** Placeholder of the search field. Default 'Type to search …' */
  placeholder?: string;
  /** Shown when nothing matches. Default 'No results' */
  emptyText?: string;
  /** Shown while loading. Default 'Loading …' */
  loadingText?: string;
  /** Shown when loading failed. Default 'Something went wrong. Try again.' */
  errorText?: string;
  /** Footer hint after the ↑↓ keys. Default 'to move' */
  moveHint?: string;
  /** Footer hint after the ↵ key. Default 'to select' */
  selectHint?: string;
  /** Footer hint after the esc key. Default 'to close' */
  closeHint?: string;
  /** Accessible label for the close button. Default 'Close' */
  closeLabel?: string;
  /** Show a leading search icon in the field (decorative) */
  searchIcon?: boolean;
  /** Accessible names of the footer keys, e.g. `{ up: 'Arrow up' }`. Default 'Up arrow', 'Down arrow' */
  keyNames?: KbdKeyNames;
  /** Close after a command is chosen */
  closeOnSelect?: boolean;
  /** Clear the search text when the palette closes */
  clearOnClose?: boolean;
  /** Dialog look, as on GTModal */
  variant?: ModalVariant;
  /** Enter/exit animation, as on GTModal */
  transition?: ModalTransition;
  /** Window variant: side of the title bar the close button sits on, as on GTModal */
  closePosition?: ModalClosePosition;
  /** Window variant: what the close button shows, as on GTModal */
  closeIcon?: ModalCloseIcon;
  /** Window variant: title alignment in the title bar, as on GTModal */
  titleAlign?: ModalTitleAlign;
  /** Dialog width, passed to GTModal */
  size?: ModalSize;
}

/** Slot props for `#item-trailing` */
export interface CommandPaletteItemSlotProps {
  item: CommandPaletteItem;
  /** The option is the active (highlighted) one */
  active: boolean;
}
