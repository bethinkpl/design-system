import BasicRichListItem from './BasicRichListItem.vue';

import { withActions } from '@storybook/addon-actions/decorator';
import { useArgs } from '@storybook/preview-api';
import { Args, ArgTypes, Meta, StoryFn } from '@storybook/vue3';
import { DsImage } from '../../../index';
import SlotPlaceholder, {
	SLOT_PLACEHOLDER_SIZES,
} from '../../../../../.storybook/SlotPlaceholder/SlotPlaceholder.vue';
import { ICON_COLORS, ICONS } from '../../Icons/Icon';
import {
	RICH_LIST_ITEM_BACKGROUND_COLOR,
	RICH_LIST_ITEM_BORDER_COLOR,
	RICH_LIST_ITEM_ELEVATION,
	RICH_LIST_ITEM_LAYOUT,
	RICH_LIST_ITEM_SIZE,
	RICH_LIST_ITEM_STATE,
	RICH_LIST_ITEM_VARIANTS,
} from '../RichListItem';
import { toRefs } from 'vue';

export default {
	title: 'Components/RichList/BasicRichListItem',
	component: BasicRichListItem,
	decorators: [
		(story) => ({
			components: { story },
			template: "<div style='display: flex;padding: 16px;'><story /></div>",
		}),
		withActions,
	],
} as Meta<typeof BasicRichListItem>;

const expandStory = (story: StoryFn<typeof BasicRichListItem>, args = {}) => {
	story.argTypes = {
		variant: {
			options: Object.values(RICH_LIST_ITEM_VARIANTS),
			control: 'select',
		},
		size: {
			options: Object.values(RICH_LIST_ITEM_SIZE),
			control: 'select',
		},
		layout: {
			options: Object.values(RICH_LIST_ITEM_LAYOUT),
			control: { type: 'select' },
		},
		state: {
			options: Object.values(RICH_LIST_ITEM_STATE),
			control: 'select',
		},
		iconColor: {
			options: [null, ...Object.values(ICON_COLORS)],
			control: 'select',
		},
		borderColor: {
			options: [null, ...Object.values(RICH_LIST_ITEM_BORDER_COLOR)],
			control: 'select',
		},
		icon: {
			options: [null, ...Object.keys(ICONS)],
			control: 'select',
		},
		iconColorHex: {
			control: 'text',
		},
		borderColorHex: {
			control: 'text',
		},
		eyebrow: {
			control: 'text',
		},
		eyebrowEllipsis: {
			control: 'boolean',
		},
		isEyebrowUppercase: {
			control: 'boolean',
		},
		text: {
			control: 'text',
		},
		textEllipsis: {
			control: 'boolean',
		},
		supportingText: {
			control: 'text',
		},
		supportingTextEllipsis: {
			control: 'boolean',
		},
		isSupportingTextTooltipEnabled: {
			control: 'boolean',
		},
		metadata: {
			control: 'text',
		},
		leadingAccessory: {
			control: 'text',
		},
		textSlot: {
			control: 'text',
		},
		actions: {
			control: 'text',
		},
		draggableIconClassName: {
			control: 'text',
		},
		backgroundColor: {
			options: [null, ...Object.values(RICH_LIST_ITEM_BACKGROUND_COLOR)],
			control: 'select',
		},
		elevation: {
			options: [null, ...Object.values(RICH_LIST_ITEM_ELEVATION)],
			control: 'select',
		},
	} as ArgTypes;

	story.args = {
		size: RICH_LIST_ITEM_SIZE.MEDIUM,
		variant: RICH_LIST_ITEM_VARIANTS.DEFAULT,
		layout: RICH_LIST_ITEM_LAYOUT.HORIZONTAL,
		backgroundColor: RICH_LIST_ITEM_BACKGROUND_COLOR.NEUTRAL,
		elevation: null,
		isDimmed: false,
		isDraggable: true,
		hasDraggableHandler: true,
		icon: null,
		iconColor: null,
		iconColorHex: '',
		hasActionsSlotDivider: true,
		isSelectable: true,
		isSelected: true,
		isTextGroupSelected: false,
		borderColor: null,
		borderColorHex: '',
		state: RICH_LIST_ITEM_STATE.DEFAULT,
		isInteractive: true,
		draggableIconClassName: 'draggableIconClassName-1',

		eyebrow: 'Eyebrow Uppercase',
		eyebrowEllipsis: false,
		isEyebrowUppercase: false,
		text: 'Długa nazwa gdy się nie mieści Praesentium dicta sit. Molestiae unde voluptatem eaque labore.',
		textEllipsis: false,
		supportingText: 'null',
		supportingTextEllipsis: false,
		isSupportingTextTooltipEnabled: false,

		metadata: 'Metadata Slot',
		leadingAccessory: '',
		textSlot: '',
		actions: 'ACS',

		...args,
	} as Args;

	story.parameters = {
		actions: {
			handles: ['icon-click', 'click', 'update:is-selected'],
		},
		layout: 'fullscreen',
		design: {
			type: 'figma',
			url: 'https://www.figma.com/file/izQdYyiBR1GQgFkaOIfIJI/LMS---DS-Components?type=design&node-id=8673-2345&mode=design&t=QeEz8TmzxDbrGYK3-4',
		},
	};

	return story;
};

const InteractiveStoryTemplate: StoryFn<typeof BasicRichListItem> = (args) => {
	const [_, updateArgs] = useArgs();

	return {
		components: { BasicRichListItem },
		setup() {
			return {
				...toRefs(args),
				ICONS,
			};
		},
		methods: {
			updateIsSelected(isSelected) {
				updateArgs({ isSelected });
			},
		},
		template: `
		<basic-rich-list-item
			:size="size"
			:variant="variant"
			:layout="layout"
			:is-interactive="isInteractive"
			:is-draggable="isDraggable"
			:icon="ICONS[icon]"
			:icon-color="iconColor"
			:icon-color-hex="iconColorHex"
			:is-dimmed="isDimmed"
			:border-color="borderColor"
			:border-color-hex="borderColorHex"
			:state="state"
			:eyebrow="eyebrow === 'null' ? null : eyebrow"
			:eyebrow-ellipsis="eyebrowEllipsis"
			:is-eyebrow-uppercase="isEyebrowUppercase"
			:text="text"
			:text-ellipsis="textEllipsis"
			:supporting-text="supportingText === 'null' ? null : supportingText"
			:supporting-text-ellipsis="supportingTextEllipsis"
			:is-supporting-text-tooltip-enabled="isSupportingTextTooltipEnabled"
			:background-color="backgroundColor"
			:elevation="elevation"
			:has-draggable-handler="hasDraggableHandler"
			:has-actions-slot-divider="hasActionsSlotDivider"
			:is-selectable="isSelectable"
			:is-selected="isSelected"
			:is-text-group-selected="isTextGroupSelected"
			@update:is-selected="updateIsSelected"
		>
			<template v-if="metadata" #metadata>
				<div v-html="metadata" />
			</template>
			<template v-if="leadingAccessory" #leadingAccessory>
				<div v-html="leadingAccessory" />
			</template>
			<template v-if="textSlot" #text>
				<div v-html="textSlot" />
			</template>
			<template v-if="actions" #actions>
				<div v-html="actions" />
			</template>
		</basic-rich-list-item>`,
	};
};

export const Interactive = InteractiveStoryTemplate.bind({});
expandStory(Interactive);

const PlaceholderSlotsStoryTemplate: StoryFn<typeof BasicRichListItem> = (args) => {
	const [_, updateArgs] = useArgs();

	return {
		components: { BasicRichListItem, SlotPlaceholder },
		setup() {
			return {
				...toRefs(args),
				SLOT_PLACEHOLDER_SIZES,
			};
		},
		methods: {
			updateIsSelected(isSelected) {
				updateArgs({ isSelected });
			},
		},
		template: `
			<basic-rich-list-item
				:size="size"
				:variant="variant"
				:layout="layout"
				:is-interactive="isInteractive"
				:is-draggable="isDraggable"
				:is-dimmed="isDimmed"
				:border-color="borderColor"
				:border-color-hex="borderColorHex"
				:eyebrow="eyebrow === 'null' ? null : eyebrow"
				:eyebrow-ellipsis="eyebrowEllipsis"
				:is-eyebrow-uppercase="isEyebrowUppercase"
				:text="text"
				:text-ellipsis="textEllipsis"
				:supporting-text="supportingText === 'null' ? null : supportingText"
				:supporting-text-ellipsis="supportingTextEllipsis"
				:is-supporting-text-tooltip-enabled="isSupportingTextTooltipEnabled"
				:state="state"
				:background-color="backgroundColor"
				:elevation="elevation"
				:has-draggable-handler="hasDraggableHandler"
				:has-actions-slot-divider="hasActionsSlotDivider"
				:is-selectable="isSelectable"
				:is-selected="isSelected"
				@update:is-selected="updateIsSelected"
			>
				<template #media>
					<slot-placeholder :size="SLOT_PLACEHOLDER_SIZES.SMALL" label="media" />
				</template>
				<template #leadingAccessory>
					<slot-placeholder :size="SLOT_PLACEHOLDER_SIZES.SMALL" label="leadingAccessory" />
				</template>
				<template #text>
					<slot-placeholder :size="SLOT_PLACEHOLDER_SIZES.SMALL" label="text" />
				</template>
				<template #metadata>
					<slot-placeholder :size="SLOT_PLACEHOLDER_SIZES.SMALL" label="metadata" />
				</template>
				<template #actions>
					<slot-placeholder :size="SLOT_PLACEHOLDER_SIZES.SMALL" label="actions" />
				</template>
			</basic-rich-list-item>`,
	};
};

export const PlaceholderSlots = PlaceholderSlotsStoryTemplate.bind({});
expandStory(PlaceholderSlots);
// All slots are provided by the story template, so their controls are not editable.
PlaceholderSlots.argTypes = {
	...PlaceholderSlots.argTypes,
	leadingAccessory: { control: false },
	metadata: { control: false },
	textSlot: { control: false },
	actions: { control: false },
} as ArgTypes;

const WithMediaStoryTemplate: StoryFn<typeof BasicRichListItem> = (args) => {
	const [_, updateArgs] = useArgs();

	return {
		components: { BasicRichListItem, DsImage },
		setup() {
			return {
				...toRefs(args),
				ICONS,
			};
		},
		methods: {
			updateIsSelected(isSelected) {
				updateArgs({ isSelected });
			},
		},
		template: `
			<basic-rich-list-item
				:size="size"
				:variant="variant"
				:layout="layout"
				:is-interactive="isInteractive"
				:is-draggable="isDraggable"
				:icon="ICONS[icon]"
				:icon-color="iconColor"
				:icon-color-hex="iconColorHex"
				:is-dimmed="isDimmed"
				:border-color="borderColor"
				:border-color-hex="borderColorHex"
				:state="state"
				:eyebrow="eyebrow === 'null' ? null : eyebrow"
				:eyebrow-ellipsis="eyebrowEllipsis"
				:is-eyebrow-uppercase="isEyebrowUppercase"
				:text="text"
				:text-ellipsis="textEllipsis"
				:supporting-text="supportingText === 'null' ? null : supportingText"
				:supporting-text-ellipsis="supportingTextEllipsis"
				:is-supporting-text-tooltip-enabled="isSupportingTextTooltipEnabled"
				:background-color="backgroundColor"
				:elevation="elevation"
				:has-draggable-handler="hasDraggableHandler"
				:has-actions-slot-divider="hasActionsSlotDivider"
				:is-selectable="isSelectable"
				:is-selected="isSelected"
				:is-text-group-selected="isTextGroupSelected"
				@update:is-selected="updateIsSelected"
			>
				<template #media>
					<ds-image :src="imageSrcUsedInStoryBook"/>
				</template>
				<template v-if="metadata" #metadata>
					<div v-html="metadata"/>
				</template>
				<template v-if="actions" #actions>
					<div v-html="actions"/>
				</template>
			</basic-rich-list-item>`,
	};
};

export const WithMedia = WithMediaStoryTemplate.bind({});
expandStory(WithMedia, {
	imageSrcUsedInStoryBook:
		'https://storage.googleapis.com/media-manager/lek/018f6291-3956-7342-8e6b-0ee901d48643/018f6291-3a56-7213-aef6-b5da7253839f.jpg',
});
// The media story does not use the leadingAccessory slot, so its control is not editable.
WithMedia.argTypes = {
	...WithMedia.argTypes,
	leadingAccessory: { control: false },
} as ArgTypes;
