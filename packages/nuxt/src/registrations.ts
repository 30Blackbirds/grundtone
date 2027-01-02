// Names registered from the package ENTRY, not from a directory scan.
//
// 🔴 WHY NOT A DIRECTORY (riff zh3ayeik, two measured defects):
//   1. '@grundtone/vue' ships only dist + scss (measured on the published
//      tarball: 3.1.0 has 0 src entries, 2.23.3 had 255). Registering from
//      ../../vue/src therefore points at a directory a consumer does not have.
//   2. A component loaded from src and a consumer's own
//      `import { useToast } from '@grundtone/vue'` (dist) are two module
//      instances. useToast keeps toastState in a module-level reactive, so the
//      container reads one state and the consumer writes the other — and
//      nothing errors; the toast simply never appears.
// Registering everything through the entry gives consumers one instance and
// needs nothing but the published files.
//
// registrations.test.ts compares these lists to what the built package
// actually exports, so a new component fails the test instead of silently
// not being auto-imported.

/** Every GT* component exported by @grundtone/vue. */
export const COMPONENT_NAMES = [
  'GTAccordion',
  'GTAccordionItem',
  'GTAddressInput',
  'GTAlert',
  'GTAnchorLinks',
  'GTAppShell',
  'GTAutocomplete',
  'GTAvatar',
  'GTBackLink',
  'GTBackToTop',
  'GTBadge',
  'GTBarChart',
  'GTBreadcrumb',
  'GTBulkActionBar',
  'GTButton',
  'GTCard',
  'GTCarousel',
  'GTCarouselSlide',
  'GTChartContainer',
  'GTChartLegend',
  'GTCheckList',
  'GTCheckbox',
  'GTCheckboxGroup',
  'GTCluster',
  'GTCodeBlock',
  'GTCommandPalette',
  'GTConfirmDialog',
  'GTContextMenu',
  'GTCookieMessage',
  'GTCopyBox',
  'GTCopyButton',
  'GTCountdown',
  'GTDateInput',
  'GTDatePicker',
  'GTDetails',
  'GTDivider',
  'GTDrawer',
  'GTDropZone',
  'GTEmptyState',
  'GTErrorPage',
  'GTFileUpload',
  'GTFocusPoint',
  'GTFolderList',
  'GTHero',
  'GTIcon',
  'GTIconButton',
  'GTInput',
  'GTItemPicker',
  'GTKbd',
  'GTMediaGrid',
  'GTMediaTile',
  'GTMenuBar',
  'GTMeter',
  'GTModal',
  'GTNavLink',
  'GTNavList',
  'GTOtpInput',
  'GTOverflowMenu',
  'GTPageHeader',
  'GTPagination',
  'GTPasswordInput',
  'GTPopover',
  'GTRadioGroup',
  'GTRichText',
  'GTSearchField',
  'GTSelect',
  'GTSkeleton',
  'GTSkipLink',
  'GTSlider',
  'GTSortableList',
  'GTSpinner',
  'GTSplitButton',
  'GTSplitPane',
  'GTStack',
  'GTStatusLamp',
  'GTStepper',
  'GTSummaryItem',
  'GTSummaryList',
  'GTTabPanel',
  'GTTable',
  'GTTabs',
  'GTTag',
  'GTTagInput',
  'GTTextarea',
  'GTToast',
  'GTToastContainer',
  'GTToggle',
  'GTToggleGroup',
  'GTTooltip',
  'GTTreeView',
  'GTWeekCalendar',
] as const;

/** Composables exported by @grundtone/vue (auto-imported for consumers). */
export const COMPOSABLE_NAMES = [
  'useCommandPaletteShortcut',
  'useDateField',
  'useDawaAutocomplete',
  'useDebouncedRef',
  'useDownload',
  'useField',
  'useFileDrop',
  'useFormValidation',
  'useStore',
  'useTheme',
  'useToast',
] as const;

/** Values that are neither components nor composables, auto-imported from the entry. */
export const VALUE_NAMES = [
  'GT_DIALOG_DEFAULTS_KEY',
  'GT_ICON_REGISTRY_KEY',
  'provideDialogDefaults',
] as const;

/** Validator factories, auto-imported from @grundtone/utils. */
export const VALIDATOR_NAMES = [
  'composeValidators',
  'cpr',
  'cvr',
  'date',
  'dateFuture',
  'datePast',
  'email',
  'maxLength',
  'minLength',
  'otp',
  'password',
  'passwordStrength',
  'pattern',
  'phone',
  'required',
  'url',
] as const;
