import type { MediaDragPayload, MediaId } from '../MediaGrid/types';

/** One folder in a GTFolderList. */
export interface FolderItem {
  /** Stable id; emitted on select and drop */
  id: MediaId;
  /** Folder name */
  name: string;
  /** Number of files, shown at the end of the row */
  count?: number;
  /** Icon name from the icon registry */
  icon?: string;
}

/** Payload of GTFolderList's `drop` event. */
export interface FolderDropDetail {
  /** Target folder, or null for the "All" item */
  folderId: MediaId | null;
  /** The parsed media payload (`{ ids }`) */
  payload: MediaDragPayload;
}

/**
 * A flat list of folders with "All" first: the current one marked with
 * aria-current, a count per row, an actions slot, and each row a drop target
 * for media dragged from GTMediaGrid. Built on GTNavList and GTNavLink.
 */
export interface FolderListProps {
  /** Folders, shown after the "All" item */
  items: FolderItem[];
  /** Id of the current folder; null for "All" (aria-current) */
  current?: MediaId | null;
  /** Label of the first item, which shows every file. Default 'All files' */
  allLabel?: string;
  /** Count shown on the "All" item */
  allCount?: number;
  /** Screen-reader text for a count; receives the number. Default '1 file' / '{n} files' */
  countLabel?: (count: number) => string;
  /** Accessible name of the list. Default 'Folders' */
  label?: string;
  /** Folders accept media dropped from GTMediaGrid */
  droppable?: boolean;
}
