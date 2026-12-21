import type { MediaDragPayload, MediaId } from './types';

/**
 * MIME type of the drag payload GTMediaGrid sets and GTFolderList accepts.
 * The data is JSON: `{ "ids": [...] }`. A custom type keeps unrelated drags
 * (text, links, files from the desktop) from lighting up drop targets.
 */
export const MEDIA_DRAG_MIME = 'application/x-grundtone-media';

/** Writes the payload onto a drag event's data transfer. */
export function writeMediaDragPayload(
  dataTransfer: DataTransfer,
  payload: MediaDragPayload,
  text?: string,
): void {
  dataTransfer.setData(MEDIA_DRAG_MIME, JSON.stringify(payload));
  if (text) dataTransfer.setData('text/plain', text);
  dataTransfer.effectAllowed = 'copyMove';
}

/**
 * True when the drag carries a media payload. Only the types are readable
 * during dragenter/dragover, so this does not look at the data.
 */
export function hasMediaDragPayload(
  dataTransfer: DataTransfer | null | undefined,
): boolean {
  if (!dataTransfer) return false;
  return Array.from(dataTransfer.types ?? []).includes(MEDIA_DRAG_MIME);
}

function isId(v: unknown): v is MediaId {
  return typeof v === 'string' || typeof v === 'number';
}

/** Reads and validates the payload on drop. Null when absent or malformed. */
export function readMediaDragPayload(
  dataTransfer: DataTransfer | null | undefined,
): MediaDragPayload | null {
  const raw = dataTransfer?.getData(MEDIA_DRAG_MIME);
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === 'object' &&
      Array.isArray((parsed as { ids?: unknown }).ids) &&
      (parsed as { ids: unknown[] }).ids.every(isId)
    ) {
      return { ids: [...(parsed as MediaDragPayload).ids] };
    }
  } catch {
    // Not JSON: treat like a foreign drag.
  }
  return null;
}
