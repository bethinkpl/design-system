<template>
	<dialog-root :open="true" @update:open="onOpenChange">
		<!--
			Not DialogPortal: it renders a tick late, and the `teleport: true` stub in consumers' tests
			replaces Reka's own Teleport component with an empty element.
		-->
		<teleport to="body">
			<dialog-overlay class="ds-modal -ds-reka" v-bind="$attrs">
				<dialog-content
					class="ds-modal__wrapper"
					:aria-describedby="undefined"
					:class="{
						'-ds-small': size === MODAL_SIZES.SMALL,
						'-ds-isFullHeight': isFullHeight,
					}"
					@open-auto-focus="onOpenAutoFocus"
					@pointer-down-outside="onPointerDownOutside"
					@escape-key-down="onEscapeKeyDown"
				>
					<div class="ds-modal__rightActions">
						<slot name="rightActions" />
						<wnl-icon-button
							touchable-deprecated
							:icon="ICONS.FA_XMARK"
							:size="ICON_SIZES.SMALL"
							:elevation="BUTTON_ELEVATIONS.X_SMALL"
							:color="ICON_BUTTON_COLORS.NEUTRAL_WEAK"
							data-test-selector="ds-modal__closeButton"
							@click.stop="$emit('close-modal')"
						/>
					</div>
					<div class="ds-modal__scrollableWrapper">
						<img v-if="headerImage" class="ds-modal__image" :src="headerImage" alt="" />
						<div class="ds-modal__content" :class="{ '-ds-centered': contentCentered }">
							<div v-if="headerTitle" class="ds-modal__header">
								<feature-icon
									v-if="headerFeatureIcon"
									class="ds-modal__headerFeatureIcon"
									:color="calcHeaderFeatureIconColor"
									:icon="headerFeatureIcon"
									:size="FEATURE_ICON_SIZES.X_LARGE"
									double-background
								/>
								<dialog-title
									as="h4"
									class="ds-modal__headerTitle"
									:class="{
										'-ds-small':
											headerTitleSize === MODAL_HEADER_TITLE_SIZES.SMALL,
									}"
									>{{ headerTitle }}</dialog-title
								>
								<h5 v-if="headerSubtitle" class="ds-modal__headerSubtitle">{{
									headerSubtitle
								}}</h5>
							</div>
							<div v-if="$slots.default" class="ds-modal__slotContent">
								<slot />
							</div>
							<div
								class="ds-modal__footerWrapper"
								:class="{ '-ds-stickyFooter': isFooterSticky }"
							>
								<div
									v-if="displayFooter"
									class="ds-modal__footer"
									:class="{
										'-ds-singleColumn': calcSingleColumn,
										'-ds-horizontal':
											footerLayout === MODAL_FOOTER_LAYOUTS.HORIZONTAL,
									}"
								>
									<div
										v-if="footerTertiaryButtonText || footerCheckboxText"
										class="ds-modal__footerCtaSecondary"
									>
										<div v-if="footerCheckboxText" class="ds-modal__checkbox">
											<input
												id="ds-modal__checkboxInput"
												type="checkbox"
												:checked="false"
												@change="
													$emit(
														'checkbox-change',
														($event.target as HTMLInputElement).checked,
													)
												"
											/>
											<label
												for="ds-modal__checkboxInput"
												class="ds-modal__checkboxLabel"
											>
												{{ footerCheckboxText }}
											</label>
										</div>
										<wnl-button
											v-if="footerTertiaryButtonText"
											:type="BUTTON_TYPES.TEXT"
											:color="BUTTON_COLORS.NEUTRAL"
											:radius="BUTTON_RADIUSES.ROUNDED"
											:icon-left="footerTertiaryButtonIcon"
											:state="footerTertiaryButtonState"
											class="ds-modal__tertiaryButton"
											@click="$emit('tertiary-button-click')"
										>
											{{ footerTertiaryButtonText }}
										</wnl-button>
									</div>
									<div
										v-if="footerSecondaryButtonText || footerPrimaryButtonText"
										class="ds-modal__footerCtaPrimary"
									>
										<wnl-button
											v-if="footerSecondaryButtonText"
											:type="BUTTON_TYPES.OUTLINED"
											:color="calcFooterSecondaryButtonColor"
											:radius="BUTTON_RADIUSES.ROUNDED"
											:icon-right="footerSecondaryButtonIcon"
											:state="footerSecondaryButtonState"
											@click="$emit('secondary-button-click')"
										>
											{{ footerSecondaryButtonText }}
										</wnl-button>
										<wnl-button
											v-if="footerPrimaryButtonText"
											:color="calcFooterPrimaryButtonColor"
											:radius="BUTTON_RADIUSES.ROUNDED"
											:icon-right="footerPrimaryButtonIcon"
											:state="footerPrimaryButtonState"
											@click="$emit('primary-button-click')"
										>
											{{ footerPrimaryButtonText }}
										</wnl-button>
									</div>
								</div>
							</div>
						</div>
					</div>
				</dialog-content>
			</dialog-overlay>
		</teleport>
	</dialog-root>
</template>

<!--
	POC. Unscoped for the same reason as Popover.vue: Reka renders the panel through Presence's slot,
	so a scoped rule would not match. Everything is nested under `-ds-reka` so it doesn't leak to DsModal.
-->
<style lang="scss">
@import '../../../../styles/settings/spacings';
@import '../../../../styles/settings/radiuses';
@import '../../../../styles/settings/shadows';
@import '../../../../styles/settings/colors/tokens';
@import '../../../../styles/settings/typography/tokens';
@import '../../../../styles/settings/icons';
@import '../../../../styles/settings/media-queries';
@import '../../../../styles/settings/z-indexes';

// Keep in sync with FOREIGN_LAYERS_SELECTOR in useForeignLayers.ts
$modal-foreign-layers: '[data-ds-modal-foreign-layer], .ck-body-wrapper, .ds-popOverLegacy';

$modal-medium-width: 800px;
$modal-small-width: 460px;
$image-height: 200px;
$image-height-small: 140px;

.ds-modal.-ds-reka {
	$self: '.ds-modal';
	$in-horizontal-footer: '.ds-modal.-ds-reka #{$self}__footer.-ds-horizontal #{$self}';

	align-items: center;
	background: $color-default-overlay;
	display: flex;
	height: 100%;
	justify-content: center;
	left: 0;
	padding: $space-16 $space-8;
	position: fixed;
	top: 0;
	width: 100%;
	z-index: $z-index-top-layer;

	@media #{breakpoint-s()} {
		padding: $space-16;
	}

	.ds-modal__wrapper {
		background: $color-default-background;
		border-radius: $radius-m;
		box-shadow: $shadow-xl;
		display: flex;
		margin: 0 auto;
		max-height: 100%;
		max-width: $modal-medium-width;
		overflow: hidden;
		padding-top: $space-20;
		position: relative;
		width: 100%;

		@media #{breakpoint-s()} {
			max-height: 84vh;
		}

		&.-ds-isFullHeight {
			height: 100%;

			#{$self}__content {
				height: 100%;
			}
			#{$self}__slotContent {
				flex-grow: 1;
			}
		}

		&.-ds-small {
			max-width: $modal-small-width;

			@media #{breakpoint-s()} {
				#{$self}__content {
					padding-left: $space-12;
					padding-right: $space-12;
				}
			}

			#{$self}__headerTitle {
				@include heading-xl-default-bold;
			}
		}
	}

	.ds-modal__scrollableWrapper {
		flex: 1;
		overflow-y: auto;
	}

	.ds-modal__content {
		display: flex;
		flex-direction: column;
		padding: 0 $space-8 0;

		@media #{breakpoint-s()} {
			padding: 0 $space-20 0;
		}
		&.-ds-centered {
			#{$self}__header,
			#{$self}__slotContent {
				text-align: center;
			}
		}
	}

	.ds-modal__header {
		display: flex;
		flex-direction: column;
		margin-bottom: $space-8;
		row-gap: $space-6;
	}

	.ds-modal__headerFeatureIcon {
		align-self: center;
		margin-bottom: $space-6;
	}

	.ds-modal__headerTitle {
		@include heading-xl-default-bold;

		margin-bottom: 0;
		margin-top: 0;

		@media #{breakpoint-s()} {
			@include displayHeading-xs-default-bold;
		}

		&.-ds-small {
			@include heading-xl-default-bold;
		}
	}

	.ds-modal__headerSubtitle {
		@include heading-m-default-regular;

		margin-bottom: 0;
		margin-top: 0;
	}

	.ds-modal__slotContent {
		@include text-m-default-regular;
	}

	.ds-modal__checkbox {
		align-items: flex-start;
		cursor: pointer;
		display: flex;
		flex-flow: row;
	}

	.ds-modal__checkboxLabel {
		@include formLabel-s-default-regular;

		color: $color-neutral-text-heavy;
		cursor: pointer;
		margin-left: $space-4;
	}

	.ds-modal__rightActions {
		position: absolute;
		right: $space-2;
		top: $space-2;
		// z-index needs to be higher than 0 to cover the content elements with `position: relative`
		z-index: 1;
	}

	.ds-modal__image {
		display: block;
		width: 100%;
	}

	.ds-modal__footerWrapper {
		padding-bottom: $space-16;

		&.-ds-stickyFooter {
			background: $color-default-background;
			bottom: 0;
			position: sticky;
		}
	}

	.ds-modal__footer {
		column-gap: $space-8;
		display: flex;
		flex-direction: column-reverse;
		justify-content: space-between;
		padding-top: $space-12;

		@media #{breakpoint-s()} {
			&.-ds-horizontal {
				align-items: center;
				flex-direction: row;
			}
		}

		&.-ds-singleColumn {
			#{$self}__footerCtaPrimary {
				justify-content: center;
				width: 100%;
			}
		}
	}

	.ds-modal__tertiaryButton {
		flex-shrink: 0;

		&:only-child {
			margin: 0 auto;
		}
	}

	.ds-modal__footerCtaPrimary {
		display: flex;
		flex-direction: column-reverse;
		flex-shrink: 0;
		gap: $space-8 0;

		@media #{breakpoint-s()} {
			@at-root #{$in-horizontal-footer}__footerCtaPrimary {
				flex-direction: row;
				gap: 0 $space-8;
			}
		}

		&:not(:first-child) {
			// first-child because of reverse order in flex-direction
			margin-bottom: $space-6;

			@media #{breakpoint-s()} {
				@at-root #{$in-horizontal-footer}__footerCtaPrimary:not(:first-child) {
					margin-bottom: 0;
				}
			}
		}
	}

	.ds-modal__footerCtaSecondary {
		align-items: center;
		display: flex;
		gap: 0 $space-12;
		justify-content: space-between;

		@media #{breakpoint-s()} {
			@at-root #{$in-horizontal-footer}__footerCtaSecondary {
				justify-content: left;
			}
		}
	}
}

// Reka sets `pointer-events: none` on <body> for as long as a modal is open.
#{$modal-foreign-layers} {
	pointer-events: auto;
}

// CKEditor creates its wrapper with the first editor on the page, usually before the modal, so with
// an equal z-index its balloons would paint behind the modal.
/* stylelint-disable-next-line selector-class-pattern -- CKEditor's own classes */
body:has(> .ds-modal.-ds-reka) > .ck-body-wrapper .ck.ck-balloon-panel {
	z-index: $z-index-top-layer + 1;
}
</style>

<script lang="ts">
import FeatureIcon from '../../Icons/FeatureIcon/FeatureIcon.vue';
import {
	MODAL_FOOTER_LAYOUTS,
	MODAL_HEADER_TITLE_SIZES,
	MODAL_SIZES,
	ModalFooterLayout,
	ModalHeaderTitleSize,
	ModalSize,
} from '../Modal/Modal.consts';
import { ICON_SIZES, ICONS } from '../../Icons/Icon';
import { FEATURE_ICON_COLOR, FEATURE_ICON_SIZES, FeatureIconColor } from '../../Icons/FeatureIcon';
import WnlButton, {
	BUTTON_COLORS,
	BUTTON_ELEVATIONS,
	BUTTON_RADIUSES,
	BUTTON_STATES,
	BUTTON_TYPES,
	ButtonState,
} from '../../Buttons/Button';
import WnlIconButton, { ICON_BUTTON_COLORS } from '../../Buttons/IconButton';
import { defineComponent, toRaw } from 'vue';
import { DialogContent, DialogOverlay, DialogRoot, DialogTitle } from 'reka-ui';
import type { PointerDownOutsideEvent } from 'reka-ui';
import { useForeignLayers } from './useForeignLayers';

export default defineComponent({
	name: 'ModalPoc',
	components: {
		FeatureIcon,
		WnlButton,
		WnlIconButton,
		DialogContent,
		DialogOverlay,
		DialogRoot,
		DialogTitle,
	},
	props: {
		size: {
			type: String,
			default: MODAL_SIZES.MEDIUM,
			validator: (value: ModalSize) => Object.values(MODAL_SIZES).includes(value),
		},
		danger: {
			type: Boolean,
			default: false,
		},
		headerTitleSize: {
			type: String,
			default: MODAL_HEADER_TITLE_SIZES.MEDIUM,
			validator: (value: ModalHeaderTitleSize) =>
				Object.values(MODAL_HEADER_TITLE_SIZES).includes(value),
		},
		headerTitle: {
			type: String,
			default: null,
		},
		headerSubtitle: {
			type: String,
			default: null,
		},
		headerFeatureIcon: {
			type: Object,
			default: null,
			validator(icon) {
				return Object.values(ICONS).includes(toRaw(icon));
			},
		},
		headerFeatureIconColor: {
			type: String,
			default: FEATURE_ICON_COLOR.NEUTRAL,
			validator(color: FeatureIconColor) {
				return Object.values(FEATURE_ICON_COLOR).includes(color);
			},
		},
		contentCentered: {
			type: Boolean,
			default: false,
		},
		headerImage: {
			type: String,
			default: null,
		},
		footerPrimaryButtonText: {
			type: String,
			default: null,
		},
		footerPrimaryButtonIcon: {
			type: Object,
			default: null,
			validator(icon) {
				return Object.values(ICONS).includes(toRaw(icon));
			},
		},
		footerPrimaryButtonState: {
			type: String,
			default: BUTTON_STATES.DEFAULT,
			validator(state: ButtonState) {
				return Object.values(BUTTON_STATES).includes(state);
			},
		},
		footerSecondaryButtonText: {
			type: String,
			default: null,
		},
		footerSecondaryButtonIcon: {
			type: Object,
			default: null,
			validator(icon) {
				return Object.values(ICONS).includes(toRaw(icon));
			},
		},
		footerSecondaryButtonState: {
			type: String,
			default: BUTTON_STATES.DEFAULT,
			validator(state: ButtonState) {
				return Object.values(BUTTON_STATES).includes(state);
			},
		},
		footerTertiaryButtonText: {
			type: String,
			default: null,
		},
		footerTertiaryButtonIcon: {
			type: Object,
			default: null,
			validator(icon) {
				return Object.values(ICONS).includes(toRaw(icon));
			},
		},
		footerTertiaryButtonState: {
			type: String,
			default: BUTTON_STATES.DEFAULT,
			validator(state: ButtonState) {
				return Object.values(BUTTON_STATES).includes(state);
			},
		},
		footerCheckboxText: {
			type: String,
			default: null,
		},
		isFooterSticky: {
			type: Boolean,
			default: false,
		},
		footerLayout: {
			type: String,
			default: MODAL_FOOTER_LAYOUTS.HORIZONTAL,
			validator: (value: ModalFooterLayout) =>
				Object.values(MODAL_FOOTER_LAYOUTS).includes(value),
		},
		isFullHeight: {
			type: Boolean,
			default: false,
		},
	},
	emits: {
		'tertiary-button-click': () => true,
		'checkbox-change': (checked: boolean) => true,
		'close-modal': () => true,
		'secondary-button-click': () => true,
		'primary-button-click': () => true,
	},
	setup(_, { emit }) {
		const { isInForeignLayer, hadForeignLayerOnKeydown } = useForeignLayers();

		// The parent owns visibility (`v-if`), so the dialog is always open and only asks to be closed.
		const onOpenChange = (isOpen: boolean) => {
			if (!isOpen) {
				emit('close-modal');
			}
		};

		// Focus the panel instead of the first field: Reka's default would select the field's text
		// and open the on-screen keyboard on mobile.
		const onOpenAutoFocus = (event: Event) => {
			event.preventDefault();
			(event.target as HTMLElement).focus({ preventScroll: true });
		};

		const onPointerDownOutside = (event: PointerDownOutsideEvent) => {
			if (isInForeignLayer(event.detail.originalEvent.target)) {
				event.preventDefault();
			}
		};

		const onEscapeKeyDown = (event: KeyboardEvent) => {
			if (hadForeignLayerOnKeydown()) {
				event.preventDefault();
			}
		};

		return {
			onOpenChange,
			onOpenAutoFocus,
			onPointerDownOutside,
			onEscapeKeyDown,
			BUTTON_COLORS,
			BUTTON_ELEVATIONS,
			BUTTON_RADIUSES,
			BUTTON_TYPES,
			ICONS,
			ICON_BUTTON_COLORS,
			ICON_SIZES,
			MODAL_SIZES,
			MODAL_HEADER_TITLE_SIZES,
			MODAL_FOOTER_LAYOUTS,
			FEATURE_ICON_SIZES,
		};
	},
	computed: {
		calcHeaderFeatureIconColor() {
			if (this.danger) {
				return FEATURE_ICON_COLOR.DANGER;
			}

			return this.headerFeatureIconColor;
		},
		calcFooterPrimaryButtonColor() {
			if (this.danger) {
				return BUTTON_COLORS.NEUTRAL;
			}

			return BUTTON_COLORS.PRIMARY;
		},
		calcFooterSecondaryButtonColor() {
			if (this.danger) {
				return BUTTON_COLORS.DANGER;
			}

			return BUTTON_COLORS.NEUTRAL;
		},
		calcSingleColumn() {
			return !(
				(this.footerTertiaryButtonText || this.footerCheckboxText) &&
				(this.footerSecondaryButtonText || this.footerPrimaryButtonText)
			);
		},
		displayFooter() {
			return (
				this.footerTertiaryButtonText ||
				this.footerCheckboxText ||
				this.footerSecondaryButtonText ||
				this.footerPrimaryButtonText
			);
		},
	},
});
</script>
