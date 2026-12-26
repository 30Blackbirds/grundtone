import { computed, nextTick, onScopeDispose, ref, useId, watch } from 'vue';
import type { Ref } from 'vue';
import { dropIndex, moveItem } from './reorder';

type Control = 'handle' | 'up' | 'down';

/** A finished move: indexes before and after, and the items in their new order. */
export interface ReorderMove<T> {
  from: number;
  to: number;
  item: T;
  items: T[];
}

export interface ReorderOptions<T> {
  /** The items in their current order */
  items: () => T[];
  /** Unique id of an item */
  keyOf: (item: T) => PropertyKey;
  /** Name of an item for screen readers */
  textOf: (item: T) => string;
  /** Positioned box around the rows, which their `offsetTop` is measured from */
  root: Ref<HTMLElement | null>;
  /** Nothing can be moved */
  disabled: () => boolean;
  /** There are no move buttons, so the grip has to tell about its keys */
  hideMoves: () => boolean;
  /** The arrow keys move a row without Alt too */
  arrowKeys: () => boolean;
  labels: () => Record<Control, string>;
  /** Block that the control classes belong to */
  block: () => string;
  /** Asked before a move starts */
  canStart?: () => boolean;
  /** Take the new order */
  onMove: (move: ReorderMove<T>) => void;
  /** Read the new position out; `position` counts from 1 */
  announce: (moved: {
    item: T;
    text: string;
    position: number;
    total: number;
  }) => void;
}

/**
 * Rows people put in order: by dragging a grip, by arrow keys on it, or by Move
 * up / Move down buttons. Shared by GTSortableList and GTTable.
 */
export function useReorder<T>(options: ReorderOptions<T>) {
  const uid = `sortable-${useId()}`;
  const rows = new Map<PropertyKey, HTMLElement>();
  const drag = ref<{
    key: PropertyKey;
    from: number;
    pointerId: number;
  } | null>(null);
  /** The order while a row is dragged, not yet committed. */
  const preview = ref<T[] | null>(null) as Ref<T[] | null>;
  const shown = computed(() => preview.value ?? options.items());

  const { keyOf } = options;
  const textId = (index: number) => `${uid}-text-${index}`;
  const isDragging = (item: T) => drag.value?.key === keyOf(item);
  const canMove = () => !options.disabled() && (options.canStart?.() ?? true);

  /** Function ref that keeps `rows` in step with the rendered rows. */
  const rowRef = (key: PropertyKey) => (el: unknown) => {
    if (el instanceof HTMLElement) rows.set(key, el);
    else rows.delete(key);
  };

  /** Moving a row moves its element, which drops focus: put it back. */
  async function refocus(key: PropertyKey, control: Control) {
    await nextTick();
    const find = (name: Control) =>
      rows
        .get(key)
        ?.querySelector<HTMLButtonElement>(`.${options.block()}__${name}`);
    const wanted = find(control);
    (wanted && !wanted.disabled ? wanted : find('handle'))?.focus();
  }

  // The same for what else has focus in a row, such as the button of a menu.
  // Read just before the rows are rendered: a menu that closes as it asks for
  // the move has given focus back to its button by then.
  let focused: Element | null = null;
  watch(shown, () => (focused = document.activeElement));
  watch(
    shown,
    () => {
      const dropped = document.activeElement === document.body;
      const inRow = [...rows.values()].some(row => row.contains(focused));
      if (dropped && inRow && !drag.value) (focused as HTMLElement).focus();
      focused = null;
    },
    { flush: 'post' },
  );

  /** `control` is what asked for the move and gets focus back, if any did. */
  function commit(items: T[], from: number, to: number, control?: Control) {
    const item = items[to]!;
    // Read before the owner takes the new order.
    const key = keyOf(item);
    const text = options.textOf(item);
    options.onMove({ from, to, item, items });
    options.announce({ item, text, position: to + 1, total: items.length });
    if (control) void refocus(key, control);
  }

  /** Move the row at `from` to `to`, as if it was moved by its controls. */
  function move(from: number, to: number, control?: Control) {
    const items = options.items();
    if (from === to || !(from in items) || !(to in items)) return;
    if (drag.value || !canMove()) return;
    commit(moveItem(items, from, to), from, to, control);
  }

  function onKeydown(e: KeyboardEvent, index: number) {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (!e.altKey && !options.arrowKeys()) return;
    const delta = { ArrowUp: -1, ArrowDown: 1 }[e.key] as -1 | 1 | undefined;
    if (!delta) return;
    e.preventDefault();
    move(index, index + delta, 'handle');
  }

  // ── Pointer drag (mouse, touch, pen) ─────────────────────────────────────
  // The document listens while a row is dragged. The grip cannot: its element
  // moves with the row, which makes it lose the pointer and focus. The rows are
  // measured by offsetTop, which the move animation's transforms leave alone.

  let listening: AbortController | undefined;
  onScopeDispose(() => listening?.abort());

  function listen() {
    listening = new AbortController();
    const { signal } = listening;
    document.addEventListener('pointermove', onPointermove, { signal });
    document.addEventListener('pointerup', onPointerup, { signal });
    document.addEventListener('pointercancel', onPointercancel, { signal });
    // First in line, so that a dialog around the rows stays open.
    document.addEventListener('keydown', onEscape, { signal, capture: true });
  }

  function onEscape(e: KeyboardEvent) {
    if (e.key !== 'Escape' || !drag.value) return;
    e.preventDefault();
    e.stopPropagation();
    const { key } = drag.value;
    endDrag(false);
    void refocus(key, 'handle');
  }

  function onPointerdown(e: PointerEvent, index: number) {
    if (drag.value || e.button !== 0 || !canMove()) return;
    drag.value = {
      key: keyOf(options.items()[index]!),
      from: index,
      pointerId: e.pointerId,
    };
    listen();
  }

  function onPointermove(e: PointerEvent) {
    const d = drag.value;
    if (!d || e.pointerId !== d.pointerId || !options.root.value) return;
    const list = shown.value;
    const current = list.findIndex(isDragging);
    const rects = list.map(item => {
      const el = rows.get(keyOf(item));
      return { top: el?.offsetTop ?? 0, height: el?.offsetHeight ?? 0 };
    });
    const y = e.clientY - options.root.value.getBoundingClientRect().top;
    const to = dropIndex(y, rects, current);
    if (to !== current) preview.value = moveItem(list, current, to);
  }

  function endDrag(keep: boolean) {
    const d = drag.value;
    const next = preview.value;
    listening?.abort();
    drag.value = null;
    preview.value = null;
    if (!d || !keep || !next) return;
    const to = next.findIndex(item => keyOf(item) === d.key);
    if (to !== d.from) commit(next, d.from, to, 'handle');
  }

  function onPointerup(e: PointerEvent) {
    if (drag.value?.pointerId === e.pointerId) endDrag(true);
  }

  function onPointercancel(e: PointerEvent) {
    if (drag.value?.pointerId === e.pointerId) endDrag(false);
  }

  function button(control: Control, index: number, disabled = false) {
    return {
      type: 'button' as const,
      class: `${options.block()}__${control}`,
      'aria-label': options.labels()[control],
      'aria-describedby': textId(index),
      disabled: options.disabled() || disabled,
    };
  }

  /** Attributes and listeners of a row's grip. */
  const grip = (index: number) => ({
    ...button('handle', index),
    'aria-keyshortcuts': options.hideMoves()
      ? options.arrowKeys()
        ? 'ArrowUp ArrowDown'
        : 'Alt+ArrowUp Alt+ArrowDown'
      : undefined,
    onPointerdown: (e: PointerEvent) => onPointerdown(e, index),
    onKeydown: (e: KeyboardEvent) => onKeydown(e, index),
  });

  /** Attributes and listener of a row's Move up button. */
  const up = (index: number) => ({
    ...button('up', index, index === 0),
    onClick: () => move(index, index - 1, 'up'),
  });

  /** Attributes and listener of a row's Move down button. */
  const down = (index: number) => ({
    ...button('down', index, index === shown.value.length - 1),
    onClick: () => move(index, index + 1, 'down'),
  });

  return { shown, drag, isDragging, textId, rowRef, move, grip, up, down };
}
