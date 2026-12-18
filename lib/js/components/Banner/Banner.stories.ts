import Banner from './Banner.vue';
import { BANNER_COLORS, BANNER_SIZES } from './Banner.consts';
import { ICONS } from '../Icons/Icon';
import { FEATURE_ICON_COLOR } from '../Icons/FeatureIcon';

import { Args, ArgTypes, Meta, StoryFn } from '@storybook/vue3';
import { useArgs } from '@storybook/preview-api';

export default {
	title: 'Components/Banner',
	component: Banner,
} as Meta<typeof Banner>;

const StoryTemplate: StoryFn<typeof Banner> = (args) => {
	const [_, updateArgs] = useArgs();

	return {
		components: { Banner },
		setup() {
			return args;
		},
		data() {
			return {
				ICONS: Object.freeze(ICONS),
			};
		},
		methods: {
			onIsExpandedUpdated(isExpanded) {
				updateArgs({
					isExpanded,
				});
			},
		},
		template: `
				<banner
						:closable="closable"
						:icon="ICONS[icon]"
						:color="color"
						:icon-color="iconColor"
						:title="title"
						:buttonText="buttonText"
						:is-expanded="isExpanded"
						:is-icon-hidden-on-mobile="isIconHiddenOnMobile"
						:size="size"
						:is-title-weak="isTitleWeak"
						@update:isExpanded="onIsExpandedUpdated"
				>
				<template v-if="defaultText" #defaultText><span v-html="defaultText" /></template>
				<template v-if="expandedText" #expandedText>
					<div v-html="expandedText" />
				</template>
				<template v-if="rightSlot" #rightSlot>
					<div v-html="rightSlot" />
				</template>
				</banner>`,
	};
};

export const Interactive = StoryTemplate.bind({});

const args = {
	size: BANNER_SIZES.MEDIUM,
	color: BANNER_COLORS.DEFAULT,
	icon: null,
	iconColor: null,
	isIconHiddenOnMobile: false,
	title: 'Banner Title',
	isTitleWeak: false,
	buttonText: '',
	closable: false,
	isExpanded: false,
	defaultText:
		'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas ultrices malesuada vehicula. Mauris egestas scelerisque enim, condimentum aliquet arcu bibendum nec.',
	expandedText: '',
	rightSlot: '',
} as Args;

const argTypes = {
	closable: { control: 'boolean' },
	icon: {
		control: 'select',
		options: [null, ...Object.keys(ICONS)],
	},
	iconColor: {
		control: 'select',
		options: [null, ...Object.values(FEATURE_ICON_COLOR)],
		description: 'Applied only when color is default',
		if: { arg: 'color', eq: BANNER_COLORS.DEFAULT },
	},
	isIconHiddenOnMobile: {
		control: 'boolean',
	},
	color: {
		control: 'select',
		options: Object.values(BANNER_COLORS),
	},
	title: {
		control: 'text',
	},
	isTitleWeak: {
		control: 'boolean',
	},
	buttonText: {
		control: 'text',
	},
	defaultText: {
		control: 'text',
	},
	expandedText: {
		control: 'text',
	},
	rightSlot: {
		control: 'text',
	},
	isExpanded: {
		control: 'boolean',
	},
	size: {
		control: 'select',
		options: Object.values(BANNER_SIZES),
	},
} as ArgTypes;

Interactive.argTypes = argTypes;
Interactive.args = args;

Interactive.parameters = {
	design: {
		type: 'figma',
		url: 'https://www.figma.com/file/izQdYyiBR1GQgFkaOIfIJI/LMS---DS---Components?node-id=3696%3A68274',
	},
};
