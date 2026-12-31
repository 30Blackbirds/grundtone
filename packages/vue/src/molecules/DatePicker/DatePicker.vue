<script setup lang="ts">
  import {
    computed,
    nextTick,
    onBeforeUnmount,
    ref,
    useAttrs,
    useId,
  } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { useControlAttrs } from '../../composables/useControlAttrs';
  import { useControlFocus } from '../../composables/useControlFocus';
  import {
    getCalendarGrid,
    getMonthNames,
    getWeekdayNames,
    formatCalendarDate,
    parseDate,
    isSameDay,
    isToday as checkIsToday,
  } from '@grundtone/utils';
  import { GTIcon } from '../../atoms/Icon';
  import type { DatePickerProps } from './types';
  import { FieldMessage, fieldMessageId } from '../../atoms/Input/FieldMessage';
  import { RequiredMark } from '../../atoms/Input/RequiredMark';

  const props = withDefaults(defineProps<DatePickerProps>(), {
    previousMonthLabel: 'Previous month',
    nextMonthLabel: 'Next month',
    openCalendarLabel: 'Open calendar',
    closeCalendarLabel: 'Close calendar',
    modelValue: '',
    size: 'md',
    placeholder: 'DD/MM/YYYY',
    format: 'DD/MM/YYYY',
    locale: 'en',
    disabled: false,
    required: false,
  });

  const emit = defineEmits<{
    'update:modelValue': [value: string];
    focus: [event: FocusEvent];
    blur: [event: FocusEvent];
  }>();

  const { onFocusin, onFocusout } = useControlFocus(emit);

  defineOptions({ inheritAttrs: false });
  const attrs = useAttrs();
  const { frameAttrs, controlAttrs, describedBy, invalid } = useControlAttrs();
  const formId = () => attrs.form as string | undefined;

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-date-picker`);
  const inputBase = computed(() => `${p.value}-input`);
  const autoId = `datepicker-${useId()}`;
  const inputId = computed(() => props.id ?? autoId);
  const descId = computed(() => fieldMessageId(props, inputId.value));
  const labelId = computed(() => `${inputId.value}-label`);
  const monthId = computed(() => `${inputId.value}-month`);
  // The calendar is named by the field and the month it shows.
  const calendarLabelledBy = computed(() =>
    props.label ? `${labelId.value} ${monthId.value}` : monthId.value,
  );

  const isOpen = ref(false);
  const calendarRef = ref<HTMLElement | null>(null);

  // Calendar state
  const today = new Date();
  const viewYear = ref(today.getFullYear());
  const viewMonth = ref(today.getMonth() + 1);

  // Initialize from modelValue or initialDate
  function initCalendarView() {
    const initial = props.initialDate || props.modelValue;
    if (initial) {
      const d = parseDate(initial);
      if (d) {
        viewYear.value = d.getFullYear();
        viewMonth.value = d.getMonth() + 1;
        return;
      }
    }
    viewYear.value = today.getFullYear();
    viewMonth.value = today.getMonth() + 1;
  }

  const selectedDate = computed(() => {
    if (!props.modelValue) return null;
    return parseDate(props.modelValue);
  });

  const displayValue = computed(() => {
    if (!selectedDate.value) return '';
    return formatCalendarDate(selectedDate.value, props.format);
  });

  const monthNames = computed(() => getMonthNames(props.locale));
  const weekdays = computed(() => getWeekdayNames(props.locale, true));
  const grid = computed(() => getCalendarGrid(viewYear.value, viewMonth.value));

  const minDate = computed(() => (props.min ? parseDate(props.min) : null));
  const maxDate = computed(() => (props.max ? parseDate(props.max) : null));

  function isDayDisabled(day: number): boolean {
    const d = new Date(viewYear.value, viewMonth.value - 1, day);
    if (minDate.value && d < minDate.value) return true;
    if (maxDate.value && d > maxDate.value) return true;
    return false;
  }

  function isDaySelected(day: number): boolean {
    if (!selectedDate.value) return false;
    return isSameDay(
      new Date(viewYear.value, viewMonth.value - 1, day),
      selectedDate.value,
    );
  }

  function isDayToday(day: number): boolean {
    return checkIsToday(new Date(viewYear.value, viewMonth.value - 1, day));
  }

  function emitDate(d: Date) {
    emit('update:modelValue', formatCalendarDate(d, 'YYYY-MM-DD'));
  }

  function selectDay(day: number) {
    if (isDayDisabled(day)) return;
    const d = new Date(viewYear.value, viewMonth.value - 1, day);
    emitDate(d);
    returnFocus();
    closeCalendar();
  }

  function prevMonth() {
    if (viewMonth.value === 1) {
      viewMonth.value = 12;
      viewYear.value--;
    } else {
      viewMonth.value--;
    }
  }

  function nextMonth() {
    if (viewMonth.value === 12) {
      viewMonth.value = 1;
      viewYear.value++;
    } else {
      viewMonth.value++;
    }
  }

  function toggleCalendar() {
    if (props.disabled) return;
    if (!isOpen.value) {
      initCalendarView();
      isOpen.value = true;
      nextTick(() => {
        document.addEventListener('click', onOutsideClick);
      });
    } else {
      closeCalendar();
    }
  }

  function closeCalendar() {
    isOpen.value = false;
    document.removeEventListener('click', onOutsideClick);
  }

  function onOutsideClick(e: Event) {
    const target = e.target as HTMLElement;
    if (calendarRef.value?.contains(target)) return;
    closeCalendar();
  }

  const buttonRef = ref<HTMLElement | null>(null);
  const popupRef = ref<HTMLElement | null>(null);

  // The focused day is about to go away with the calendar. Not to the input: it
  // opens the calendar again when it gets focus.
  function returnFocus() {
    if (popupRef.value?.contains(document.activeElement))
      buttonRef.value?.focus();
  }

  function onKeydown(e: Event) {
    if ((e as { key?: string }).key !== 'Escape' || !isOpen.value) return;
    // Closes the calendar only, not a modal around the field.
    e.stopPropagation();
    returnFocus();
    closeCalendar();
  }

  function onInputChange(e: Event) {
    const val = (e.target as HTMLInputElement).value;
    const d = parseDate(val);
    if (d) emitDate(d);
  }

  onBeforeUnmount(() => {
    document.removeEventListener('click', onOutsideClick);
  });
</script>

<template>
  <div
    :class="`${inputBase}-field`"
    ref="calendarRef"
    v-bind="frameAttrs()"
    @keydown="onKeydown"
    @focusin="onFocusin"
    @focusout="onFocusout"
  >
    <label
      v-if="label"
      :id="labelId"
      :for="inputId"
      :class="`${inputBase}-label`"
    >
      {{ label }}<RequiredMark v-if="required" />
    </label>

    <FieldMessage :id="descId" :help-text="helpText" :error-text="errorText" />

    <!-- tabindex: Safari does not focus a button on click, and focus would leave
         the field. -->
    <div :class="base" tabindex="-1">
      <div :class="`${base}__trigger`">
        <input
          v-bind="controlAttrs()"
          :id="inputId"
          :class="[
            inputBase,
            `${inputBase}--${size}`,
            { [`${inputBase}--error`]: !!errorText },
          ]"
          type="text"
          :value="displayValue"
          :placeholder="placeholder"
          :disabled="disabled"
          :required="required"
          :aria-invalid="invalid(!!errorText, 'false')"
          :aria-describedby="describedBy(descId)"
          :aria-required="required"
          @change="onInputChange"
          @focus="!isOpen && toggleCalendar()"
        />
        <!-- The field shows the date as `format`; a form gets the ISO date. -->
        <input
          v-if="name"
          type="hidden"
          :name="name"
          :value="modelValue"
          :form="formId()"
          :disabled="disabled"
        />
        <button
          ref="buttonRef"
          type="button"
          :class="`${base}__icon-btn`"
          :aria-label="isOpen ? closeCalendarLabel : openCalendarLabel"
          :disabled="disabled"
          @click.stop="toggleCalendar"
        >
          <GTIcon name="calendar" size="sm" />
        </button>
      </div>

      <div
        v-if="isOpen"
        ref="popupRef"
        :class="`${base}__calendar`"
        role="dialog"
        aria-modal="false"
        :aria-labelledby="calendarLabelledBy"
      >
        <div :class="`${base}__header`">
          <button
            type="button"
            :class="`${base}__nav`"
            :aria-label="previousMonthLabel"
            @click.stop="prevMonth"
          >
            <GTIcon name="chevron-left" size="sm" />
          </button>
          <span :id="monthId" :class="`${base}__month-label`">
            {{ monthNames[viewMonth - 1] }} {{ viewYear }}
          </span>
          <button
            type="button"
            :class="`${base}__nav`"
            :aria-label="nextMonthLabel"
            @click.stop="nextMonth"
          >
            <GTIcon name="chevron-right" size="sm" />
          </button>
        </div>

        <div :class="`${base}__grid`" role="grid">
          <span v-for="wd in weekdays" :key="wd" :class="`${base}__weekday`">
            {{ wd }}
          </span>

          <template v-for="(week, wi) in grid" :key="wi">
            <button
              v-for="(day, di) in week"
              :key="`${wi}-${di}`"
              type="button"
              :class="[
                `${base}__day`,
                {
                  [`${base}__day--today`]: day !== null && isDayToday(day),
                  [`${base}__day--selected`]:
                    day !== null && isDaySelected(day),
                  [`${base}__day--disabled`]:
                    day !== null && isDayDisabled(day),
                  [`${base}__day--empty`]: day === null,
                },
              ]"
              :disabled="day === null || isDayDisabled(day)"
              :tabindex="day === null ? -1 : 0"
              @click.stop="day !== null && selectDay(day)"
            >
              {{ day }}
            </button>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-date-picker {
    position: relative;

    // Only holds focus after a click in Safari, not a stop for Tab.
    &:focus {
      outline: none;
    }

    &__trigger {
      position: relative;
    }

    .#{$prefix}-input {
      padding-right: 3rem;
    }

    &__icon-btn {
      position: absolute;
      right: 1px;
      top: 1px;
      bottom: 1px;
      display: flex;
      align-items: center;
      padding: 0 tokens.space('sm');
      background: tokens.color('background');
      border: none;
      border-left: 1px solid tokens.color('border-medium');
      border-radius: 0 tokens.radius('md') tokens.radius('md') 0;
      color: tokens.color('text-secondary');
      cursor: pointer;

      &:hover {
        color: tokens.color('text');
      }

      &:focus-visible {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: -2px;
      }
    }

    &__calendar {
      position: absolute;
      top: 100%;
      left: 0;
      margin-top: tokens.space('xs');
      background: tokens.color('surface');
      border: 1px solid tokens.color('border-medium');
      border-radius: tokens.radius('lg');
      box-shadow: tokens.shadow('lg');
      z-index: tokens.z-index('dropdown');
      padding: tokens.space('md');
      min-width: 280px;
    }

    &__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: tokens.space('sm');
    }

    &__nav {
      background: none;
      border: none;
      cursor: pointer;
      color: tokens.color('text-secondary');
      padding: tokens.space('xs');
      border-radius: tokens.radius('sm');
      display: flex;
      align-items: center;

      &:hover {
        color: tokens.color('text');
        background: tokens.color('surface-alt');
      }

      &:focus-visible {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: 2px;
      }
    }

    &__month-label {
      font-size: tokens.font-size('sm');
      font-weight: tokens.font-weight('semibold');
      color: tokens.color('text');
    }

    &__grid {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      text-align: center;
    }

    &__weekday {
      font-size: tokens.font-size('xs');
      font-weight: tokens.font-weight('medium');
      color: tokens.color('text-secondary');
      padding: tokens.space('xs') 0;
    }

    &__day {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 2.25rem;
      height: 2.25rem;
      margin: 0 auto;
      font-size: tokens.font-size('sm');
      color: tokens.color('text');
      border-radius: tokens.radius('full');
      cursor: pointer;
      border: none;
      background: none;
      transition:
        background-color tokens.duration('fast') tokens.ease('ease'),
        color tokens.duration('fast') tokens.ease('ease');

      &:hover {
        background: tokens.color('surface-alt');
      }

      &--today {
        border: 1px solid tokens.color('border-medium');
      }

      &--selected {
        background: tokens.color('primary');
        color: var(--color-on-primary, #fff);
        font-weight: tokens.font-weight('semibold');

        &:hover {
          opacity: 0.9;
        }
      }

      &--disabled {
        color: tokens.color('text-secondary');
        opacity: 0.4;
        cursor: not-allowed;
        pointer-events: none;
      }

      &--empty {
        visibility: hidden;
      }

      &:focus-visible {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: 2px;
      }
    }
  }
</style>
