import { IconItem } from '../Icons/Icon';
import { BANNER_COLORS, BannerColor, BannerSize } from './Banner.consts';
import { FeatureIconColor } from '../Icons/FeatureIcon';

export interface BannerBaseProps {
    icon?: IconItem | null;
    buttonText?: string;
    closable?: boolean;
    title: string;
    isIconHiddenOnMobile?: boolean;
    size?: BannerSize;
    isTitleWeak?: boolean;
}
export type BannerColorProps = {
    color?: typeof BANNER_COLORS.DEFAULT;
    iconColor?: FeatureIconColor | null;
} | {
    color?: Exclude<BannerColor, typeof BANNER_COLORS.DEFAULT>;
    iconColor?: null;
};
export type BannerProps = BannerBaseProps & BannerColorProps;
declare function __VLS_template(): {
    defaultText?(_: {}): any;
    rightSlot?(_: {}): any;
    expandedText?(_: {}): any;
};
declare const __VLS_component: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    isExpanded: import('vue').PropType<boolean>;
    icon: IconItem | null;
    buttonText: {
        type: import('vue').PropType<string>;
    };
    closable: {
        type: import('vue').PropType<boolean>;
    };
    title: {
        type: import('vue').PropType<string>;
        required: true;
    };
    isIconHiddenOnMobile: {
        type: import('vue').PropType<boolean>;
    };
    size: {
        type: import('vue').PropType<string>;
    };
    isTitleWeak: {
        type: import('vue').PropType<boolean>;
    };
    color: {
        type: import('vue').PropType<"default">;
    };
    iconColor: {
        type: import('vue').PropType<FeatureIconColor | null>;
    };
} | {
    isExpanded: import('vue').PropType<boolean>;
    icon: IconItem | null;
    buttonText: {
        type: import('vue').PropType<string>;
    };
    closable: {
        type: import('vue').PropType<boolean>;
    };
    title: {
        type: import('vue').PropType<string>;
        required: true;
    };
    isIconHiddenOnMobile: {
        type: import('vue').PropType<boolean>;
    };
    size: {
        type: import('vue').PropType<string>;
    };
    isTitleWeak: {
        type: import('vue').PropType<boolean>;
    };
    color: {
        type: import('vue').PropType<"primary" | "success" | "danger" | "fail" | "neutral" | "accent" | "info" | "warning">;
    };
    iconColor: {
        type: import('vue').PropType<null>;
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    close: () => void;
    "button-clicked": () => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    isExpanded: import('vue').PropType<boolean>;
    icon: IconItem | null;
    buttonText: {
        type: import('vue').PropType<string>;
    };
    closable: {
        type: import('vue').PropType<boolean>;
    };
    title: {
        type: import('vue').PropType<string>;
        required: true;
    };
    isIconHiddenOnMobile: {
        type: import('vue').PropType<boolean>;
    };
    size: {
        type: import('vue').PropType<string>;
    };
    isTitleWeak: {
        type: import('vue').PropType<boolean>;
    };
    color: {
        type: import('vue').PropType<"default">;
    };
    iconColor: {
        type: import('vue').PropType<FeatureIconColor | null>;
    };
} | {
    isExpanded: import('vue').PropType<boolean>;
    icon: IconItem | null;
    buttonText: {
        type: import('vue').PropType<string>;
    };
    closable: {
        type: import('vue').PropType<boolean>;
    };
    title: {
        type: import('vue').PropType<string>;
        required: true;
    };
    isIconHiddenOnMobile: {
        type: import('vue').PropType<boolean>;
    };
    size: {
        type: import('vue').PropType<string>;
    };
    isTitleWeak: {
        type: import('vue').PropType<boolean>;
    };
    color: {
        type: import('vue').PropType<"primary" | "success" | "danger" | "fail" | "neutral" | "accent" | "info" | "warning">;
    };
    iconColor: {
        type: import('vue').PropType<null>;
    };
}>> & Readonly<{
    onClose?: (() => any) | undefined;
    "onButton-clicked"?: (() => any) | undefined;
}>, {} | {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, ReturnType<typeof __VLS_template>>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
