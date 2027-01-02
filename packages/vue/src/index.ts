/**
 * @grundtone/vue
 *
 * Vue 3 component library for the Grundtone design system.
 */

// Design system tokens (CSS custom properties) — bundled into dist/index.css
import '@grundtone/design-system/dist/index.css';

// Atoms
export { GTBackLink } from './atoms/BackLink';
export type { BackLinkProps } from './atoms/BackLink';
export { GTBackToTop } from './atoms/BackToTop';
export type { BackToTopProps } from './atoms/BackToTop';
export { GTAutocomplete } from './atoms/Autocomplete';
export type {
  AutocompleteProps,
  AutocompleteSuggestion,
  AutocompleteSize,
} from './atoms/Autocomplete';
export { GTFileUpload } from './atoms/FileUpload';
export type { FileUploadProgress, FileUploadProps } from './atoms/FileUpload';
export { GTDropZone } from './atoms/DropZone';
export type { DropZoneProps } from './atoms/DropZone';
export {
  GTFocusPoint,
  focusToObjectPosition,
  pointFromEvent,
} from './atoms/FocusPoint';
export type { FocusPointProps, FocusPointValue } from './atoms/FocusPoint';
export { GTAvatar } from './atoms/Avatar';
export type { AvatarProps, AvatarSize, AvatarShape } from './atoms/Avatar';
export { GTBadge } from './atoms/Badge';
export type { BadgeProps, BadgeVariant, BadgeSize } from './atoms/Badge';
export { GTButton } from './atoms/Button';
export { GTDetails } from './atoms/Details';
export type { DetailsProps, DetailsVariant } from './atoms/Details';
export type {
  ButtonProps,
  ButtonVariant,
  ButtonSize,
  ButtonRadius,
} from './atoms/Button';
export { GTIcon } from './atoms/Icon';
export type { IconProps, IconSize } from './atoms/Icon';
export { GT_ICON_REGISTRY_KEY } from './atoms/Icon';
export type { IconDefinition, IconRegistry } from '@grundtone/core';
export { GTCheckList } from './atoms/CheckList';
export type { CheckListProps, CheckListItem } from './atoms/CheckList';
export { GTCountdown } from './atoms/Countdown';
export type { CountdownProps, CountdownSlotProps } from './atoms/Countdown';
export { GTDivider } from './atoms/Divider';
export type { DividerProps, DividerSpacing } from './atoms/Divider';
export { GTCheckbox } from './atoms/Checkbox';
export type { CheckboxProps } from './atoms/Checkbox';
export { GTDateInput } from './atoms/DateInput';
export type {
  DateInputProps,
  DateInputValue,
  DateInputSize,
} from './atoms/DateInput';
export { GTInput } from './atoms/Input';
export {
  GTKbd,
  describeKey,
  isApplePlatform,
  matchesKeys,
  parseKeys,
} from './atoms/Kbd';
export type {
  KbdProps,
  KbdSize,
  KbdKeys,
  KbdKeyNames,
  KbdPlatform,
} from './atoms/Kbd';
export { GTOtpInput } from './atoms/OtpInput';
export type { OtpInputProps } from './atoms/OtpInput';
export { GTPasswordInput } from './atoms/PasswordInput';
export type { PasswordInputProps } from './atoms/PasswordInput';
export { GTSelect } from './atoms/Select';
export { GTSlider } from './atoms/Slider';
export type { SliderProps } from './atoms/Slider';
export { GTSkeleton } from './atoms/Skeleton';
export type { SkeletonProps, SkeletonShape } from './atoms/Skeleton';
export { GTSkipLink } from './atoms/SkipLink';
export type { SkipLinkProps } from './atoms/SkipLink';
export { GTTag } from './atoms/Tag';
export type { TagProps, TagShape, TagSize } from './atoms/Tag';
export { GTTextarea } from './atoms/Textarea';
export type { TextareaProps } from './atoms/Textarea';
export { GTTooltip } from './atoms/Tooltip';
export type {
  TooltipProps,
  TooltipPosition,
  TooltipTrigger,
} from './atoms/Tooltip';
export { GTSpinner } from './atoms/Spinner';
export type {
  SpinnerProps,
  SpinnerSize,
  SpinnerVariant,
} from './atoms/Spinner';
export type {
  SelectProps,
  SelectOption,
  SelectOptionGroup,
  SelectSize,
} from './atoms/Select';
export type {
  InputProps,
  InputSize,
  InputType,
  InputRadius,
  InputWidth,
  InputCharWidth,
} from './atoms/Input';
export { GTCluster } from './atoms/Cluster';
export type {
  ClusterAlign,
  ClusterJustify,
  ClusterProps,
} from './atoms/Cluster';
export { GTStack } from './atoms/Stack';
export type { LayoutGap, StackProps } from './atoms/Stack';
export { GTStatusLamp } from './atoms/StatusLamp';
export type {
  StatusLampProps,
  StatusLampSize,
  StatusLampState,
} from './atoms/StatusLamp';
export { GTToggle } from './atoms/Toggle';
export type { ToggleProps, ToggleSize } from './atoms/Toggle';

// Theme
export { default as GrundtoneThemeProvider } from './ThemeProvider.vue';
export { applyThemeToDOM, applyThemeTokens } from './applyThemeToDOM';
export type { PartialThemeTokens } from './applyThemeToDOM';
export { getSystemThemeMode } from '@grundtone/utils';

// Composables
export { useTheme } from './composables/useTheme';
export { useDebouncedRef } from './composables/useDebouncedRef';
export { useDawaAutocomplete } from './composables/useDawaAutocomplete';
export type {
  DawaType,
  DawaResult,
  UseDawaAutocompleteOptions,
  UseDawaAutocompleteReturn,
} from './composables/useDawaAutocomplete';
export { useField } from './composables/useField';
export type { UseFieldOptions, UseFieldReturn } from './composables/useField';
export { useDateField } from './composables/useDateField';
export type {
  UseDateFieldOptions,
  UseDateFieldReturn,
} from './composables/useDateField';
export { useFormValidation } from './composables/useFormValidation';
export type { UseFormValidationReturn } from './composables/useFormValidation';
export { useDownload } from './composables/useDownload';
export type { UseDownloadReturn } from './composables/useDownload';
export { useStore } from './composables/useStore';
export type { UseStoreOptions } from './composables/useStore';
export { useToast } from './composables/useToast';
export { useFileDrop, isFileDrag } from './composables/useFileDrop';
export type {
  UseFileDropOptions,
  UseFileDropReturn,
} from './composables/useFileDrop';
export type { UseToastReturn } from './composables/useToast';

// Validators (re-exported from @grundtone/utils)
export {
  required,
  email,
  phone,
  cpr,
  cvr,
  date,
  datePast,
  dateFuture,
  password,
  passwordStrength,
  otp,
  minLength,
  maxLength,
  pattern,
  url,
  composeValidators,
} from '@grundtone/utils';
export type { Validator, ValidationResult } from '@grundtone/utils';

// Molecules
export { GTAccordion, GTAccordionItem } from './molecules/Accordion';
export { GTCarousel, GTCarouselSlide } from './molecules/Carousel';
export type { CarouselProps, CarouselSlideProps } from './molecules/Carousel';
export { GTBarChart } from './molecules/BarChart';
export type { BarChartItem, BarChartProps } from './molecules/BarChart';

export { GTChartContainer, GTChartLegend } from './molecules/Chart';
export type {
  ChartConfig,
  ChartConfigItem,
  ChartContainerProps,
  ChartLegendProps,
} from './molecules/Chart';
export type {
  AccordionProps,
  AccordionVariant,
  AccordionTransition,
  AccordionItemProps,
} from './molecules/Accordion';
export { GTAddressInput } from './molecules/AddressInput';
export type {
  AddressInputProps,
  AddressInputSize,
} from './molecules/AddressInput';
export { GTDatePicker } from './molecules/DatePicker';
export { GTErrorPage } from './molecules/ErrorPage';
export type { ErrorPageProps } from './molecules/ErrorPage';
export type { DatePickerProps } from './molecules/DatePicker';
export { GTAlert } from './molecules/Alert';
export { GTAnchorLinks } from './molecules/AnchorLinks';
export type { AnchorLinksProps, AnchorLinkItem } from './molecules/AnchorLinks';
export type { AlertProps, AlertVariant } from './molecules/Alert';
export { GTAppShell } from './molecules/AppShell';
export type { AppShellProps } from './molecules/AppShell';
export { GTBulkActionBar } from './molecules/BulkActionBar';
export type {
  BulkActionBarProps,
  BulkActionState,
} from './molecules/BulkActionBar';
export { GTEmptyState } from './molecules/EmptyState';
export type {
  EmptyStateProps,
  EmptyStateHeadingLevel,
} from './molecules/EmptyState';
export { GTDrawer } from './molecules/Drawer';
export type { DrawerProps, DrawerSide } from './molecules/Drawer';
export { GTConfirmDialog } from './molecules/ConfirmDialog';
export type { ConfirmDialogProps } from './molecules/ConfirmDialog';
export { GTPageHeader } from './molecules/PageHeader';
export type { PageHeaderProps } from './molecules/PageHeader';
export { GTPagination, paginationItems } from './molecules/Pagination';
export type { PaginationItem, PaginationProps } from './molecules/Pagination';
export { GTRichText } from './molecules/RichText';
export { fromHTML } from './molecules/RichText';
export type {
  RichTextProps,
  RichTextFeature,
  RichTextLabels,
} from './molecules/RichText';
export { GTHero } from './molecules/Hero';
export type { HeroProps, HeroAlign, HeroBackground } from './molecules/Hero';
export { GTCodeBlock } from './atoms/CodeBlock';
export type { CodeBlockProps } from './atoms/CodeBlock';
export { GTCopyButton } from './atoms/CopyButton';
export type { CopyButtonProps } from './atoms/CopyButton';
export { GTIconButton } from './atoms/IconButton';
export type { IconButtonProps } from './atoms/IconButton';
export { GTCopyBox } from './molecules/CopyBox';
export type { CopyBoxProps } from './molecules/CopyBox';
export { GTItemPicker } from './molecules/ItemPicker';
export type {
  ItemPickerActionsSlotProps,
  ItemPickerFound,
  ItemPickerItem,
  ItemPickerItemSlotProps,
  ItemPickerPanelSlotProps,
  ItemPickerProps,
} from './molecules/ItemPicker';
export { GTTagInput } from './molecules/TagInput';
export type { TagInputProps, TagInputSize } from './molecules/TagInput';
export { GTMeter } from './atoms/Meter';
export type {
  MeterProps,
  MeterVariant,
  MeterTone,
  MeterThreshold,
  ThresholdDirection,
} from './atoms/Meter';
export { GTBreadcrumb } from './molecules/Breadcrumb';
export type { BreadcrumbProps, BreadcrumbItem } from './molecules/Breadcrumb';
export { GTCard } from './molecules/Card';
export type { CardProps, CardVariant } from './molecules/Card';
export { GTCheckboxGroup } from './molecules/CheckboxGroup';
export type {
  CheckboxGroupProps,
  CheckboxOption,
} from './molecules/CheckboxGroup';
export { GTFolderList } from './molecules/FolderList';
export type {
  FolderDropDetail,
  FolderItem,
  FolderListProps,
} from './molecules/FolderList';
export {
  GTMediaGrid,
  GTMediaTile,
  MEDIA_DRAG_MIME,
  hasMediaDragPayload,
  readMediaDragPayload,
  writeMediaDragPayload,
} from './molecules/MediaGrid';
export type {
  MediaDragPayload,
  MediaDragStartDetail,
  MediaGridProps,
  MediaId,
  MediaItem,
  MediaTileProps,
} from './molecules/MediaGrid';
export {
  GTModal,
  GT_DIALOG_DEFAULTS_KEY,
  provideDialogDefaults,
} from './molecules/Modal';
export type {
  DialogDefaults,
  ModalCloseIcon,
  ModalClosePosition,
  ModalProps,
  ModalSize,
  ModalTitleAlign,
  ModalTransition,
  ModalVariant,
} from './molecules/Modal';
export {
  GTCommandPalette,
  useCommandPaletteShortcut,
} from './molecules/CommandPalette';
export type {
  CommandPaletteGroup,
  CommandPaletteItem,
  CommandPaletteItemSlotProps,
  CommandPaletteProps,
} from './molecules/CommandPalette';
export { GTNavLink, GTNavList } from './molecules/NavLink';
export type { NavLinkProps, NavLinkItem } from './molecules/NavLink';
export { GTMenuBar } from './molecules/MenuBar';
export type {
  MenuBarEntry,
  MenuBarItem,
  MenuBarLabelSlotProps,
  MenuBarMenu,
  MenuBarProps,
  MenuBarSeparator,
} from './molecules/MenuBar';
export { GTSplitPane } from './molecules/SplitPane';
export type {
  SplitPaneOrientation,
  SplitPaneProps,
  SplitPaneUnit,
} from './molecules/SplitPane';
export { GTTreeView } from './molecules/TreeView';
export type {
  TreeId,
  TreeNode,
  TreeViewNodeSlotProps,
  TreeViewProps,
} from './molecules/TreeView';
export { GTSortableList } from './molecules/SortableList';
export type {
  SortableAnnounceContext,
  SortableItem,
  SortableListProps,
  SortableReorderDetail,
  SortableSlotProps,
} from './molecules/SortableList';
export { GTPopover } from './molecules/Popover';
export type {
  PopoverProps,
  PopoverSlotProps,
  PopoverTriggerSlotProps,
} from './molecules/Popover';
export { GTContextMenu } from './molecules/ContextMenu';
export type { ContextMenuProps } from './molecules/ContextMenu';
export { GTToggleGroup } from './molecules/ToggleGroup';
export type {
  ToggleGroupOption,
  ToggleGroupProps,
} from './molecules/ToggleGroup';
export { GTSplitButton } from './molecules/SplitButton';
export type { SplitButtonProps } from './molecules/SplitButton';
export { GTOverflowMenu } from './molecules/OverflowMenu';
export type {
  OverflowMenuProps,
  OverflowMenuItem,
  OverflowMenuItemAvatar,
  OverflowMenuGroup,
  OverflowMenuTriggerSlotProps,
} from './molecules/OverflowMenu';
export { GTSearchField } from './molecules/SearchField';
export type {
  SearchFieldProps,
  SearchSuggestion,
} from './molecules/SearchField';
export { GTCookieMessage } from './molecules/CookieMessage';
export type { CookieMessageProps } from './molecules/CookieMessage';
export { GTTabs, GTTabPanel } from './molecules/Tabs';
export type {
  TabsProps,
  TabsBeforeChange,
  TabsVariant,
  TabsOrientation,
  TabsSize,
  TabItem,
  TabPanelProps,
} from './molecules/Tabs';
export { GTStepper } from './molecules/Stepper';
export type { StepperProps, StepperStep } from './molecules/Stepper';
export { GTToast, GTToastContainer } from './molecules/Toast';
export type {
  ToastProps,
  ToastContainerProps,
  ToastItem,
  ToastVariant,
  ToastPosition,
  ToastAction,
  ToastOptions,
} from './molecules/Toast';
export { GTRadioGroup } from './molecules/RadioGroup';
export type { RadioGroupProps, RadioOption } from './molecules/RadioGroup';
export { GTSummaryList, GTSummaryItem } from './molecules/SummaryList';
export type {
  SummaryListProps,
  SummaryListVariant,
  SummaryItemProps,
} from './molecules/SummaryList';
export { GTTable } from './molecules/Table';
export { GTWeekCalendar } from './molecules/WeekCalendar';
export type {
  WeekCalendarEvent,
  WeekCalendarEventState,
  WeekCalendarHeadingContext,
  WeekCalendarLabels,
  WeekCalendarLabelsInput,
  WeekCalendarNavigateAction,
  WeekCalendarNavigateDetail,
  WeekCalendarProps,
  WeekCalendarSlot,
  WeekCalendarView,
} from './molecules/WeekCalendar';
export type {
  TableProps,
  TableColumn,
  TableVariant,
  TableDensity,
  SortDirection,
  TableStackBreakpoint,
  TableEditEvent,
  TableEditSlotProps,
} from './molecules/Table';
