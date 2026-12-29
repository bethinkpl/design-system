<template>
	<div
		class="ds-drawerHeader"
		:class="{
			'-ds-backgroundDefault': backgroundColor === DRAWER_HEADER_BACKGROUND_COLORS.DEFAULT,
		}"
	>
		<div class="ds-drawerHeader__headerWrapper">
			<div class="ds-drawerHeader__titleWrapper">
				<ds-button
					v-if="isSecondLevel"
					:icon-left="ICONS.FA_CHEVRON_LEFT"
					:variant="BUTTON_VARIANTS.TEXT"
					class="ds-drawerHeader__secondLevel"
					@click="$emit('backClicked')"
				>
					{{ t('ds.globals.back') }}
				</ds-button>
				<div :class="{ '-ds-hidden': isSecondLevel }" class="ds-drawerHeader__firstLevel">
					<icon-button
						v-if="hasBackButton"
						:size="ICON_BUTTON_SIZES.MEDIUM"
						:icon="ICONS.FA_CHEVRON_LEFT"
						@click="$emit('backClicked')"
					/>
					<div class="ds-drawerHeader__textWrapper">
						<span
							v-if="eyebrowText"
							:class="{
								'-ds-isInteractive': isInteractiveEyebrow,
								'-ds-ellipsis': eyebrowEllipsis,
								'-ds-uppercase': isEyebrowTextUppercase,
							}"
							class="ds-drawerHeader__eyebrow"
							@click="isInteractiveEyebrow && $emit('eyebrowClicked')"
						>
							{{ eyebrowText }}
						</span>
						<div class="ds-drawerHeader__title">
							<icon
								v-if="leftIcon"
								:icon="leftIcon"
								:size="ICON_SIZES.X_SMALL"
								class="ds-drawerHeader__leftIcon"
							/>
							<span
								v-if="title"
								class="ds-drawerHeader__titleText"
								:class="{
									'-ds-ellipsis': titleEllipsis,
									'-ds-uppercase': isTitleTextUppercase,
									[`-ds-${titleColor}`]: true,
								}"
								:title="titleEllipsis ? title : undefined"
								>{{ title }}</span
							>
							<chip v-if="chipLabel" :label="chipLabel" />
							<div v-if="$slots.titleTrailing">
								<slot name="titleTrailing" />
							</div>
						</div>
					</div>
				</div>
				<div v-if="$slots.actions" class="ds-drawerHeader__actions">
					<slot name="actions" />
				</div>
				<icon-button
					v-if="isClosable"
					:color="ICON_COLORS.NEUTRAL"
					:icon="ICONS.FA_XMARK"
					:size="ICON_BUTTON_SIZES.MEDIUM"
					@click="$emit('close')"
				/>
			</div>
			<slot name="supporting" />
		</div>
		<divider v-if="hasDivider" :size="DIVIDER_SIZES.L" :prominence="DIVIDER_PROMINENCES.WEAK" />
	</div>
</template>

<style lang="scss" scoped>
@import '../../../../styles/settings/spacings';
@import '../../../../styles/settings/typography/tokens';
@import '../../../../styles/settings/colors/tokens';

$minimal-drawer-header-height: 58px;

.ds-drawerHeader {
	display: flex;
	flex-direction: column;

	&.-ds-backgroundDefault {
		background-color: $color-default-background;
	}

	&__headerWrapper {
		min-height: $minimal-drawer-header-height;
		padding: $space-6;
	}

	&__secondLevel {
		position: absolute !important; // it is required so firstLevel content does not make component wider when hidden, and important is needed so component does not change its width when button was clicked
	}

	&__leftIcon {
		color: $color-neutral-icon;
	}

	&__firstLevel {
		align-items: center;
		display: flex;
		min-width: 0;

		&.-ds-hidden {
			visibility: hidden; // by this we make sure that height does not change when switching to second level
		}
	}

	&__textWrapper {
		display: flex;
		flex-direction: column;
		min-width: 0;
		padding-left: $space-2;
		row-gap: $space-2;
	}

	&__eyebrow {
		@include info-s-default-bold;

		color: $color-neutral-text-weak;

		&.-ds-uppercase {
			@include info-s-extensive-bold-uppercase;
		}

		&.-ds-isInteractive:hover {
			color: $color-neutral-text-weak-hovered;
			cursor: pointer;
		}

		&.-ds-ellipsis {
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}
	}

	&__title {
		align-items: center;
		column-gap: $space-3;
		display: flex;
	}

	&__titleText {
		@include heading-s-default-bold;

		&.-ds-uppercase {
			@include heading-s-default-bold-uppercase;
		}

		&.-ds-neutralStrong {
			color: $color-neutral-text-strong;
		}

		&.-ds-neutralWeak {
			color: $color-neutral-text-weak;
		}

		&.-ds-ellipsis {
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}
	}

	&__titleWrapper {
		align-items: center;
		column-gap: $space-2;
		display: flex;
		justify-content: space-between;
	}

	&__actions {
		margin-left: auto;
	}
}
</style>

<script setup lang="ts">
import DsButton, { BUTTON_VARIANTS } from '../../Buttons/Button';
import Divider, { DIVIDER_PROMINENCES, DIVIDER_SIZES } from '../../Divider';
import IconButton, { ICON_BUTTON_SIZES } from '../../Buttons/IconButton';
import Chip from '../../Chip';
import Icon, { ICON_COLORS, ICON_SIZES, ICONS, IconItem } from '../../Icons/Icon';
import {
	DRAWER_HEADER_BACKGROUND_COLORS,
	DRAWER_HEADER_TITLE_COLORS,
	DrawerHeaderBackgroundColor,
	DrawerHeaderTitleColor,
} from './DrawerHeader.consts';
import { useLegacyI18n } from '../../../composables/useLegacyI18n';

const {
	eyebrowText = null,
	isInteractiveEyebrow = false,
	eyebrowEllipsis = false,
	isEyebrowTextUppercase = true,
	title = null,
	titleEllipsis = false,
	isTitleTextUppercase = false,
	titleColor = DRAWER_HEADER_TITLE_COLORS.NEUTRAL_STRONG,
	leftIcon = null,
	chipLabel = null,
	isClosable = true,
	hasDivider = false,
	isSecondLevel = false,
	hasBackButton = false,
	backgroundColor = DRAWER_HEADER_BACKGROUND_COLORS.NONE,
} = defineProps<{
	eyebrowText?: string | null;
	isInteractiveEyebrow?: boolean;
	eyebrowEllipsis?: boolean;
	isEyebrowTextUppercase?: boolean;
	title?: string | null;
	titleEllipsis?: boolean;
	isTitleTextUppercase?: boolean;
	titleColor?: DrawerHeaderTitleColor;
	leftIcon?: IconItem | null;
	chipLabel?: string | null;
	isClosable?: boolean;
	hasDivider?: boolean;
	isSecondLevel?: boolean;
	hasBackButton?: boolean;
	backgroundColor?: DrawerHeaderBackgroundColor;
}>();

defineSlots<{
	titleTrailing?: () => any;
	actions?: () => any;
	supporting?: () => any;
}>();

defineEmits<{
	backClicked: [];
	close: [];
	eyebrowClicked: [];
}>();

const { t } = useLegacyI18n();
</script>
