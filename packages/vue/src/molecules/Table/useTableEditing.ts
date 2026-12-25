import { nextTick, ref } from 'vue';
import type { TableColumn, TableEditEvent } from './types';

interface EditTarget {
  rowIndex: number;
  key: string;
}

interface Rejection {
  target: EditTarget;
  value: unknown;
  message: string;
}

export interface TableEditingOptions {
  rows: () => Record<string, unknown>[];
  columns: () => TableColumn[];
  emitEdit: (event: TableEditEvent) => void;
  /** Read a message out through the table's live region */
  announce: (message: string) => void;
}

const FOCUSABLE =
  'input, select, textarea, button, [contenteditable="true"], [tabindex]:not([tabindex="-1"])';

/** A text input shows `''` for an empty cell, so `''` over `null` is no edit. */
function unchanged(value: unknown, previous: unknown): boolean {
  if (Object.is(value, previous)) return true;
  return (
    typeof value === 'string' &&
    value === (previous == null ? '' : String(previous))
  );
}

/**
 * In-place editing of one GTTable cell at a time: open on click, Enter or F2;
 * Enter saves, Escape cancels, focus leaving the cell saves. After save or
 * cancel focus goes back to the cell. A save the parent rejects with
 * `fail(message)` keeps (or reopens) the editor with the message as its error.
 */
export function useTableEditing(options: TableEditingOptions) {
  const editing = ref<EditTarget | null>(null);
  const draft = ref<unknown>(undefined);
  const error = ref<string | undefined>(undefined);
  const cells = new Map<string, HTMLElement>();
  // Rejections that arrive while another cell is being edited wait their turn
  // instead of discarding what the user is typing there.
  const waiting: Rejection[] = [];

  const id = (t: EditTarget) => `${t.rowIndex}\u0000${t.key}`;

  function setCellRef(rowIndex: number, key: string, el: unknown) {
    const k = id({ rowIndex, key });
    if (el instanceof HTMLElement) cells.set(k, el);
    else cells.delete(k);
  }

  function isEditing(rowIndex: number, key: string): boolean {
    return editing.value?.rowIndex === rowIndex && editing.value.key === key;
  }

  function focusEditor(target: EditTarget) {
    void nextTick(() => {
      const control = cells
        .get(id(target))
        ?.querySelector<HTMLElement>(FOCUSABLE);
      control?.focus();
      if (control instanceof HTMLInputElement) control.select();
    });
  }

  function open(target: EditTarget, value: unknown, message?: string) {
    if (!options.rows()[target.rowIndex]) return;
    editing.value = target;
    draft.value = value;
    error.value = message;
    focusEditor(target);
  }

  function close(focusCell: boolean) {
    const target = editing.value;
    editing.value = null;
    draft.value = undefined;
    error.value = undefined;
    if (target && focusCell) {
      void nextTick(() => cells.get(id(target))?.focus());
    }
    const next = waiting.shift();
    if (next) open(next.target, next.value, next.message);
  }

  function start(rowIndex: number, column: TableColumn) {
    if (!column.editable || isEditing(rowIndex, column.key)) return;
    if (editing.value) commit(false);
    if (editing.value) return; // the other cell's save was rejected
    open({ rowIndex, key: column.key }, options.rows()[rowIndex]?.[column.key]);
  }

  function cancel() {
    if (editing.value) close(true);
  }

  /** Save the draft. `focusCell` is false when focus already left the cell. */
  function commit(focusCell = true) {
    const target = editing.value;
    if (!target) return;
    const row = options.rows()[target.rowIndex];
    const column = options.columns().find(c => c.key === target.key);
    const previousValue = row?.[target.key];
    const value = draft.value;
    if (!row || !column || unchanged(value, previousValue)) {
      close(focusCell);
      return;
    }

    let settled = false;
    let rejected: string | undefined;
    const fail = (message: string) => {
      // The row may have been moved while the save was under way.
      const now = options.rows().indexOf(row);
      if (now >= 0) target.rowIndex = now;
      if (!settled) {
        rejected = message;
      } else if (editing.value) {
        waiting.push({ target, value, message });
      } else {
        open(target, value, message);
      }
    };

    options.emitEdit({
      row,
      rowIndex: target.rowIndex,
      column,
      value,
      previousValue,
      fail,
    });
    settled = true;

    if (rejected === undefined) {
      close(focusCell);
      return;
    }
    error.value = rejected;
    options.announce(rejected);
    if (focusCell) focusEditor(target);
  }

  function onKeydown(
    event: KeyboardEvent,
    rowIndex: number,
    column: TableColumn,
  ) {
    if (!column.editable) return;
    if (isEditing(rowIndex, column.key)) {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        cancel();
      } else if (
        event.key === 'Enter' &&
        !event.defaultPrevented &&
        !event.isComposing &&
        !(event.target instanceof HTMLTextAreaElement)
      ) {
        event.preventDefault();
        commit();
      }
      return;
    }
    // Only the cell itself: Enter on a link inside the cell keeps its meaning.
    if (event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === 'F2') {
      event.preventDefault();
      start(rowIndex, column);
    }
  }

  function onFocusout(event: FocusEvent, rowIndex: number, key: string) {
    if (!isEditing(rowIndex, key)) return;
    const cell = event.currentTarget as HTMLElement;
    const next = event.relatedTarget as Node | null;
    if (next && cell.contains(next)) return;
    commit(false);
  }

  return {
    editing,
    draft,
    error,
    setCellRef,
    isEditing,
    start,
    cancel,
    commit,
    onKeydown,
    onFocusout,
  };
}
