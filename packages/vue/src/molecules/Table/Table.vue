<script setup lang="ts">
  import {
    type FunctionalComponent,
    computed,
    nextTick,
    ref,
    useId,
    watch,
  } from 'vue';
  import type {
    TableColumn,
    TableEditEvent,
    TableEditSlotProps,
    TableProps,
    SortDirection,
  } from './types';
  import { useTableEditing } from './useTableEditing';
  import { GTIcon } from '../../atoms/Icon';
  import { sortableGlyphs as icons } from '../SortableList/glyphs';
  import { useReorder } from '../SortableList/useReorder';
  import type {
    SortableAnnounceContext,
    SortableReorderDetail,
  } from '../SortableList';

  const props = withDefaults(defineProps<TableProps>(), {
    selectAllLabel: 'Select all rows',
    selectRowLabel: (row: number) => `Select row ${row}`,
    variant: 'default',
    locale: 'en',
    density: 'normal',
    responsive: false,
    stackBelow: 'sm',
    fitLabels: false,
    selectable: false,
    modelValue: () => [],
    reorderable: false,
    rowKey: 'id',
    rowText: undefined,
    hideMoves: false,
    arrowKeys: false,
    orderLabel: 'Order',
    handleLabel: 'Drag to reorder',
    moveUpLabel: 'Move up',
    moveDownLabel: 'Move down',
    announceMove: (c: SortableAnnounceContext) =>
      `${c.text}, moved to position ${c.position} of ${c.total}`,
    caption: undefined,
    captionVisible: false,
    sortBy: undefined,
    sortDirection: undefined,
    striped: false,
    loading: false,
    skeletonRows: 5,
    loadingLabel: 'Loading…',
    emptyText: undefined,
    editHint: 'Press Enter to edit',
    editLabel: (column: string, row: number) => `Edit ${column}, row ${row}`,
  });

  // The value needs an element of its own to stand beside a label as wide as the
  // longest one.
  const fitsLabels = computed(() => props.responsive && props.fitLabels);
  const Bare: FunctionalComponent = (_, { slots }) => slots.default?.();
  Bare.inheritAttrs = false;

  const emit = defineEmits<{
    'update:modelValue': [indices: number[]];
    'update:sortBy': [key: string];
    'update:sortDirection': [dir: SortDirection];
    edit: [event: TableEditEvent];
    'update:rows': [rows: Record<string, unknown>[]];
    reorder: [detail: SortableReorderDetail];
  }>();

  defineSlots<
    {
      empty?: () => unknown;
      /** Under the rows, such as how many there are, or buttons for more */
      footer?: () => unknown;
    } & Record<
      `cell-${string}`,
      (props: { row: Record<string, unknown>; value: unknown }) => unknown
    > &
      Record<`edit-${string}`, (props: TableEditSlotProps) => unknown>
  >();

  // Internal sort state
  const internalSortBy = ref(props.sortBy ?? '');
  const internalSortDir = ref<SortDirection>(props.sortDirection ?? 'asc');

  watch(
    () => props.sortBy,
    val => {
      if (val !== undefined) internalSortBy.value = val;
    },
  );
  watch(
    () => props.sortDirection,
    val => {
      if (val !== undefined) internalSortDir.value = val;
    },
  );

  const effectiveVariant = computed(() =>
    props.striped ? 'zebra' : props.variant,
  );

  const tableClasses = computed(() => {
    const classes = ['table'];
    if (effectiveVariant.value !== 'default') {
      classes.push(`table--${effectiveVariant.value}`);
    }
    if (props.density !== 'normal') {
      classes.push(`table--${props.density}`);
    }
    return classes;
  });

  // Sorted row indices (indices into original rows array)
  const sortedIndices = computed(() => {
    const indices = props.rows.map((_, i) => i);

    if (props.reorderable || !internalSortBy.value) return indices;

    const key = internalSortBy.value;
    const dir = internalSortDir.value;

    indices.sort((a, b) => {
      const aVal = props.rows[a][key];
      const bVal = props.rows[b][key];

      if (aVal == null && bVal == null) return 0;
      if (aVal == null) return 1;
      if (bVal == null) return -1;

      let cmp: number;
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        cmp = aVal - bVal;
      } else {
        cmp = String(aVal).localeCompare(String(bVal), props.locale);
      }

      return dir === 'asc' ? cmp : -cmp;
    });

    return indices;
  });

  function toggleSort(key: string) {
    if (internalSortBy.value === key) {
      const newDir = internalSortDir.value === 'asc' ? 'desc' : 'asc';
      internalSortDir.value = newDir;
      emit('update:sortDirection', newDir);
    } else {
      internalSortBy.value = key;
      internalSortDir.value = 'asc';
      emit('update:sortBy', key);
      emit('update:sortDirection', 'asc');
    }
  }

  function ariaSortValue(key: string) {
    if (props.reorderable || internalSortBy.value !== key) return undefined;
    return internalSortDir.value === 'asc' ? 'ascending' : 'descending';
  }

  // Selection
  const selected = computed(() => new Set(props.modelValue));

  const allSelected = computed(
    () =>
      props.rows.length > 0 && props.modelValue.length === props.rows.length,
  );

  const someSelected = computed(
    () => props.modelValue.length > 0 && !allSelected.value,
  );

  function toggleRow(originalIndex: number) {
    const current = new Set(props.modelValue);
    if (current.has(originalIndex)) {
      current.delete(originalIndex);
    } else {
      current.add(originalIndex);
    }
    emit('update:modelValue', Array.from(current));
  }

  // Loading, empty and live region
  const columnCount = computed(
    () =>
      props.columns.length +
      (props.selectable ? 1 : 0) +
      (props.reorderable ? 1 : 0),
  );
  const placeholderCount = computed(() =>
    Math.max(0, Math.floor(props.skeletonRows)),
  );

  // One polite status region, rendered from the start so that changing its
  // text is announced: the loading label and rejected edits are read here.
  const liveMessage = ref('');
  function announce(message: string) {
    liveMessage.value = '';
    if (message) void nextTick(() => (liveMessage.value = message));
  }
  watch(
    () => props.loading,
    loading => announce(loading ? props.loadingLabel : ''),
  );

  // In-place editing
  const uid = useId();
  const hintId = `${uid}-edit-hint`;
  const editorId = `${uid}-editor`;
  const errorId = `${uid}-edit-error`;
  const hasEditable = computed(() => props.columns.some(c => c.editable));

  const edit = useTableEditing({
    rows: () => props.rows,
    columns: () => props.columns,
    emitEdit: e => emit('edit', e),
    announce,
  });
  const { error: editError, isEditing } = edit;

  // Moving rows. The items are indexes into `rows`, as in selection and editing.
  const tableRef = ref<HTMLElement | null>(null);
  const keyOf = (index: number) =>
    props.reorderable
      ? (props.rows[index][props.rowKey] as PropertyKey)
      : index;

  const {
    shown: shownIndices,
    drag,
    isDragging,
    textId,
    rowRef,
    move,
    grip,
    up,
    down,
  } = useReorder<number>({
    items: () => sortedIndices.value,
    keyOf,
    textOf: rowTextOf,
    root: tableRef,
    disabled: () => false,
    hideMoves: () => props.hideMoves,
    arrowKeys: () => props.arrowKeys,
    labels: () => ({
      handle: props.handleLabel,
      up: props.moveUpLabel,
      down: props.moveDownLabel,
    }),
    block: () => 'sortable-list',
    // An open editor is saved first; a rejected value keeps its row in place.
    canStart: () => {
      edit.commit(false);
      return !edit.editing.value;
    },
    onMove: ({ from, to, item, items: order }) => {
      const rows = order.map(i => props.rows[i]);
      const row = props.rows[item];
      // Selection is by index, so it follows the rows to their new places.
      const picked = props.modelValue.map(i => order.indexOf(i));
      emit('update:rows', rows);
      if (picked.length > 0) emit('update:modelValue', picked);
      emit('reorder', { from, to, item: row, items: rows });
    },
    announce: ({ item, ...moved }) =>
      announce(props.announceMove({ ...moved, item: props.rows[item] })),
  });

  defineExpose({
    /**
     * With `reorderable`: move the row at index `from` to index `to`, e.g. from
     * a menu in the row. Emits, reads out and keeps focus as a move with the
     * row's own controls.
     */
    move: (from: number, to: number) => {
      if (props.reorderable) move(from, to);
    },
  });

  function rowTextOf(index: number): string {
    const row = props.rows[index];
    return props.rowText?.(row) ?? String(row[props.columns[0]?.key] ?? '');
  }

  const draftText = computed(() =>
    edit.draft.value == null ? '' : String(edit.draft.value),
  );

  function editorAttrs(origIdx: number, col: TableColumn) {
    return {
      id: editorId,
      'aria-label': props.editLabel(col.label, origIdx + 1),
      'aria-invalid': editError.value ? 'true' : undefined,
      'aria-describedby': editError.value ? errorId : undefined,
    };
  }

  function editSlotProps(
    origIdx: number,
    col: TableColumn,
  ): TableEditSlotProps {
    return {
      row: props.rows[origIdx],
      column: col,
      value: edit.draft.value,
      update: (v: unknown) => (edit.draft.value = v),
      save: () => edit.commit(),
      cancel: edit.cancel,
      error: editError.value,
      attrs: editorAttrs(origIdx, col),
    };
  }

  function cellRef(origIdx: number, col: TableColumn) {
    return col.editable
      ? (el: unknown) => edit.setCellRef(origIdx, col.key, el)
      : undefined;
  }

  function toggleAll() {
    if (allSelected.value) {
      emit('update:modelValue', []);
    } else {
      emit(
        'update:modelValue',
        props.rows.map((_, i) => i),
      );
    }
  }
</script>

<template>
  <div
    :class="[
      'table-wrapper',
      {
        'table-wrapper--responsive': responsive,
        'table-wrapper--fit-labels': fitsLabels,
        [`table-wrapper--stack-${stackBelow}`]:
          responsive && stackBelow !== 'sm',
      },
    ]"
  >
    <table
      ref="tableRef"
      :class="[tableClasses, { 'table--reordering': !!drag }]"
      :aria-busy="loading || undefined"
    >
      <caption v-if="caption" :class="{ 'sr-only': !captionVisible }">
        {{
          caption
        }}
      </caption>

      <thead>
        <tr>
          <th v-if="reorderable" class="table__order">
            <span class="sr-only">{{ orderLabel }}</span>
          </th>
          <th v-if="selectable" class="table__select">
            <input
              type="checkbox"
              :checked="allSelected"
              :indeterminate="someSelected"
              :disabled="loading"
              :aria-label="selectAllLabel"
              @change="toggleAll"
            />
          </th>
          <th
            v-for="col in columns"
            :key="col.key"
            :class="{ table__num: col.numeric }"
            :style="col.width ? { width: col.width } : undefined"
            :aria-sort="ariaSortValue(col.key)"
          >
            <button
              v-if="col.sortable && !reorderable"
              type="button"
              :class="[
                'table__sort',
                {
                  'table__sort--active': internalSortBy === col.key,
                },
              ]"
              @click="toggleSort(col.key)"
            >
              <span v-if="col.labelHidden" class="sr-only">{{
                col.label
              }}</span>
              <template v-else>{{ col.label }}</template>
              <span class="table__sort-icon" aria-hidden="true">
                <template v-if="internalSortBy === col.key">
                  {{ internalSortDir === 'asc' ? '▲' : '▼' }}
                </template>
                <template v-else>⇅</template>
              </span>
            </button>
            <span v-else-if="col.labelHidden" class="sr-only">{{
              col.label
            }}</span>
            <template v-else>{{ col.label }}</template>
          </th>
        </tr>
      </thead>

      <tbody>
        <template v-if="loading">
          <tr
            v-for="n in placeholderCount"
            :key="`skeleton-${n}`"
            class="table__row--skeleton"
            aria-hidden="true"
          >
            <td v-if="reorderable" class="table__order">
              <span class="table__skeleton table__skeleton--box" />
            </td>
            <td v-if="selectable" class="table__select">
              <span class="table__skeleton table__skeleton--box" />
            </td>
            <td
              v-for="col in columns"
              :key="col.key"
              :class="{
                table__num: col.numeric,
                'table__cell--label-hidden': col.labelHidden,
              }"
              :data-label="responsive ? col.label : undefined"
            >
              <span class="table__skeleton" />
            </td>
          </tr>
        </template>
        <tr
          v-else-if="rows.length === 0 && (emptyText || $slots.empty)"
          class="table__row--empty"
        >
          <td :colspan="columnCount" class="table__empty">
            <slot name="empty">{{ emptyText }}</slot>
          </td>
        </tr>
        <template v-else>
          <tr
            v-for="(origIdx, position) in shownIndices"
            :key="keyOf(origIdx)"
            :ref="reorderable ? rowRef(keyOf(origIdx)) : undefined"
            :class="{
              'table__row--dragging': isDragging(origIdx),
              'table__row--selected': selectable && selected.has(origIdx),
            }"
          >
            <td v-if="reorderable" class="table__order">
              <button v-bind="grip(position)">
                <GTIcon :icon="icons.grip" size="sm" />
              </button>
              <span :id="textId(position)" hidden>{{
                rowTextOf(origIdx)
              }}</span>
              <template v-if="!hideMoves">
                <button v-bind="up(position)">
                  <GTIcon :icon="icons.up" size="sm" />
                </button>
                <button v-bind="down(position)">
                  <GTIcon :icon="icons.down" size="sm" />
                </button>
              </template>
            </td>
            <td v-if="selectable" class="table__select">
              <input
                type="checkbox"
                :checked="selected.has(origIdx)"
                :aria-label="selectRowLabel(origIdx + 1)"
                @change="toggleRow(origIdx)"
              />
            </td>
            <td
              v-for="col in columns"
              :key="col.key"
              :ref="cellRef(origIdx, col)"
              :class="{
                table__num: col.numeric,
                'table__cell--label-hidden': col.labelHidden,
                'table__cell--editable': col.editable,
                'table__cell--editing': isEditing(origIdx, col.key),
                'table__cell--invalid':
                  isEditing(origIdx, col.key) && !!editError,
              }"
              :data-label="responsive ? col.label : undefined"
              :tabindex="
                col.editable && !isEditing(origIdx, col.key) ? 0 : undefined
              "
              :aria-describedby="
                col.editable && !isEditing(origIdx, col.key)
                  ? hintId
                  : undefined
              "
              @click="col.editable && edit.start(origIdx, col)"
              @keydown="edit.onKeydown($event, origIdx, col)"
              @focusout="edit.onFocusout($event, origIdx, col.key)"
            >
              <component :is="fitsLabels ? 'div' : Bare" class="table__value">
                <template v-if="isEditing(origIdx, col.key)">
                  <slot
                    :name="`edit-${col.key}`"
                    v-bind="editSlotProps(origIdx, col)"
                  >
                    <input
                      class="table__editor"
                      type="text"
                      :value="draftText"
                      v-bind="editorAttrs(origIdx, col)"
                      @input="
                        edit.draft.value = (
                          $event.target as HTMLInputElement
                        ).value
                      "
                    />
                  </slot>
                  <span
                    v-if="editError"
                    :id="errorId"
                    class="table__edit-error"
                  >
                    {{ editError }}
                  </span>
                </template>
                <slot
                  v-else
                  :name="`cell-${col.key}`"
                  :row="rows[origIdx]"
                  :value="rows[origIdx][col.key]"
                >
                  {{ rows[origIdx][col.key] }}
                </slot>
              </component>
            </td>
          </tr>
        </template>
      </tbody>
    </table>
    <div v-if="$slots.footer" class="table__footer">
      <slot name="footer" />
    </div>
    <span v-if="hasEditable" :id="hintId" class="sr-only">{{ editHint }}</span>
    <div class="sr-only" role="status">{{ liveMessage }}</div>
  </div>
</template>

<style lang="scss">
  // Table styles are provided by the design system (_table.scss).
  // No scoped styles needed — the component uses BEM classes directly.
</style>
