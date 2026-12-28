<template>
	<div class="ds-banner">
		<div
			class="ds-banner__inner"
			:class="[
				colorClass,
				sizeClass,
				{
					'-ds-iconHiddenOnMobile': isIconHiddenOnMobile,
				},
			]"
		>
			<div class="ds-banner__content">
				<div class="ds-banner__header">
					<div v-if="icon && size === BANNER_SIZES.MEDIUM" class="ds-banner__iconWrapper">
						<feature-icon
							:icon="icon"
							:color="featureIconColor"
							:size="FEATURE_ICON_SIZES.SMALL"
						/>
					</div>

					<div class="ds-banner__textWrapper">
						<div class="ds-banner__titleWrapper">
							<div class="ds-banner__title" :class="{ '-ds-titleWeak': isTitleWeak }">
								<div
									v-if="icon && size === BANNER_SIZES.SMALL"
									class="ds-banner__iconWrapperSmall"
								>
									<feature-icon
										:icon="icon"
										:color="featureIconColor"
										:size="FEATURE_ICON_SIZES.X_SMALL"
									/>
								</div>
								{{ title }}
							</div>
							<div v-if="$slots.defaultText" class="ds-banner__defaultText">
								<slot name="defaultText" />
							</div>
						</div>
						<div v-if="buttonText || $slots.rightSlot" class="ds-banner__rightWrapper">
							<div v-if="buttonText" class="ds-banner__buttonWrapper">
								<ds-button
									class="ds-banner__ctaButton"
									:color="BUTTON_COLORS.NEUTRAL"
									:variant="BUTTON_VARIANTS.OUTLINED"
									:size="BUTTON_SIZES.SMALL"
									@click="$emit('button-clicked')"
									>{{ buttonText }}
								</ds-button>
							</div>
							<div v-if="$slots.rightSlot" class="ds-banner__rightSlot">
								<slot name="rightSlot" />
							</div>
						</div>
					</div>
				</div>
				<div v-if="$slots.expandedText" class="ds-banner__expander">
					<ds-icon-button
						:size="ICON_BUTTON_SIZES.SMALL"
						:icon="isExpanded ? ICONS.FA_CHEVRON_UP : ICONS.FA_CHEVRON_DOWN"
						:color="ICON_BUTTON_COLORS.NEUTRAL"
						:radius="BUTTON_RADIUSES.CAPSULE"
						@click="isExpanded = !isExpanded"
					/>
				</div>
				<div v-if="!$slots.expandedText && closable" class="ds-banner__close">
					<ds-icon-button
						:size="ICON_BUTTON_SIZES.SMALL"
						:icon="ICONS.FA_XMARK"
						:color="ICON_BUTTON_COLORS.NEUTRAL"
						:radius="BUTTON_RADIUSES.CAPSULE"
						@click="$emit('close')"
					/>
				</div>
			</div>
			<div v-if="$slots.expandedText && isExpanded" class="ds-banner__expandedContainer">
				<ds-divider :prominence="DIVIDER_PROMINENCES.STRONG" />
				<div class="ds-banner__expandedText">
					<slot name="expandedText" />
				</div>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
@import '../../../styles/settings/colors/tokens';
@import '../../../styles/settings/typography/tokens';
@import '../../../styles/settings/spacings';
@import '../../../styles/settings/radiuses';
@import '../../../styles/settings/media-queries';

.ds-banner {
	$self: &;

	container-type: inline-size;
	// We need to manually set width when using inline-size inside flex containers, otherwise it'll collapse to 0px width:
	// https://stackoverflow.com/a/73980194
	width: 100%;

	&__inner {
		border-radius: $radius-m;
		border-style: solid;
		border-width: 1px;
		display: flex;
		flex-direction: column;
		gap: $space-6;
		padding: $space-6;

		@container (width > 500px) {
			#{$self}__header {
				padding: 0 $space-4 0 $space-2;
			}

			#{$self}__textWrapper {
				flex-direction: row;
				gap: $space-8;
			}

			#{$self}__rightSlot,
			#{$self}__buttonWrapper {
				padding: $space-6 0;
			}

			&.-ds-medium {
				#{$self}__expander {
					padding: $space-6 0 $space-6 $space-4;
				}
			}

			// double class name selector to override -ds-small styles without container query, which are defined below
			&.-ds-small.-ds-small {
				#{$self}__textWrapper {
					gap: $space-4;
				}

				#{$self}__rightSlot,
				#{$self}__buttonWrapper {
					padding: 0;
				}
			}
		}

		&.-ds-warning {
			--ds-banner-title-color: #{$color-warning-text-strong};

			background-color: $color-warning-background;
			border-color: $color-warning-border-weak;
		}

		&.-ds-success {
			--ds-banner-title-color: #{$color-success-text-strong};

			background-color: $color-success-background;
			border-color: $color-success-border-weak;
		}

		&.-ds-info {
			--ds-banner-title-color: #{$color-info-text-strong};

			background-color: $color-info-background;
			border-color: $color-info-border-weak;
		}

		&.-ds-fail {
			--ds-banner-title-color: #{$color-fail-text-strong};

			background-color: $color-fail-background;
			border-color: $color-fail-border-weak;
		}

		&.-ds-neutral {
			--ds-banner-title-color: #{$color-neutral-text-strong};

			background-color: $color-neutral-background;
			border-color: $color-neutral-border-weak;
		}

		&.-ds-default {
			--ds-banner-title-color: #{$color-neutral-text-strong};

			background-color: $color-elevated-background;
			border-color: $color-neutral-border-weak;
		}

		&.-ds-danger {
			--ds-banner-title-color: #{$color-danger-text-strong};

			background-color: $color-danger-background;
			border-color: $color-danger-border-weak;
		}

		&.-ds-accent {
			--ds-banner-title-color: #{$color-accent-text-strong};

			background-color: $color-accent-background;
			border-color: $color-accent-border-weak;
		}

		&.-ds-primary {
			--ds-banner-title-color: #{$color-primary-text-strong};

			background-color: $color-primary-background;
			border-color: $color-primary-border-weak;
		}

		&.-ds-small {
			#{$self}__header {
				padding: 0;
			}

			#{$self}__titleWrapper {
				padding: 0;
			}

			#{$self}__rightSlot,
			#{$self}__buttonWrapper {
				padding: $space-6 0 $space-1;
			}

			#{$self}__expandedContainer {
				padding: 0;
			}
		}

		&.-ds-iconHiddenOnMobile {
			#{$self}__iconWrapper,
			#{$self}__iconWrapperSmall {
				display: none;

				@media #{breakpoint-s()} {
					display: initial;
				}
			}
		}
	}

	&__content {
		display: flex;
	}

	&__header {
		align-items: flex-start;
		display: flex;
		flex: 1;
		padding: 0 $space-2;
	}

	&__title {
		@include heading-s-default-bold;

		align-items: center;
		color: var(--ds-banner-title-color);
		display: flex;
		gap: $space-3;

		&.-ds-titleWeak {
			@include heading-s-default-regular;
		}
	}

	&__iconWrapperSmall {
		align-self: stretch;
	}

	&__defaultText {
		@include text-m-default-regular;
	}

	&__textWrapper {
		align-self: stretch;
		display: flex;
		flex: 1;
		flex-direction: column;
		justify-content: space-between;
	}

	&__titleWrapper {
		display: flex;
		flex-direction: column;
		flex-grow: 1;
		gap: $space-1;
		justify-content: center;
		padding: $space-2 0;
	}

	&__rightWrapper {
		display: flex;
		flex-shrink: 0;
		flex-wrap: nowrap;
		gap: $space-3;
		padding: 0;
	}

	&__rightSlot,
	&__buttonWrapper {
		padding: $space-6 0 $space-3 0;
	}

	&__iconWrapper {
		padding: $space-4 $space-6 $space-4 0;
	}

	&__close {
		padding-left: $space-4;
	}

	&__expander {
		padding: 0 0 0 $space-4;
	}

	&__expandedContainer {
		@include text-m-default-regular;

		padding: 0 $space-2 $space-2;
	}

	&__expandedText {
		margin-top: $space-6;
	}
}
</style>

<script lang="ts" setup>
import DsButton, {
	BUTTON_COLORS,
	BUTTON_RADIUSES,
	BUTTON_SIZES,
	BUTTON_VARIANTS,
} from '../Buttons/Button';
import DsDivider, { DIVIDER_PROMINENCES } from '../Divider';
import { IconItem, ICONS } from '../Icons/Icon';
import DsIconButton, { ICON_BUTTON_COLORS, ICON_BUTTON_SIZES } from '../Buttons/IconButton';
import { BANNER_COLORS, BANNER_SIZES, BannerColor, BannerSize } from './Banner.consts';
import { computed } from 'vue';
import FeatureIcon, {
	FEATURE_ICON_COLOR,
	FEATURE_ICON_SIZES,
	FeatureIconColor,
} from '../Icons/FeatureIcon';

export interface BannerBaseProps {
	icon?: IconItem | null;
	buttonText?: string;
	closable?: boolean;
	title: string;
	isIconHiddenOnMobile?: boolean;
	size?: BannerSize;
	isTitleWeak?: boolean;
}

export type BannerColorProps =
	| {
			color?: typeof BANNER_COLORS.DEFAULT;
			iconColor?: FeatureIconColor | null;
	  }
	| {
			color?: Exclude<BannerColor, typeof BANNER_COLORS.DEFAULT>;
			iconColor?: null;
	  };

export type BannerProps = BannerBaseProps & BannerColorProps;

const {
	icon = null,
	closable = false,
	color = BANNER_COLORS.DEFAULT,
	isIconHiddenOnMobile = false,
	size = BANNER_SIZES.MEDIUM,
	isTitleWeak = false,
	iconColor = null,
} = defineProps<BannerProps>();

defineEmits<{
	'button-clicked': [];
	close: [];
}>();

const isExpanded = defineModel<boolean>('isExpanded', { default: false });

const { sizeClass, colorClass } = useBannerClasses();
const featureIconColor = computed(() => {
	if (color === BANNER_COLORS.DEFAULT && iconColor) {
		return iconColor;
	}

	const colorMap: Record<BannerColor, FeatureIconColor> = {
		[BANNER_COLORS.DEFAULT]: FEATURE_ICON_COLOR.NEUTRAL,
		[BANNER_COLORS.NEUTRAL]: FEATURE_ICON_COLOR.NEUTRAL,
		[BANNER_COLORS.PRIMARY]: FEATURE_ICON_COLOR.PRIMARY,
		[BANNER_COLORS.INFO]: FEATURE_ICON_COLOR.INFO,
		[BANNER_COLORS.SUCCESS]: FEATURE_ICON_COLOR.SUCCESS,
		[BANNER_COLORS.WARNING]: FEATURE_ICON_COLOR.WARNING,
		[BANNER_COLORS.FAIL]: FEATURE_ICON_COLOR.FAIL,
		[BANNER_COLORS.DANGER]: FEATURE_ICON_COLOR.DANGER,
		[BANNER_COLORS.ACCENT]: FEATURE_ICON_COLOR.ACCENT,
	};

	return colorMap[color];
});

function useBannerClasses() {
	const colorClass = computed(() => {
		const colorMap: Record<BannerColor, string> = {
			[BANNER_COLORS.NEUTRAL]: '-ds-neutral',
			[BANNER_COLORS.DEFAULT]: '-ds-default',
			[BANNER_COLORS.PRIMARY]: '-ds-primary',
			[BANNER_COLORS.FAIL]: '-ds-fail',
			[BANNER_COLORS.INFO]: '-ds-info',
			[BANNER_COLORS.SUCCESS]: '-ds-success',
			[BANNER_COLORS.WARNING]: '-ds-warning',
			[BANNER_COLORS.DANGER]: '-ds-danger',
			[BANNER_COLORS.ACCENT]: '-ds-accent',
		};

		return colorMap[color];
	});

	const sizeClass = computed(() => {
		const sizeMap: Record<BannerSize, string> = {
			[BANNER_SIZES.SMALL]: '-ds-small',
			[BANNER_SIZES.MEDIUM]: '-ds-medium',
		};

		return sizeMap[size];
	});

	return {
		colorClass,
		sizeClass,
	};
}
</script>
