export const RICH_LIST_ITEM_VARIANTS = {
	DEFAULT: 'default',
	FLAT: 'flat',
} as const;
export type RichListItemVariant =
	(typeof RICH_LIST_ITEM_VARIANTS)[keyof typeof RICH_LIST_ITEM_VARIANTS];

export const RICH_LIST_ITEM_STATE = {
	DEFAULT: 'default',
	LOADING: 'loading',
	DRAG: 'drag',
} as const;
export type RichListItemState = (typeof RICH_LIST_ITEM_STATE)[keyof typeof RICH_LIST_ITEM_STATE];

export const RICH_LIST_ITEM_SIZE = {
	SMALL: 'small',
	MEDIUM: 'medium',
} as const;
export type RichListItemSize = (typeof RICH_LIST_ITEM_SIZE)[keyof typeof RICH_LIST_ITEM_SIZE];

export const RICH_LIST_ITEM_BORDER_COLOR = {
	DEFAULT: 'default',
	PRIMARY: 'primary',
	PRIMARY_WEAK: 'primary-weak',
	NEUTRAL_HEAVY: 'neutral-heavy',
	NEUTRAL_STRONG: 'neutral-strong',
	NEUTRAL: 'neutral',
	NEUTRAL_WEAK: 'neutral-weak',
	NEUTRAL_GHOST: 'neutral-ghost',
	DANGER: 'danger',
	DANGER_WEAK: 'danger-weak',
	FAIL: 'fail',
	FAIL_WEAK: 'fail-weak',
	WARNING: 'warning',
	WARNING_WEAK: 'warning-weak',
	SUCCESS: 'success',
	SUCCESS_WEAK: 'success-weak',
	INFO: 'info',
	INFO_WEAK: 'info-weak',
	ACCENT: 'accent',
	ACCENT_WEAK: 'accent-weak',
} as const;
export type RichListItemBorderColor =
	(typeof RICH_LIST_ITEM_BORDER_COLOR)[keyof typeof RICH_LIST_ITEM_BORDER_COLOR];

export const RICH_LIST_ITEM_BACKGROUND_COLOR = {
	NEUTRAL: 'neutral',
	NEUTRAL_WEAK: 'neutral-weak',
} as const;
export type RichListItemBackgroundColor =
	(typeof RICH_LIST_ITEM_BACKGROUND_COLOR)[keyof typeof RICH_LIST_ITEM_BACKGROUND_COLOR];

export const RICH_LIST_ITEM_ELEVATION = {
	SMALL: 'small',
} as const;
export type RichListItemElevation =
	(typeof RICH_LIST_ITEM_ELEVATION)[keyof typeof RICH_LIST_ITEM_ELEVATION];

export const RICH_LIST_ITEM_LAYOUT = {
	HORIZONTAL: 'horizontal',
	VERTICAL: 'vertical',
} as const;
export type RichListItemLayout = (typeof RICH_LIST_ITEM_LAYOUT)[keyof typeof RICH_LIST_ITEM_LAYOUT];

// Keep in sync with $rich-list-item-media-horizontal-width and -height
export const RICH_LIST_ITEM_MEDIA_HORIZONTAL_WIDTH = 100;
export const RICH_LIST_ITEM_MEDIA_HORIZONTAL_HEIGHT = 80;
