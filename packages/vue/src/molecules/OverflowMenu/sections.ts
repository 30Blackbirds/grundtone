import type { OverflowMenuGroup, OverflowMenuItem } from './types';

/** `groups` when it has entries, otherwise `items` as one group without a label. */
export function menuSections(menu: {
  items: OverflowMenuItem[];
  groups?: OverflowMenuGroup[];
}): OverflowMenuGroup[] {
  return menu.groups?.length ? menu.groups : [{ items: menu.items }];
}
