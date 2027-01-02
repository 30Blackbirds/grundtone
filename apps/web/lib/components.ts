// Every documented Vue component, grouped by what it is for. The slug is the
// name of its docs page; components.test.ts compares the list to the pages.
export interface ComponentGroup {
  label: string;
  /** Docs page and name */
  items: [slug: string, name: string][];
}

export const DOCS_URL = 'https://docs.grundtone.dev';

export const docsPage = (path: string) => `${DOCS_URL}/${path}.html`;

export const componentGroups: ComponentGroup[] = [
  {
    label: 'Forms',
    items: [
      ['address-input', 'Address Input'],
      ['autocomplete', 'Autocomplete'],
      ['checkbox', 'Checkbox'],
      ['checkbox-group', 'Checkbox Group'],
      ['date-input', 'Date Input'],
      ['date-picker', 'Date Picker'],
      ['drop-zone', 'Drop Zone'],
      ['file-upload', 'File Upload'],
      ['focus-point', 'Focus Point'],
      ['input', 'Input'],
      ['item-picker', 'Item Picker'],
      ['otp-input', 'OTP Input'],
      ['password-input', 'Password Input'],
      ['radio-group', 'Radio Group'],
      ['rich-text', 'Rich Text'],
      ['search-field', 'Search Field'],
      ['select', 'Select'],
      ['slider', 'Slider'],
      ['tag-input', 'Tag Input'],
      ['textarea', 'Textarea'],
      ['toggle', 'Toggle'],
      ['toggle-group', 'Toggle Group'],
    ],
  },
  {
    label: 'Data',
    items: [
      ['avatar', 'Avatar'],
      ['badge', 'Badge'],
      ['bulk-action-bar', 'Bulk Action Bar'],
      ['bar-chart', 'Bar Chart'],
      ['chart', 'Chart'],
      ['check-list', 'Check List'],
      ['code-block', 'Code Block'],
      ['copy-box', 'Copy Box'],
      ['countdown', 'Countdown'],
      ['folder-list', 'Folder List'],
      ['icon', 'Icon'],
      ['kbd', 'Kbd'],
      ['media-grid', 'Media Grid'],
      ['meter', 'Meter'],
      ['skeleton', 'Skeleton'],
      ['sortable-list', 'Sortable List'],
      ['status-lamp', 'Status Lamp'],
      ['summary-list', 'Summary List'],
      ['table', 'Table'],
      ['tag', 'Tag'],
      ['tree-view', 'Tree View'],
      ['week-calendar', 'Week Calendar'],
    ],
  },
  {
    label: 'Navigation and actions',
    items: [
      ['anchor-links', 'Anchor Links'],
      ['back-link', 'Back Link'],
      ['back-to-top', 'Back to Top'],
      ['breadcrumb', 'Breadcrumb'],
      ['button', 'Button'],
      ['command-palette', 'Command Palette'],
      ['context-menu', 'Context Menu'],
      ['copy-button', 'Copy Button'],
      ['icon-button', 'Icon Button'],
      ['menu-bar', 'Menu Bar'],
      ['nav-link', 'Nav Link'],
      ['overflow-menu', 'Overflow Menu'],
      ['pagination', 'Pagination'],
      ['skip-link', 'Skip Link'],
      ['split-button', 'Split Button'],
      ['stepper', 'Stepper'],
      ['tabs', 'Tabs'],
    ],
  },
  {
    label: 'Dialogs and messages',
    items: [
      ['alert', 'Alert'],
      ['confirm-dialog', 'Confirm Dialog'],
      ['cookie-message', 'Cookie Message'],
      ['drawer', 'Drawer'],
      ['empty-state', 'Empty State'],
      ['error-page', 'Error Page'],
      ['modal', 'Modal'],
      ['popover', 'Popover'],
      ['spinner', 'Spinner'],
      ['toast', 'Toast'],
      ['tooltip', 'Tooltip'],
    ],
  },
  {
    label: 'Layout',
    items: [
      ['accordion', 'Accordion'],
      ['app-shell', 'App Shell'],
      ['card', 'Card'],
      ['carousel', 'Carousel'],
      ['cluster', 'Cluster'],
      ['details', 'Details'],
      ['divider', 'Divider'],
      ['hero', 'Hero'],
      ['page-header', 'Page Header'],
      ['split-pane', 'Split Pane'],
      ['stack', 'Stack'],
    ],
  },
];

export const componentCount = componentGroups.reduce(
  (sum, group) => sum + group.items.length,
  0,
);
