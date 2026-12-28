import { PropType } from 'vue';
import { RemovedProp } from '../../../utils/type.utils';
import { IconColor, IconItem } from '../../Icons/Icon';
import { TextGroupMainTextColor, TextGroupSize, TextGroupState } from '../../TextGroup';
import { RichListItemBackgroundColor, RichListItemBorderColor, RichListItemElevation, RichListItemLayout, RichListItemSize, RichListItemState, RichListItemVariant } from '../RichListItem';

declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    variant: {
        type: PropType<RichListItemVariant>;
        default: "default";
        validator(variant: RichListItemVariant): boolean;
    };
    state: {
        type: PropType<RichListItemState>;
        default: "default";
        validator(state: RichListItemState): boolean;
    };
    layout: {
        type: PropType<RichListItemLayout>;
        default: "horizontal";
        validator(layout: RichListItemLayout): boolean;
    };
    size: {
        type: PropType<RichListItemSize>;
        default: "medium";
        validator(size: RichListItemSize): boolean;
    };
    isInteractive: {
        type: BooleanConstructor;
        default: boolean;
    };
    isDimmed: {
        type: BooleanConstructor;
        default: boolean;
    };
    isDraggable: {
        type: BooleanConstructor;
        default: boolean;
    };
    icon: {
        type: PropType<IconItem>;
        default: null;
        validator(icon: unknown): boolean;
    };
    iconColor: {
        type: PropType<IconColor>;
        default: null;
        validator(iconColor: IconColor): boolean;
    };
    iconColorHex: {
        type: StringConstructor;
        default: null;
    };
    borderColor: {
        type: PropType<RichListItemBorderColor>;
        default: null;
        validator(borderColor: RichListItemBorderColor): boolean;
    };
    borderColorHex: {
        type: StringConstructor;
        default: null;
    };
    text: {
        type: StringConstructor;
        default: null;
    };
    textEllipsis: {
        type: BooleanConstructor;
        default: boolean;
    };
    eyebrow: {
        type: StringConstructor;
        default: null;
    };
    eyebrowEllipsis: {
        type: BooleanConstructor;
        default: boolean;
    };
    isEyebrowUppercase: {
        type: BooleanConstructor;
        default: boolean;
    };
    supportingText: {
        type: StringConstructor;
        default: null;
    };
    supportingTextEllipsis: {
        type: BooleanConstructor;
        default: boolean;
    };
    isSupportingTextTooltipEnabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    backgroundColor: {
        type: PropType<RichListItemBackgroundColor>;
        default: "neutral";
        validator(backgroundColor: RichListItemBackgroundColor): boolean;
    };
    elevation: {
        type: PropType<RichListItemElevation>;
        default: null;
        validator(evolution: RichListItemElevation): boolean;
    };
    hasDraggableHandler: {
        type: BooleanConstructor;
        default: boolean;
    };
    hasActionsSlotDivider: {
        type: BooleanConstructor;
        default: boolean;
    };
    isSelectable: {
        type: BooleanConstructor;
        default: boolean;
    };
    isSelected: {
        type: BooleanConstructor;
        default: boolean;
    };
    isTextGroupSelected: {
        type: BooleanConstructor;
        default: boolean;
    };
    type: {
        type: PropType<RemovedProp<"renamed to variant">>;
        default: undefined;
    };
}>, {}, {
    hovered: boolean;
    RICH_LIST_ITEM_SIZE: Readonly<{
        readonly SMALL: "small";
        readonly MEDIUM: "medium";
    }>;
    RICH_LIST_ITEM_STATE: Readonly<{
        readonly DEFAULT: "default";
        readonly LOADING: "loading";
        readonly DRAG: "drag";
    }>;
}, {
    textGroupSize(): TextGroupSize;
    textGroupState(): TextGroupState;
    textGroupMainTextColor(): TextGroupMainTextColor;
}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    'update:is-selected': (value: boolean) => true;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    variant: {
        type: PropType<RichListItemVariant>;
        default: "default";
        validator(variant: RichListItemVariant): boolean;
    };
    state: {
        type: PropType<RichListItemState>;
        default: "default";
        validator(state: RichListItemState): boolean;
    };
    layout: {
        type: PropType<RichListItemLayout>;
        default: "horizontal";
        validator(layout: RichListItemLayout): boolean;
    };
    size: {
        type: PropType<RichListItemSize>;
        default: "medium";
        validator(size: RichListItemSize): boolean;
    };
    isInteractive: {
        type: BooleanConstructor;
        default: boolean;
    };
    isDimmed: {
        type: BooleanConstructor;
        default: boolean;
    };
    isDraggable: {
        type: BooleanConstructor;
        default: boolean;
    };
    icon: {
        type: PropType<IconItem>;
        default: null;
        validator(icon: unknown): boolean;
    };
    iconColor: {
        type: PropType<IconColor>;
        default: null;
        validator(iconColor: IconColor): boolean;
    };
    iconColorHex: {
        type: StringConstructor;
        default: null;
    };
    borderColor: {
        type: PropType<RichListItemBorderColor>;
        default: null;
        validator(borderColor: RichListItemBorderColor): boolean;
    };
    borderColorHex: {
        type: StringConstructor;
        default: null;
    };
    text: {
        type: StringConstructor;
        default: null;
    };
    textEllipsis: {
        type: BooleanConstructor;
        default: boolean;
    };
    eyebrow: {
        type: StringConstructor;
        default: null;
    };
    eyebrowEllipsis: {
        type: BooleanConstructor;
        default: boolean;
    };
    isEyebrowUppercase: {
        type: BooleanConstructor;
        default: boolean;
    };
    supportingText: {
        type: StringConstructor;
        default: null;
    };
    supportingTextEllipsis: {
        type: BooleanConstructor;
        default: boolean;
    };
    isSupportingTextTooltipEnabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    backgroundColor: {
        type: PropType<RichListItemBackgroundColor>;
        default: "neutral";
        validator(backgroundColor: RichListItemBackgroundColor): boolean;
    };
    elevation: {
        type: PropType<RichListItemElevation>;
        default: null;
        validator(evolution: RichListItemElevation): boolean;
    };
    hasDraggableHandler: {
        type: BooleanConstructor;
        default: boolean;
    };
    hasActionsSlotDivider: {
        type: BooleanConstructor;
        default: boolean;
    };
    isSelectable: {
        type: BooleanConstructor;
        default: boolean;
    };
    isSelected: {
        type: BooleanConstructor;
        default: boolean;
    };
    isTextGroupSelected: {
        type: BooleanConstructor;
        default: boolean;
    };
    type: {
        type: PropType<RemovedProp<"renamed to variant">>;
        default: undefined;
    };
}>> & Readonly<{
    "onUpdate:is-selected"?: ((value: boolean) => any) | undefined;
}>, {
    icon: any;
    size: RichListItemSize;
    type: RemovedProp<"renamed to variant">;
    text: string;
    elevation: "small";
    backgroundColor: RichListItemBackgroundColor;
    variant: RichListItemVariant;
    state: RichListItemState;
    iconColor: string;
    supportingText: string;
    supportingTextEllipsis: boolean;
    isInteractive: boolean;
    isSupportingTextTooltipEnabled: boolean;
    layout: RichListItemLayout;
    eyebrowEllipsis: boolean;
    textEllipsis: boolean;
    borderColor: RichListItemBorderColor;
    eyebrow: string;
    isSelected: boolean;
    isDimmed: boolean;
    isDraggable: boolean;
    iconColorHex: string;
    borderColorHex: string;
    hasDraggableHandler: boolean;
    hasActionsSlotDivider: boolean;
    isSelectable: boolean;
    isEyebrowUppercase: boolean;
    isTextGroupSelected: boolean;
}, {}, {
    DsTextGroup: {
        new (...args: any[]): import('vue').CreateComponentPublicInstanceWithMixins<Readonly<import('vue').ExtractPropTypes<{
            size: {
                type: PropType<TextGroupSize>;
            };
            align: {
                type: PropType<import('../../TextGroup').TextGroupAlign>;
            };
            mainTextColor: {
                type: PropType<TextGroupMainTextColor>;
            };
            prominence: {
                type: PropType<import('../../TextGroup').TextGroupProminence>;
            };
            eyebrowText: {
                type: PropType<string | null>;
            };
            eyebrowTextEllipsis: {
                type: PropType<boolean>;
            };
            isEyebrowTextUppercase: {
                type: PropType<boolean>;
            };
            hasEyebrowMask: {
                type: PropType<boolean>;
            };
            mainText: {
                type: PropType<string | null>;
            };
            mainTextEllipsis: {
                type: PropType<boolean>;
            };
            supportingText: {
                type: PropType<string | null>;
            };
            supportingTextEllipsis: {
                type: PropType<boolean>;
            };
            isInteractive: {
                type: PropType<boolean>;
            };
            skeletonLoadingSize: {
                type: PropType<string>;
            };
            state: {
                type: PropType<TextGroupState>;
            };
            isSupportingTextTooltipEnabled: {
                type: PropType<boolean>;
            };
            isSupportingTextTooltipEnabledOnMobile: {
                type: PropType<boolean>;
            };
            isSupportingTextTooltipAutoFilledWithContent: {
                type: PropType<boolean>;
            };
            supportingTextTooltipContent: {
                type: PropType<string>;
            };
        }>> & Readonly<{}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, import('vue').PublicProps, {}, true, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {}, any, import('vue').ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<import('vue').ExtractPropTypes<{
            size: {
                type: PropType<TextGroupSize>;
            };
            align: {
                type: PropType<import('../../TextGroup').TextGroupAlign>;
            };
            mainTextColor: {
                type: PropType<TextGroupMainTextColor>;
            };
            prominence: {
                type: PropType<import('../../TextGroup').TextGroupProminence>;
            };
            eyebrowText: {
                type: PropType<string | null>;
            };
            eyebrowTextEllipsis: {
                type: PropType<boolean>;
            };
            isEyebrowTextUppercase: {
                type: PropType<boolean>;
            };
            hasEyebrowMask: {
                type: PropType<boolean>;
            };
            mainText: {
                type: PropType<string | null>;
            };
            mainTextEllipsis: {
                type: PropType<boolean>;
            };
            supportingText: {
                type: PropType<string | null>;
            };
            supportingTextEllipsis: {
                type: PropType<boolean>;
            };
            isInteractive: {
                type: PropType<boolean>;
            };
            skeletonLoadingSize: {
                type: PropType<string>;
            };
            state: {
                type: PropType<TextGroupState>;
            };
            isSupportingTextTooltipEnabled: {
                type: PropType<boolean>;
            };
            isSupportingTextTooltipEnabledOnMobile: {
                type: PropType<boolean>;
            };
            isSupportingTextTooltipAutoFilledWithContent: {
                type: PropType<boolean>;
            };
            supportingTextTooltipContent: {
                type: PropType<string>;
            };
        }>> & Readonly<{}>, {}, {}, {}, {}, {}>;
        __isFragment?: never;
        __isTeleport?: never;
        __isSuspense?: never;
    } & import('vue').ComponentOptionsBase<Readonly<import('vue').ExtractPropTypes<{
        size: {
            type: PropType<TextGroupSize>;
        };
        align: {
            type: PropType<import('../../TextGroup').TextGroupAlign>;
        };
        mainTextColor: {
            type: PropType<TextGroupMainTextColor>;
        };
        prominence: {
            type: PropType<import('../../TextGroup').TextGroupProminence>;
        };
        eyebrowText: {
            type: PropType<string | null>;
        };
        eyebrowTextEllipsis: {
            type: PropType<boolean>;
        };
        isEyebrowTextUppercase: {
            type: PropType<boolean>;
        };
        hasEyebrowMask: {
            type: PropType<boolean>;
        };
        mainText: {
            type: PropType<string | null>;
        };
        mainTextEllipsis: {
            type: PropType<boolean>;
        };
        supportingText: {
            type: PropType<string | null>;
        };
        supportingTextEllipsis: {
            type: PropType<boolean>;
        };
        isInteractive: {
            type: PropType<boolean>;
        };
        skeletonLoadingSize: {
            type: PropType<string>;
        };
        state: {
            type: PropType<TextGroupState>;
        };
        isSupportingTextTooltipEnabled: {
            type: PropType<boolean>;
        };
        isSupportingTextTooltipEnabledOnMobile: {
            type: PropType<boolean>;
        };
        isSupportingTextTooltipAutoFilledWithContent: {
            type: PropType<boolean>;
        };
        supportingTextTooltipContent: {
            type: PropType<string>;
        };
    }>> & Readonly<{}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, {}, {}, string, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, import('vue').ComponentProvideOptions> & import('vue').VNodeProps & import('vue').AllowedComponentProps & import('vue').ComponentCustomProps & (new () => {
        $slots: {
            mainText?(_: {}): any;
        };
    });
    RichListItem: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
        variant: {
            type: PropType<RichListItemVariant>;
            default: "default";
            validator(variant: RichListItemVariant): boolean;
        };
        layout: {
            type: PropType<RichListItemLayout>;
            default: "horizontal";
            validator(layout: RichListItemLayout): boolean;
        };
        state: {
            type: PropType<RichListItemState>;
            default: "default";
            validator(state: RichListItemState): boolean;
        };
        size: {
            type: PropType<RichListItemSize>;
            default: "medium";
            validator(size: RichListItemSize): boolean;
        };
        isInteractive: {
            type: BooleanConstructor;
            default: boolean;
        };
        isDimmed: {
            type: BooleanConstructor;
            default: boolean;
        };
        isDraggable: {
            type: BooleanConstructor;
            default: boolean;
        };
        icon: {
            type: PropType<IconItem>;
            default: null;
            validator(icon: unknown): boolean;
        };
        iconColor: {
            type: PropType<IconColor>;
            default: null;
            validator(iconColor: IconColor): boolean;
        };
        iconColorHex: {
            type: StringConstructor;
            default: null;
        };
        borderColor: {
            type: PropType<RichListItemBorderColor>;
            default: null;
            validator(borderColor: RichListItemBorderColor): boolean;
        };
        borderColorHex: {
            type: StringConstructor;
            default: null;
        };
        draggableIconClassName: {
            type: StringConstructor;
            default: null;
        };
        backgroundColor: {
            type: PropType<RichListItemBackgroundColor>;
            default: "neutral";
            validator(backgroundColor: RichListItemBackgroundColor): boolean;
        };
        elevation: {
            type: PropType<RichListItemElevation>;
            default: null;
            validator(elevation: RichListItemElevation): boolean;
        };
        hasDraggableHandler: {
            type: BooleanConstructor;
            default: boolean;
        };
        hasActionsSlotDivider: {
            type: BooleanConstructor;
            default: boolean;
        };
        isSelectable: {
            type: BooleanConstructor;
            default: boolean;
        };
        isSelected: {
            type: BooleanConstructor;
            default: boolean;
        };
        type: {
            type: PropType<RemovedProp<"renamed to variant">>;
            default: undefined;
        };
    }>, {
        ICONS: {
            readonly ANSWERS: VueConstructor<Vue>;
            readonly CHANGE: VueConstructor<Vue>;
            readonly COMMENT_LOCK: VueConstructor<Vue>;
            readonly COMMENTS_CHECK: VueConstructor<Vue>;
            readonly HEAD_WITH_QUESTION_MARK: VueConstructor<Vue>;
            readonly HIDE_ANSWERS: VueConstructor<Vue>;
            readonly ONLINE_PAYMENT: VueConstructor<Vue>;
            readonly RIBBON: VueConstructor<Vue>;
            readonly SIDEBAR_FLIP_SOLID: VueConstructor<Vue>;
            readonly SLIDERS_SEARCH: VueConstructor<Vue>;
            readonly CLOUD_DISCONNECTED: VueConstructor<Vue>;
            readonly BALLOT_CHECK_TIME: VueConstructor<Vue>;
            readonly RECTANGLES_VERTICAL: VueConstructor<Vue>;
            readonly FA_ADDRESS_CARD: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ANGLE_DOWN: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ANGLE_LEFT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ANGLE_RIGHT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ANGLE_UP: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROW_DOWN_BIG_SMALL: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROW_DOWN_LEFT_AND_ARROW_UP_RIGHT_TO_CENTER: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROW_DOWN_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROW_DOWN_TO_LINE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROW_LEFT_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROW_LEFT_TO_DOTTED_LINE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROW_POINTER: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROW_RIGHT_FROM_BRACKET: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROW_RIGHT_FROM_DOTTED_LINE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROW_RIGHT_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROW_RIGHT_TO_DOTTED_LINE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROW_ROTATE_LEFT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROW_ROTATE_RIGHT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROW_UP_BIG_SMALL: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROW_UP_RIGHT_AND_ARROW_DOWN_LEFT_FROM_CENTER: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROW_UP_RIGHT_FROM_SQUARE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROW_UP_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROWS_LEFT_RIGHT_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROW_LEFT_ARROW_RIGHT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROWS_FROM_DOTTED_LINE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROWS_MAXIMIZE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROWS_ROTATE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ARROWS_TO_DOTTED_LINE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ATOM_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BADGE_PERCENT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BAN: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BARS: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BELL_SLASH_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BELL_ON_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BELL_SLASH: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BELL: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BOLT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BOOK_BLANK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BOOK_COPY: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BOOK_OPEN_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BOOK_SKULL_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BOOK_MEDICAL_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BOOK_SPARKLES_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BOOK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BOOKMARK_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BOOKS: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BOX_ARCHIVE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BOX: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BULLSEYE_ARROW: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BULLSEYE_POINTER: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_BRAIN: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CALCULATOR_SIMPLE_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CALENDAR_CHECK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CALENDAR_CIRCLE_EXCLAMATION: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CALENDAR_CLOCK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CALENDAR_DAY: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CALENDAR_DAYS: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CALENDAR_RANGE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CALENDAR_XMARK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CALENDAR: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CAMERA_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CARDS_BLANK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CARET_SQUARE_RIGHT_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CART_SHOPPING: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CHART_COLUMN: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CHART_LINE_UP: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CHECK_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CHECK_TO_SLOT_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CHECK_TO_SLOT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CHEVRON_DOWN: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CHEVRON_LEFT_LIGHT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CHEVRON_LEFT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CHEVRON_RIGHT_LIGHT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CHEVRON_RIGHT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CHEVRON_UP: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CIRCLE_ARROW_LEFT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CIRCLE_ARROW_RIGHT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CIRCLE_CHECK_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CIRCLE_CHECK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CIRCLE_ELLIPSIS: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CIRCLE_EXCLAMATION: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CIRCLE_INFO: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CIRCLE_NOTCH: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CIRCLE_PLAY_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CIRCLE_QUESTION: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CIRCLE_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CIRCLE_XMARK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CIRCLE_XMARK_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CIRCLE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CLIPBOARD_LIST: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CLIPBOARD_MEDICAL: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CLOCK_ROTATE_LEFT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CLOCK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CODE_SIMPLE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CODE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_COMMENT_DOTS: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_COMMENT_PLUS: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_COMMENT_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_COMMENT_SLASH: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_COMMENT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_COMMENTS_QUESTION_CHECK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_COMMENTS_QUESTION: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_COMMENTS_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_COMMENTS: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_COMPASS_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_COMPRESS: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_COPY: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_CREDIT_CARD: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_DNA_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_DOT_CIRCLE_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_DOT_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_EARTH_AMERICAS: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ELLIPSIS_VERTICAL: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ELLIPSIS: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ENVELOPE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_EXCLAMATION_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_EYE_SLASH: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_EYE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FACE_FROWN: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FACE_GRIMACE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FACE_MEH: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FACE_SMILE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FACEBOOK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FACEBOOK_SQUARE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FILE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FILE_ARROW_DOWN: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FILE_EXPORT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FILE_CHECK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FILE_INVOICE_DOLLAR: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FILE_LINES_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FILE_LINES: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FILE_MAGNIFYING_GLASS: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FILE_PEN_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FILM: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FILTER: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FLAG_CHECKERED_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FLAG: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FLASK_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FLOPPY_DISK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FOLDER_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_FORWARD: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_GAUGE_HIGH: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_GEAR_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_GEAR: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_GEARS_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_GEM: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_GIFT_CARD: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_GIFT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_GLOBE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_GRADUATION_CAP: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_GRID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_HAND_POINT_LEFT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_HAND_POINT_RIGHT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_HAND_SPOCK_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_HANDS_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_HASHTAG: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_HEAD_SIDE_BRAIN: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_HEART_PULSE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_HEART_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_HOURGLASS_END: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_HOURGLASS_START: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_HOURGLASS: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_HOUSE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_IMAGE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_IMAGE_CIRCLE_XMARK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_IMAGE_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_IMAGES_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_IMAGES: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_INBOX_IN: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_INFO_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_INSTAGRAM: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_KEY: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_KEYBOARD: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_LIGHTBULB_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_LIGHTBULB: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_LINK_SLASH: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_LINK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_LIST_CHECK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_LIST_OL: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_LIST: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_LOCATION_DOT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_LOCK_KEYHOLE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_MAP: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_MARKER: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_MAGNIFYING_GLASS: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_MEDAL: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_MEMO_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_MEMO: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_MEMO_CIRCLE_INFO_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_MEMO_CIRCLE_INFO: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_MESSAGE_QUESTION_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_MESSAGE_QUESTION: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_MESSAGE_XMARK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_MESSAGE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_MESSAGES: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_MINUS: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_MOBILE_ROTATE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_MONEY_BILL1: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_MOON_STAR: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_MUSIC: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_NOTES: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_PAPER_PLANE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_PAPERCLIP: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_PARTY_HORN: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_PASTE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_PEN_CIRCLE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_PEN_FIELD: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_PEN_LINE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_PEN_TO_SQUARE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_PENCIL: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_PHONE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_PLAY: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_PLUS: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_PRESENTATION_SCREEN: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_PRINT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_PUZZLE_PIECE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_QUESTION: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_RECTANGLE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_RECTANGLE_CODE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_RECTANGLE_HISTORY: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_RECTANGLE_LIST: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_REPLY: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_ROTATE_LEFT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SHARE_NODES: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SHARE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SHIELD_HALVED: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SIDEBAR_FLIP: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SIGNAL: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SIGN_POST: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SITEMAP_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SITEMAP: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SLIDERS: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SPELL_CHECK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SQUARE_CARET_RIGHT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SQUARE_CHECK_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SQUARE_CHECK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SQUARE_LIST_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SQUARE_LIST: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SQUARE_MINUS: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SQUARE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SQUARE_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_STAR_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_STAR: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SUN_BRIGHT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_STETHOSCOPE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_STOPWATCH: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_STOPWATCH_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_TAG: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_TAGS: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_TEXT_SLASH: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_TEXT: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_THUMBS_DOWN_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_THUMBS_DOWN: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_THUMBS_UP_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_THUMBS_UP: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_THUMBTACK_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_THUMBTACK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_TIKTOK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_TRASH_CAN: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_TREE_PALM: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_TRIANGLE_EXCLAMATION_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_TRIANGLE_EXCLAMATION: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_TROPHY_STAR: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_UNLOCK_KEYHOLE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_UPLOAD: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_USER_DOCTOR_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_USER_GEAR: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_USER: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_USERS_SLASH: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_VIDEO_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_VOLUME_HIGH_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SPARKLES: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_SPARKLES_SOLID: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_WAND_MAGIC_SPARKLES: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_WINDOW_MAXIMIZE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_XMARK: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FA_YOUTUBE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FAD_SPINNER_THIRD: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FAD_SQUARE_MINUS: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FAD_SQUARE: import('@fortawesome/fontawesome-common-types').IconDefinition;
            readonly FAD_SQUARE_CHECK: import('@fortawesome/fontawesome-common-types').IconDefinition;
        };
        ICON_SIZES: {
            XXX_SMALL: string;
            XX_SMALL: string;
            X_SMALL: string;
            SMALL: string;
            MEDIUM: string;
            LARGE: string;
            X_LARGE: string;
            XX_LARGE: string;
        };
        RICH_LIST_ITEM_VARIANTS: {
            readonly DEFAULT: "default";
            readonly FLAT: "flat";
        };
        RICH_LIST_ITEM_STATE: {
            readonly DEFAULT: "default";
            readonly LOADING: "loading";
            readonly DRAG: "drag";
        };
        RICH_LIST_ITEM_SIZE: {
            readonly SMALL: "small";
            readonly MEDIUM: "medium";
        };
        CHECKBOX_ELEVATIONS: {
            readonly NONE: "none";
            readonly X_SMALL: "x-small";
        };
    }, {}, {
        classList(): any;
        isHorizontal(): boolean;
        isVertical(): boolean;
        iconColorClass(): string | undefined;
        iconColorStyle(): {
            color: any;
        } | undefined;
        borderColorClass(): string | undefined;
        borderColorStyle(): {
            backgroundColor: any;
        } | undefined;
        hasMedia(): boolean;
        isDragging(): any;
    }, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
        'icon-click': () => true;
        click: (event: Event) => true;
        'update:is-selected': (isSelected: boolean) => true;
    }, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
        variant: {
            type: PropType<RichListItemVariant>;
            default: "default";
            validator(variant: RichListItemVariant): boolean;
        };
        layout: {
            type: PropType<RichListItemLayout>;
            default: "horizontal";
            validator(layout: RichListItemLayout): boolean;
        };
        state: {
            type: PropType<RichListItemState>;
            default: "default";
            validator(state: RichListItemState): boolean;
        };
        size: {
            type: PropType<RichListItemSize>;
            default: "medium";
            validator(size: RichListItemSize): boolean;
        };
        isInteractive: {
            type: BooleanConstructor;
            default: boolean;
        };
        isDimmed: {
            type: BooleanConstructor;
            default: boolean;
        };
        isDraggable: {
            type: BooleanConstructor;
            default: boolean;
        };
        icon: {
            type: PropType<IconItem>;
            default: null;
            validator(icon: unknown): boolean;
        };
        iconColor: {
            type: PropType<IconColor>;
            default: null;
            validator(iconColor: IconColor): boolean;
        };
        iconColorHex: {
            type: StringConstructor;
            default: null;
        };
        borderColor: {
            type: PropType<RichListItemBorderColor>;
            default: null;
            validator(borderColor: RichListItemBorderColor): boolean;
        };
        borderColorHex: {
            type: StringConstructor;
            default: null;
        };
        draggableIconClassName: {
            type: StringConstructor;
            default: null;
        };
        backgroundColor: {
            type: PropType<RichListItemBackgroundColor>;
            default: "neutral";
            validator(backgroundColor: RichListItemBackgroundColor): boolean;
        };
        elevation: {
            type: PropType<RichListItemElevation>;
            default: null;
            validator(elevation: RichListItemElevation): boolean;
        };
        hasDraggableHandler: {
            type: BooleanConstructor;
            default: boolean;
        };
        hasActionsSlotDivider: {
            type: BooleanConstructor;
            default: boolean;
        };
        isSelectable: {
            type: BooleanConstructor;
            default: boolean;
        };
        isSelected: {
            type: BooleanConstructor;
            default: boolean;
        };
        type: {
            type: PropType<RemovedProp<"renamed to variant">>;
            default: undefined;
        };
    }>> & Readonly<{
        onClick?: ((event: Event) => any) | undefined;
        "onUpdate:is-selected"?: ((isSelected: boolean) => any) | undefined;
        "onIcon-click"?: (() => any) | undefined;
    }>, {
        icon: any;
        size: RichListItemSize;
        type: RemovedProp<"renamed to variant">;
        elevation: "small";
        backgroundColor: RichListItemBackgroundColor;
        variant: RichListItemVariant;
        state: RichListItemState;
        iconColor: string;
        isInteractive: boolean;
        layout: RichListItemLayout;
        borderColor: RichListItemBorderColor;
        isSelected: boolean;
        isDimmed: boolean;
        isDraggable: boolean;
        iconColorHex: string;
        borderColorHex: string;
        draggableIconClassName: string;
        hasDraggableHandler: boolean;
        hasActionsSlotDivider: boolean;
        isSelectable: boolean;
    }, {}, {
        DsCheckbox: {
            new (...args: any[]): import('vue').CreateComponentPublicInstanceWithMixins<Readonly<import('vue').ExtractPropTypes<{
                modelValue: import('vue').PropType<import('../../..').CheckboxValue>;
                size: {
                    type: PropType<import('../../..').CheckboxSize>;
                };
                state: {
                    type: PropType<import('../../..').CheckboxState>;
                };
                elevation: {
                    type: PropType<import('../../..').CheckboxElevation>;
                };
                value: {
                    type: PropType<string>;
                };
            }>> & Readonly<{}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, import('vue').PublicProps, {}, true, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {}, any, import('vue').ComponentProvideOptions, {
                P: {};
                B: {};
                D: {};
                C: {};
                M: {};
                Defaults: {};
            }, Readonly<import('vue').ExtractPropTypes<{
                modelValue: import('vue').PropType<import('../../..').CheckboxValue>;
                size: {
                    type: PropType<import('../../..').CheckboxSize>;
                };
                state: {
                    type: PropType<import('../../..').CheckboxState>;
                };
                elevation: {
                    type: PropType<import('../../..').CheckboxElevation>;
                };
                value: {
                    type: PropType<string>;
                };
            }>> & Readonly<{}>, {}, {}, {}, {}, {}>;
            __isFragment?: never;
            __isTeleport?: never;
            __isSuspense?: never;
        } & import('vue').ComponentOptionsBase<Readonly<import('vue').ExtractPropTypes<{
            modelValue: import('vue').PropType<import('../../..').CheckboxValue>;
            size: {
                type: PropType<import('../../..').CheckboxSize>;
            };
            state: {
                type: PropType<import('../../..').CheckboxState>;
            };
            elevation: {
                type: PropType<import('../../..').CheckboxElevation>;
            };
            value: {
                type: PropType<string>;
            };
        }>> & Readonly<{}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, {}, {}, string, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, import('vue').ComponentProvideOptions> & import('vue').VNodeProps & import('vue').AllowedComponentProps & import('vue').ComponentCustomProps & (new () => {
            $slots: Readonly<{
                default?(): any;
            }> & {
                default?(): any;
            };
        });
        DsDivider: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
            isVertical: {
                type: BooleanConstructor;
                default: boolean;
            };
            prominence: {
                type: StringConstructor;
                default: string;
                validator: (value: string) => boolean;
            };
            size: {
                type: StringConstructor;
                default: string;
                validator: (value: string) => boolean;
            };
        }>, {}, {
            DIVIDER_PROMINENCES: Readonly<{
                DEFAULT: string;
                STRONG: string;
                WEAK: string;
            }>;
        }, {
            sizeClass(): string;
        }, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
            isVertical: {
                type: BooleanConstructor;
                default: boolean;
            };
            prominence: {
                type: StringConstructor;
                default: string;
                validator: (value: string) => boolean;
            };
            size: {
                type: StringConstructor;
                default: string;
                validator: (value: string) => boolean;
            };
        }>> & Readonly<{}>, {
            size: string;
            isVertical: boolean;
            prominence: string;
        }, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
        DsIcon: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
            icon: {
                type: ObjectConstructor;
                required: true;
                validator(icon: unknown): boolean;
            };
            size: {
                type: StringConstructor;
                default: string;
                validator: (value: string) => boolean;
            };
            rotation: {
                type: (NumberConstructor | null)[];
                default: null;
            };
            flippedVertical: {
                type: BooleanConstructor;
                default: boolean;
            };
            flippedHorizontal: {
                type: BooleanConstructor;
                default: boolean;
            };
            touchableDeprecated: {
                type: BooleanConstructor;
                default: boolean;
            };
            spinning: {
                type: BooleanConstructor;
                default: boolean;
            };
        }>, {}, {}, {
            sizeClassName(): string;
            isFontawesomeIcon(): boolean;
        }, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
            icon: {
                type: ObjectConstructor;
                required: true;
                validator(icon: unknown): boolean;
            };
            size: {
                type: StringConstructor;
                default: string;
                validator: (value: string) => boolean;
            };
            rotation: {
                type: (NumberConstructor | null)[];
                default: null;
            };
            flippedVertical: {
                type: BooleanConstructor;
                default: boolean;
            };
            flippedHorizontal: {
                type: BooleanConstructor;
                default: boolean;
            };
            touchableDeprecated: {
                type: BooleanConstructor;
                default: boolean;
            };
            spinning: {
                type: BooleanConstructor;
                default: boolean;
            };
        }>> & Readonly<{}>, {
            rotation: number | null;
            size: string;
            flippedVertical: boolean;
            flippedHorizontal: boolean;
            touchableDeprecated: boolean;
            spinning: boolean;
        }, {}, {
            FontAwesomeIcon: import('vue').DefineComponent<import('@fortawesome/vue-fontawesome').FontAwesomeIconProps>;
        }, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
    }, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export default _default;
