import type { Component } from 'vue';

/** A nested item, rendered as another GTNavLink. */
export interface NavLinkItem {
  /** Visible label */
  label: string;
  /** Link href */
  href?: string;
  /** Router location (pass `as` too, e.g. RouterLink or NuxtLink) */
  to?: string | Record<string, unknown>;
  /** Element or component to render the link as (defaults to the parent's) */
  as?: string | Component;
  /** Icon name from the icon registry */
  icon?: string;
  /** This is the current page */
  current?: boolean;
  /** Show an unread / new-activity dot */
  dot?: boolean;
  /** Further nested items */
  children?: NavLinkItem[];
  /** `false`: its own nested items are always shown. Default `true` */
  collapsible?: boolean;
}

/**
 * Side-navigation item: a link with optional icon, current-page marker,
 * unread dot and nested sub-items that expand and collapse. Renders an
 * `<li>`, so place it in a GTNavList (or another `<ul>`).
 */
export interface NavLinkProps {
  /** Visible label (the default slot wins over it) */
  label?: string;
  /** Link href */
  href?: string;
  /** Router location; pass `as` too (RouterLink, NuxtLink) */
  to?: string | Record<string, unknown>;
  /** Element or component to render the link as. Default `'a'`. */
  as?: string | Component;
  /** Icon name from the icon registry (renders GTIcon) */
  icon?: string;
  /** This is the current page: sets aria-current="page" and the marker */
  current?: boolean;
  /** Show an unread / new-activity dot */
  dot?: boolean;
  /** Screen-reader text for the dot. Default 'new activity' */
  dotLabel?: string;
  /** Nested items (or use the `children` slot with GTNavLink elements) */
  children?: NavLinkItem[];
  /**
   * Whether the sub-items can be folded away. Default `true`. With `false` they
   * are always shown, without a button, and `expanded` has no effect. Without
   * `href` and `to` the item is then a heading, not a link.
   */
  collapsible?: boolean;
  /** Expanded state of the sub-items (v-model:expanded). Defaults to open when a sub-item is current. */
  expanded?: boolean;
  /** Screen-reader text for the expand/collapse button, read before the label. Default 'Submenu' */
  toggleLabel?: string;
  /**
   * aria-current value when `current`. Default `'page'`; use `'true'` when the
   * item filters the page in place (e.g. a folder) instead of navigating.
   */
  currentType?: 'page' | 'location' | 'true';
}
