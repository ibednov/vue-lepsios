export type { PaginationMeta } from './types/pagination'
export { emptyPaginationMeta } from './types/pagination'
export { useRevealSecret } from './composables/admin/use-reveal-secret'
export { assemblePrivateFile } from './utils/files/private'
export type { AssembledPrivateFile, PrivateFileMeta } from './utils/files/private'
export { usePrivateFile } from './composables/files/use-private-file'
export { useSortable, moveArrayElement } from './composables/collections/use-sortable'

export { default as CrmDataTable } from './components/admin/crm-data-table.vue'
export { createSelectColumn } from './components/admin/create-select-column'
export type { CrmSelectColumnLabels } from './components/admin/create-select-column'
export { default as CrmTeamMembersView } from './components/admin/crm-team-members-view.vue'
export { default as CrmAccessControlView } from './components/admin/crm-access-control-view.vue'
export { default as CrmServiceSwitcher } from './components/admin/crm-service-switcher.vue'
export { default as CrmPoweredBy } from './components/admin/crm-powered-by.vue'
export { default as CrmSidebarAccount } from './components/admin/crm-sidebar-account.vue'
export { default as CrmNavHub } from './components/admin/crm-nav-hub.vue'
export type { CrmNavHubItem } from './components/admin/crm-nav-hub.vue'
export { default as CrmSidebarNavigation } from './components/admin/crm-sidebar-navigation.vue'
export type {
  CrmSidebarNavigationGroup,
  CrmSidebarNavigationItem,
  CrmSidebarNavigationSection,
} from './components/admin/crm-sidebar-navigation.vue'
export type { CrmServiceOption } from './components/admin/crm-service-switcher.vue'
export type { CrmBulkAction } from './components/admin/crm-bulk-action'
export { default as CrmPagination } from './components/admin/crm-pagination.vue'
export { default as CrmEntityNavigation } from './components/admin/crm-entity-navigation.vue'
export { default as CrmMaskedId } from './components/admin/crm-masked-id.vue'
export { default as CrmNumberField } from './components/admin/crm-number-field.vue'
export { default as Spinner } from './components/ui/spinner/spinner.vue'
export {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from './components/ui/stepper'
export { default as AdminTableFrame } from './components/admin/admin-table-frame.vue'
export { default as AdminShell } from './components/admin/admin-shell.vue'
export { default as CrmBreadcrumbs } from './components/admin/crm-breadcrumbs.vue'
export { default as CrmHeaderAppearance } from './components/admin/crm-header-appearance.vue'
export type { CrmBreadcrumbItem } from './types/breadcrumb'
export {
  buildCrmNavBreadcrumbs,
} from './utils/build-crm-nav-breadcrumbs'
export type {
  BuildCrmNavBreadcrumbsInput,
  CrmNavBreadcrumbGroup,
  CrmNavBreadcrumbLink,
  CrmNavBreadcrumbSection,
} from './utils/build-crm-nav-breadcrumbs'
export {
  crmNavHubPath,
  resolveCrmNavHub,
} from './utils/resolve-crm-nav-hub'
export type {
  CrmNavHubGroup,
  CrmNavHubLink,
  CrmNavHubSection,
  ResolveCrmNavHubResult,
} from './utils/resolve-crm-nav-hub'
export { default as AdminPage } from './components/admin/admin-page.vue'
export { default as CrmPageFrame } from './components/admin/admin-page.vue'
export { default as AdminPageHeader } from './components/admin/admin-page-header.vue'
export { default as CrmPageHeader } from './components/admin/admin-page-header.vue'
export { default as AdminDataGrid } from './components/admin/admin-data-grid.vue'
export { default as AdminMetricGrid } from './components/admin/admin-metric-grid.vue'
export { default as AdminFormDrawer } from './components/admin/admin-form-drawer.vue'
export { default as AdminEmptyState } from './components/admin/admin-empty-state.vue'
export { default as CrmStateBlock } from './components/admin/crm-state-block.vue'
export { default as AdminRowActions } from './components/admin/admin-row-actions.vue'
export { default as CrmViewToggle } from './components/admin/crm-view-toggle.vue'
export { default as CrmKanbanBoard } from './components/admin/crm-kanban-board.vue'
/** @deprecated Prefer AuthPhoneInput (auth/phone/input) */
export { default as PhoneInput } from './components/auth/phone/input/index.vue'
export { default as AuthPhoneInput } from './components/auth/phone/input/index.vue'
export { default as AuthPhoneOtpInput } from './components/auth/phone/otp/input/index.vue'
export { default as AuthPhoneOtpCode } from './components/auth/phone/otp/code/index.vue'
export { default as AuthPhoneOtpView } from './components/auth/phone/otp/view/index.vue'
export { default as AuthPhoneOtpGenerate } from './components/auth/phone/otp/generate/index.vue'
export { default as AuthPhonePassInput } from './components/auth/phone/pass/input/index.vue'
export { default as AuthPhonePassPassword } from './components/auth/phone/pass/password/index.vue'
export {
  normalizeAuthPhone,
  getAuthPhoneCountry,
  isAuthPhoneFilled,
  normalizeAuthPhoneWithCountry,
  formatAuthPhone,
  getParsedAuthPhoneCountry,
} from './utils/auth/phone'
export { NumberField, NumberFieldContent, NumberFieldDecrement, NumberFieldIncrement, NumberFieldInput } from './components/ui/number-field'


export type {
  FieldDateRange,
  FieldInputPhoneLanguage,
  FieldOption,
  FieldThumbnailOption,
  FieldInterface,
  FieldDataInterface,
} from './types/field'

export {
  CurrencyEnum,
  DEFAULT_CURRENCY,
  CURRENCY_FIELD_OPTIONS,
  findCurrencyOption,
  findCurrencyIcon,
  visibleCurrencyOption,
  currencySelectOptions,
} from './utils/params/currency'

export { getCalendarRangeBounds, getCalendarYearOptions } from './utils/calendar/range'
export {
  processFieldsToFieldsData,
  extractValueFromField,
  extractDataFromFields,
} from './utils/fields'
export { sortArray } from './utils/arrays'
export { runBulkAction } from './utils/collections/run-bulk-action'
export type { BulkActionResult } from './utils/collections/run-bulk-action'
export { handleErrorFromResponse } from './utils/error'
export { scrollToTop, lockPageScroll, unlockPageScroll } from './utils/scroll'
export { shareContent } from './utils/share'
export {
  validateEmail,
  clipboardCopy,
  extractUrl,
  extractShareProductTitle,
  withShareProductTitle,
  isMoreThanCharacters,
  isUrl,
} from './utils/text'
export type { ClipboardCopyOptions } from './utils/text'
export {
  formatDate,
  convertDate,
  convertDateToUTC,
  formatDateOnly,
  formatDateOnlyBasedOnLocale,
  formatDateTimeBasedOnLocale,
  formatToISO,
  getDate,
  getTenMinutesFromDate,
  timestamp,
  formatDateToISO,
  formatSecondToHours,
} from './utils/date'
export { useCalendarLocale } from './composables/ui/use-calendar-locale'
export { useConfirmDialog } from './composables/ui/confirm-dialog'
export type { ConfirmDialogVariant } from './composables/ui/confirm-dialog'
export { useNotify } from './composables/ui/notify'
export type { NotifyOptions, NotifyFromApiErrorOptions } from './types/notify'
export { useScrollReveal } from './composables/ui/scroll-reveal'
export { useTermWindow } from './composables/ui/use-term-window'
export { useMarkdown } from './composables/use-markdown'
export {
  LepsiosAnalytics,
  createLepsiosAnalyticsPlugin,
  useAnalytics,
  createAnalytics,
  vTrack,
  createTrackDirective,
  resolveTrackBinding,
  resolveAnalyticsConfig,
} from './lib/analytics'
export {
  createFaroPlugin,
  getFaro,
  initFaro,
  setFaroUser,
  trackPageViews,
} from './lib/observability/faro'
export type { FaroPluginOptions, FaroRouterLike } from './lib/observability/faro'

export type {
  AnalyticsApi,
  AnalyticsTrackData,
  LepsiosAnalyticsConfig,
  LepsiosAnalyticsRouter,
  LepsiosAnalyticsVueOptions,
  ResolvedAnalyticsConfig,
  TrackBinding,
} from './lib/analytics'

export { default as Field } from './components/field/field.vue'
export { default as FieldGroup } from './components/field/group.vue'
export { default as FieldItem } from './components/field/item.vue'
export { default as FieldToggle } from './components/field/toggle.vue'
export { default as FieldThumbnail } from './components/field/thumbnail.vue'
export { default as FieldInputText } from './components/field/input/text.vue'
export { default as FieldInputLink } from './components/field/input/link.vue'
export { default as FieldInputPhone } from './components/field/input/phone.vue'
export type { FieldInputPhoneProps } from './components/field/input/phone.vue'
export { default as FieldInputOtp } from './components/field/input/otp.vue'
export { default as FieldTagsInput } from './components/field/tags-input.vue'
export { default as FieldInputPrice } from './components/field/input/price.vue'
export { default as FieldInputFile } from './components/field/input/file.vue'
export { default as FieldPicker } from './components/field/picker/index.vue'
export { default as FieldPickerDate } from './components/field/picker/date.vue'
export { default as FieldPickerTrigger } from './components/field/picker/trigger.vue'
export { default as FieldTypeGroup } from './components/field/type/group.vue'
export { default as FieldTypeRepeater } from './components/field/type/repeater/index.vue'
export { default as FieldTypeRepeaterCard } from './components/field/type/repeater/card.vue'
export { default as FieldTypeRepeaterDrawer } from './components/field/type/repeater/drawer.vue'

export { isMoreSmScreen, isMoreMdScreen } from './composables/ui/breakpoints'

export { default as ContainerModalDrawer } from './components/shared/container-modal-drawer.vue'
export { default as ConfirmDialog } from './components/shared/ConfirmDialog.vue'
export { default as Datepicker } from './components/shared/Datepicker.vue'
export { default as Timepicker } from './components/shared/Timepicker.vue'
export { default as OptionPicker } from './components/shared/OptionPicker.vue'
export { default as StatusAction } from './components/shared/StatusAction.vue'
export type { StatusActionOption } from './components/shared/StatusAction.vue'
export { default as Empty } from './components/shared/empty.vue'
export { default as EmptyState } from './components/shared/EmptyState.vue'
export { default as StateBlock } from './components/shared/StateBlock.vue'
export type { StateBlockVariant } from './components/shared/StateBlock.vue'
export { default as SheetDrawer } from './components/shared/sheet-drawer.vue'
export { default as ConfirmDrawer } from './components/shared/confirm-drawer/index.vue'
export { default as InfoBlock } from './components/shared/InfoBlock.vue'
export { default as SortDrawer } from './components/shared/sort-drawer/index.vue'
export { default as QrDrawer } from './components/shared/qr-drawer/index.vue'
export { default as UploadWrapper } from './components/shared/upload-wrapper/index.vue'
export { default as SharedDropZone } from './components/shared/drop-zone/index.vue'
export type {
  SharedUiUploadWrapperPayload,
  SharedUiUploadWrapperPayloadFile,
  SharedUiUploadWrapperPayloadUrl,
} from './components/shared/upload-wrapper/types'
export { default as RadioOptionList } from './components/shared/radio-option-list/index.vue'
export { default as FilterChip } from './components/shared/filter-chip/index.vue'
export { default as FilterChipList } from './components/shared/filter-chip-list/index.vue'
export { default as SegmentTabs } from './components/shared/segment-tabs/index.vue'
export type { SegmentTab } from './components/shared/segment-tabs/index.vue'
export { default as AuthorRow } from './components/shared/author-row/index.vue'
export { default as ChatRowAvatar } from './components/shared/chat-row-avatar/index.vue'
export { default as ChatUnreadBadge } from './components/shared/chat-unread-badge/index.vue'
export { default as SharedCalendar } from './components/shared/calendar/index.vue'
export { default as MediaFrame } from './components/shared/media-frame/index.vue'
export type { MediaFrameVariant } from './components/shared/media-frame/index.vue'

export { default as MetricCard } from './components/shared/metric-card/index.vue'
export { default as EntityCard } from './components/shared/entity-card/index.vue'
export { default as InfoCard } from './components/shared/info-card/index.vue'
export { default as MediaCard } from './components/shared/media-card/index.vue'
export { default as MediaChip } from './components/shared/media-chip/index.vue'
export { default as ActionButton } from './components/shared/action-button/index.vue'
export { default as BigButton } from './components/shared/big-button/index.vue'
export { default as BigButtonWrapper } from './components/shared/big-button/wrapper.vue'
export { default as IconButton } from './components/shared/icon-button/index.vue'
export { default as Hint } from './components/shared/hint/index.vue'
export { default as SharedLoader } from './components/shared/loader/index.vue'
export { default as SharedLoaderFull } from './components/shared/loader/full.vue'
export { default as SharedSpinner } from './components/shared/spinner.vue'
export { default as StatusFab } from './components/shared/status-fab/index.vue'
export { default as Toggler } from './components/shared/toggler/index.vue'
export type { TogglerItem } from './components/shared/toggler/index.vue'
export { default as ModalActionItem } from './components/shared/modal-action-item/index.vue'
export { default as ChatShell } from './components/shared/chat/index.vue'
export { default as PostFull } from './components/shared/post-full/index.vue'
export type { SharedUiPostFullMeta, SharedUiPostFullData } from './components/shared/post-full/index.vue'
export { default as LiquidGlass } from './components/shared/liquid-glass.vue'
export { default as MacosWindow } from './components/shared/macos-window/index.vue'

export { default as GlowCard } from './components/shared/glow-card/index.vue'
export { default as RotatingText } from './components/shared/rotating-text/index.vue'
export { default as FaqDetails } from './components/shared/faq-details/index.vue'
export type { FaqDetailsItem } from './components/shared/faq-details/index.vue'
export { default as BrowserWindow } from './components/shared/browser-window/index.vue'
export type { BrowserWindowOs, BrowserWindowTone, BrowserWindowAspect, BrowserWindowVariant } from './components/shared/browser-window/index.vue'
export { default as CaseSection } from './components/shared/case-section/index.vue'
export type { CaseSectionPart, CaseSectionParagraph, CaseSectionMetric, CaseSectionStep, CaseSectionPhone, CaseSectionTeaser } from './components/shared/case-section/index.vue'
export { default as CaseTeaser } from './components/shared/case-teaser/index.vue'
export { default as CatalogCard } from './components/shared/catalog-card/index.vue'
export type { CatalogCardDensity } from './components/shared/catalog-card/index.vue'
export { default as CatalogList } from './components/shared/catalog-list/index.vue'
export type { CatalogListLayout, CatalogListColumns } from './components/shared/catalog-list/index.vue'
export { default as BrutalCard } from './components/shared/brutal-card/index.vue'
export type { BrutalCardColor } from './components/shared/brutal-card/index.vue'
export { default as BrutalChip } from './components/shared/brutal-chip/index.vue'
export { default as TagCloud } from './components/shared/tag-cloud/index.vue'
export type { TagCloudItem } from './components/shared/tag-cloud/index.vue'
export { default as TextReveal } from './components/shared/TextReveal.vue'
export { default as SharedToc } from './components/shared/toc/index.vue'
export { default as SharedTocItem } from './components/shared/toc/item.vue'
export type { TocDocument, TocLinkItem, TocTree, TocItem } from './components/shared/toc/types'
export { LandingFaqSection, LandingFooterSection, LandingHero, LandingNavbar } from './components/landing'
export type { LandingFaqItem, LandingFooterLink, LandingHeroAction, LandingHeroCta, LandingHeroVariant, LandingNavAction, LandingNavItem } from './components/landing'
export { LandingFeatureGrid, LandingStepsSection, LandingCallToAction } from './components/landing'
export type { LandingFeatureItem, LandingStepItem, LandingCallToActionAction } from './components/landing'
export { default as LinkInput } from './components/shared/LinkInput.vue'
