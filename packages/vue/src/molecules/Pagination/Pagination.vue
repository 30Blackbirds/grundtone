<script setup lang="ts">
  import { computed } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { paginationItems } from './pages';
  import type { PaginationProps } from './types';

  const props = withDefaults(defineProps<PaginationProps>(), {
    showPages: false,
    siblings: 1,
    ariaLabel: 'Sidenavigation',
    ofLabel: 'af',
    previousLabel: 'Forrige',
    nextLabel: 'Næste',
    pageAriaLabel: 'Side {page}',
  });

  const emit = defineEmits<{
    'update:page': [page: number];
  }>();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-pagination`);

  const pageCount = computed(() =>
    Math.max(1, Math.ceil(props.total / Math.max(1, props.pageSize))),
  );
  const current = computed(() =>
    Math.min(Math.max(1, Math.trunc(props.page) || 1), pageCount.value),
  );
  const from = computed(() =>
    props.total > 0 ? (current.value - 1) * props.pageSize + 1 : 0,
  );
  const to = computed(() =>
    Math.min(current.value * props.pageSize, Math.max(0, props.total)),
  );
  const items = computed(() =>
    paginationItems(current.value, pageCount.value, props.siblings),
  );

  function go(target: number) {
    if (target < 1 || target > pageCount.value || target === current.value)
      return;
    emit('update:page', target);
  }

  function pageLabel(n: number) {
    return props.pageAriaLabel.replace('{page}', String(n));
  }
</script>

<template>
  <nav :aria-label="ariaLabel" :class="base">
    <p :class="`${base}__range`">
      <slot :from="from" :to="to" :total="total">
        {{ from }}–{{ to }} {{ ofLabel }} {{ total }}
      </slot>
    </p>
    <ul :class="`${base}__list`">
      <li>
        <button
          type="button"
          :class="[`${base}__button`, `${base}__button--previous`]"
          :disabled="current <= 1"
          @click="go(current - 1)"
        >
          {{ previousLabel }}
        </button>
      </li>
      <template v-if="showPages">
        <li v-for="(item, i) in items" :key="`${item}-${i}`">
          <span
            v-if="item === 'ellipsis'"
            :class="`${base}__ellipsis`"
            aria-hidden="true"
          >
            …
          </span>
          <button
            v-else
            type="button"
            :class="[
              `${base}__button`,
              `${base}__page`,
              { [`${base}__page--current`]: item === current },
            ]"
            :aria-label="pageLabel(item)"
            :aria-current="item === current ? 'page' : undefined"
            @click="go(item)"
          >
            {{ item }}
          </button>
        </li>
      </template>
      <li>
        <button
          type="button"
          :class="[`${base}__button`, `${base}__button--next`]"
          :disabled="current >= pageCount"
          @click="go(current + 1)"
        >
          {{ nextLabel }}
        </button>
      </li>
    </ul>
  </nav>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-pagination {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: tokens.space('sm') tokens.space('md');
    font-size: tokens.font-size('sm');
    color: tokens.color('text');

    &__range {
      margin: 0;
      color: tokens.color('text-secondary');
    }

    &__list {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: tokens.space('xs');
      margin: 0;
      padding: 0;
      list-style: none;

      > li {
        margin: 0;
        padding: 0;
      }
    }

    &__button {
      min-width: 2.5rem;
      min-height: 2.5rem;
      padding: 0 tokens.space('sm');
      font: inherit;
      color: tokens.color('text');
      background: transparent;
      border: tokens.border-width('thin') solid tokens.color('border-medium');
      border-radius: tokens.radius('md');
      cursor: pointer;

      &:hover:not(:disabled) {
        background: tokens.color('surface-alt');
      }

      &:focus-visible {
        outline: 2px solid tokens.color('focus');
        outline-offset: 2px;
      }

      &:disabled {
        color: tokens.color('text-tertiary');
        cursor: not-allowed;
      }
    }

    &__page--current {
      font-weight: tokens.font-weight('semibold');
      color: tokens.color('primary');
      border-color: tokens.color('primary');
    }

    &__ellipsis {
      display: inline-block;
      min-width: 1.5rem;
      text-align: center;
      color: tokens.color('text-tertiary');
    }
  }
</style>
