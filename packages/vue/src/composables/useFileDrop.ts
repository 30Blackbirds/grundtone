import { ref, toValue, type MaybeRefOrGetter, type Ref } from 'vue';
import { fileMatchesAccept } from '@grundtone/utils';

export interface UseFileDropOptions {
  /** `accept` list as on a file input; files that do not match are rejected */
  accept?: MaybeRefOrGetter<string | undefined>;
  /** Ignore every drag while true */
  disabled?: MaybeRefOrGetter<boolean | undefined>;
  /** Called with the accepted files of a drop (never with an empty list) */
  onFiles: (files: File[]) => void;
  /** Called with the files that did not match `accept` */
  onRejected?: (files: File[]) => void;
}

export interface UseFileDropReturn {
  /** A file drag is over the element */
  dragging: Ref<boolean>;
  /** Bind with v-on on the drop target */
  handlers: {
    dragenter: (e: DragEvent) => void;
    dragover: (e: DragEvent) => void;
    dragleave: (e: DragEvent) => void;
    drop: (e: DragEvent) => void;
  };
}

/** True when the drag carries files (not text, links or in-app payloads). */
export function isFileDrag(e: DragEvent): boolean {
  return Array.from(e.dataTransfer?.types ?? []).includes('Files');
}

/**
 * Drop-target logic for files, shared by GTFileUpload and GTDropZone.
 *
 * - Only drags that carry files count; text, links and in-app payloads such as
 *   GTMediaGrid's media drags pass through untouched.
 * - dragenter/dragleave are counted, so moving over child elements does not
 *   switch `dragging` off and on.
 * - Dropped files are split by `accept` into `onFiles` and `onRejected`.
 */
export function useFileDrop(options: UseFileDropOptions): UseFileDropReturn {
  const dragging = ref(false);
  let depth = 0;

  const isDisabled = () => !!toValue(options.disabled);

  function reset() {
    depth = 0;
    dragging.value = false;
  }

  function dragenter(e: DragEvent) {
    if (isDisabled() || !isFileDrag(e)) return;
    e.preventDefault();
    depth++;
    dragging.value = true;
  }

  function dragover(e: DragEvent) {
    if (isDisabled() || !isFileDrag(e)) return;
    // preventDefault is what makes the element a drop target.
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
    dragging.value = true;
  }

  function dragleave() {
    if (depth === 0) return;
    depth--;
    if (depth === 0) dragging.value = false;
  }

  function drop(e: DragEvent) {
    const files = Array.from(e.dataTransfer?.files ?? []);
    reset();
    if (isDisabled() || files.length === 0) return;
    e.preventDefault();
    const accept = toValue(options.accept);
    const accepted = files.filter(f => fileMatchesAccept(f, accept));
    const rejected = files.filter(f => !accepted.includes(f));
    if (accepted.length) options.onFiles(accepted);
    if (rejected.length) options.onRejected?.(rejected);
  }

  return { dragging, handlers: { dragenter, dragover, dragleave, drop } };
}
