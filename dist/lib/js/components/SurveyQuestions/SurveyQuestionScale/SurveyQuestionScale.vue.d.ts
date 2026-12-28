import { SurveyQuestionScaleContainer, SurveyQuestionState } from '../SurveyQuestion.consts';
import { FormFieldState } from '../../Form/FormField';
import { SurveyQuestionScaleOption } from '../SurveyQuestion.domain';

declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    title: {
        type: StringConstructor;
        required: true;
    };
    state: {
        type: StringConstructor;
        default: "default";
        validator(state: SurveyQuestionState): boolean;
    };
    scaleOptions: {
        type: () => Array<SurveyQuestionScaleOption>;
        required: true;
        validator(scaleOptions: Array<SurveyQuestionScaleOption>): boolean;
    };
    elaborationLabel: {
        type: StringConstructor;
        default: null;
    };
    elaborationValue: {
        type: StringConstructor;
        required: true;
    };
    placeholder: {
        type: StringConstructor;
        default: null;
    };
    selectedValue: {
        type: StringConstructor;
        default: null;
    };
    containers: {
        type: StringConstructor;
        default: "two";
        validator(containers: SurveyQuestionScaleContainer): boolean;
    };
}>, {
    t: import('../../../i18n').TranslateFunction;
}, {
    showModal: boolean;
    inputId: string;
    ICONS: Readonly<{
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
    }>;
    ICON_SIZES: Readonly<{
        XXX_SMALL: string;
        XX_SMALL: string;
        X_SMALL: string;
        SMALL: string;
        MEDIUM: string;
        LARGE: string;
        X_LARGE: string;
        XX_LARGE: string;
    }>;
    ICON_BUTTON_COLORS: Readonly<{
        readonly PRIMARY: "primary";
        readonly NEUTRAL: "neutral";
        readonly NEUTRAL_WEAK: "neutral-weak";
        readonly FAIL: "fail";
        readonly DANGER: "danger";
        readonly SUCCESS: "success";
        readonly INVERTED: "inverted";
        readonly WARNING: "warning";
        readonly INFO: "info";
        readonly MAGIC: "magic";
        readonly ACCENT: "accent";
    }>;
    SURVEY_TOGGLE_COLORS: Readonly<{
        readonly PRIMARY: "primary";
        readonly NEUTRAL: "neutral";
    }>;
    SURVEY_TOGGLE_STATES: Readonly<{
        readonly DEFAULT: "default";
        readonly HOVERED: "hovered";
        readonly DISABLED: "disabled";
    }>;
    SURVEY_TOGGLE_STATUSES: Readonly<{
        readonly DEFAULT: "default";
        readonly SELECTED: "selected";
    }>;
    SURVEY_QUESTION_STATES: Readonly<{
        readonly DEFAULT: "default";
        readonly DISABLED: "disabled";
    }>;
    SURVEY_QUESTION_CONTAINERS: Readonly<{
        readonly ONE: "one";
        readonly TWO: "two";
    }>;
}, {
    textAreaFieldState(): FormFieldState;
    resolvedPlaceholder(): string;
    standaloneOptions(): any;
}, {
    onToggleClick(value: string): void;
}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, ("elaboration-change" | "select-change")[], "elaboration-change" | "select-change", import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    title: {
        type: StringConstructor;
        required: true;
    };
    state: {
        type: StringConstructor;
        default: "default";
        validator(state: SurveyQuestionState): boolean;
    };
    scaleOptions: {
        type: () => Array<SurveyQuestionScaleOption>;
        required: true;
        validator(scaleOptions: Array<SurveyQuestionScaleOption>): boolean;
    };
    elaborationLabel: {
        type: StringConstructor;
        default: null;
    };
    elaborationValue: {
        type: StringConstructor;
        required: true;
    };
    placeholder: {
        type: StringConstructor;
        default: null;
    };
    selectedValue: {
        type: StringConstructor;
        default: null;
    };
    containers: {
        type: StringConstructor;
        default: "two";
        validator(containers: SurveyQuestionScaleContainer): boolean;
    };
}>> & Readonly<{
    "onElaboration-change"?: ((...args: any[]) => any) | undefined;
    "onSelect-change"?: ((...args: any[]) => any) | undefined;
}>, {
    state: string;
    placeholder: string;
    elaborationLabel: string;
    selectedValue: string;
    containers: string;
}, {}, {
    DsTextAreaField: {
        new (...args: any[]): import('vue').CreateComponentPublicInstanceWithMixins<Readonly<import('vue').ExtractPropTypes<{
            modelValue: import('vue').PropType<string>;
            inputProps: {
                type: import('vue').PropType<import('vue').TextareaHTMLAttributes>;
            };
            isAutoresizing: {
                type: import('vue').PropType<boolean>;
            };
            name: {
                type: import('vue').PropType<string>;
            };
            label: {
                type: import('vue').PropType<string>;
            };
            state: {
                type: import('vue').PropType<"success" | "default" | "error" | "disabled">;
            };
            hasRequiredIndicator: {
                type: import('vue').PropType<boolean>;
            };
            labelInfo: {
                type: import('vue').PropType<string>;
            };
            subLabel: {
                type: import('vue').PropType<string>;
            };
            fieldId: {
                type: import('vue').PropType<string>;
            };
            messageText: {
                type: import('vue').PropType<string>;
            };
        }>> & Readonly<{}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, import('vue').PublicProps, {}, true, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {}, any, import('vue').ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<import('vue').ExtractPropTypes<{
            modelValue: import('vue').PropType<string>;
            inputProps: {
                type: import('vue').PropType<import('vue').TextareaHTMLAttributes>;
            };
            isAutoresizing: {
                type: import('vue').PropType<boolean>;
            };
            name: {
                type: import('vue').PropType<string>;
            };
            label: {
                type: import('vue').PropType<string>;
            };
            state: {
                type: import('vue').PropType<"success" | "default" | "error" | "disabled">;
            };
            hasRequiredIndicator: {
                type: import('vue').PropType<boolean>;
            };
            labelInfo: {
                type: import('vue').PropType<string>;
            };
            subLabel: {
                type: import('vue').PropType<string>;
            };
            fieldId: {
                type: import('vue').PropType<string>;
            };
            messageText: {
                type: import('vue').PropType<string>;
            };
        }>> & Readonly<{}>, {}, {}, {}, {}, {}>;
        __isFragment?: never;
        __isTeleport?: never;
        __isSuspense?: never;
    } & import('vue').ComponentOptionsBase<Readonly<import('vue').ExtractPropTypes<{
        modelValue: import('vue').PropType<string>;
        inputProps: {
            type: import('vue').PropType<import('vue').TextareaHTMLAttributes>;
        };
        isAutoresizing: {
            type: import('vue').PropType<boolean>;
        };
        name: {
            type: import('vue').PropType<string>;
        };
        label: {
            type: import('vue').PropType<string>;
        };
        state: {
            type: import('vue').PropType<"success" | "default" | "error" | "disabled">;
        };
        hasRequiredIndicator: {
            type: import('vue').PropType<boolean>;
        };
        labelInfo: {
            type: import('vue').PropType<string>;
        };
        subLabel: {
            type: import('vue').PropType<string>;
        };
        fieldId: {
            type: import('vue').PropType<string>;
        };
        messageText: {
            type: import('vue').PropType<string>;
        };
    }>> & Readonly<{}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, {}, {}, string, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, import('vue').ComponentProvideOptions> & import('vue').VNodeProps & import('vue').AllowedComponentProps & import('vue').ComponentCustomProps & (new () => {
        $slots: Readonly<import('../../Form/TextAreaField').TextAreaFieldSlots> & import('../../Form/TextAreaField').TextAreaFieldSlots;
    });
    DsCard: {
        new (...args: any[]): import('vue').CreateComponentPublicInstanceWithMixins<Readonly<import('vue').ExtractPropTypes<{
            contentHasPadding: {
                type: import('vue').PropType<boolean>;
            };
            headerHasPadding: {
                type: import('vue').PropType<boolean>;
            };
            footerHasPadding: {
                type: import('vue').PropType<boolean>;
            };
            paddingSize: {
                type: import('vue').PropType<import('../../Cards/Card').CardPaddingSize>;
            };
            dividerUnderHeader: {
                type: import('vue').PropType<boolean>;
            };
            hasRibbon: {
                type: import('vue').PropType<boolean>;
            };
            elevation: {
                type: import('vue').PropType<import('../../Cards/Card').CardElevation>;
            };
            radius: {
                type: import('vue').PropType<import('../../Cards/Card').CardRadius>;
            };
            backgroundColor: {
                type: import('vue').PropType<import('../../Cards/Card').CardBackgroundColor>;
            };
            isFlat: {
                type: import('vue').PropType<boolean>;
            };
            ribbonPosition: {
                type: import('vue').PropType<import('../../Cards/Card').CardRibbonPositions>;
            };
            ribbonSize: {
                type: import('vue').PropType<import('../../Cards/Card').CardRibbonSizes>;
            };
            ribbonColor: {
                type: import('vue').PropType<import('../../Cards/Card').CardRibbonColors>;
            };
            hasRibbonRadius: {
                type: import('vue').PropType<boolean>;
            };
            hasLoadingBar: {
                type: import('vue').PropType<boolean>;
            };
            loadingBarColor: {
                type: import('vue').PropType<string>;
            };
            loadingBarTime: {
                type: import('vue').PropType<string>;
            };
            isContentScrollable: {
                type: import('vue').PropType<boolean>;
            };
            hasRadius: {
                type: import('vue').PropType<import('../../../utils/type.utils').RemovedProp<"renamed to radius">>;
            };
        }>> & Readonly<{}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, import('vue').PublicProps, {}, true, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {}, any, import('vue').ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<import('vue').ExtractPropTypes<{
            contentHasPadding: {
                type: import('vue').PropType<boolean>;
            };
            headerHasPadding: {
                type: import('vue').PropType<boolean>;
            };
            footerHasPadding: {
                type: import('vue').PropType<boolean>;
            };
            paddingSize: {
                type: import('vue').PropType<import('../../Cards/Card').CardPaddingSize>;
            };
            dividerUnderHeader: {
                type: import('vue').PropType<boolean>;
            };
            hasRibbon: {
                type: import('vue').PropType<boolean>;
            };
            elevation: {
                type: import('vue').PropType<import('../../Cards/Card').CardElevation>;
            };
            radius: {
                type: import('vue').PropType<import('../../Cards/Card').CardRadius>;
            };
            backgroundColor: {
                type: import('vue').PropType<import('../../Cards/Card').CardBackgroundColor>;
            };
            isFlat: {
                type: import('vue').PropType<boolean>;
            };
            ribbonPosition: {
                type: import('vue').PropType<import('../../Cards/Card').CardRibbonPositions>;
            };
            ribbonSize: {
                type: import('vue').PropType<import('../../Cards/Card').CardRibbonSizes>;
            };
            ribbonColor: {
                type: import('vue').PropType<import('../../Cards/Card').CardRibbonColors>;
            };
            hasRibbonRadius: {
                type: import('vue').PropType<boolean>;
            };
            hasLoadingBar: {
                type: import('vue').PropType<boolean>;
            };
            loadingBarColor: {
                type: import('vue').PropType<string>;
            };
            loadingBarTime: {
                type: import('vue').PropType<string>;
            };
            isContentScrollable: {
                type: import('vue').PropType<boolean>;
            };
            hasRadius: {
                type: import('vue').PropType<import('../../../utils/type.utils').RemovedProp<"renamed to radius">>;
            };
        }>> & Readonly<{}>, {}, {}, {}, {}, {}>;
        __isFragment?: never;
        __isTeleport?: never;
        __isSuspense?: never;
    } & import('vue').ComponentOptionsBase<Readonly<import('vue').ExtractPropTypes<{
        contentHasPadding: {
            type: import('vue').PropType<boolean>;
        };
        headerHasPadding: {
            type: import('vue').PropType<boolean>;
        };
        footerHasPadding: {
            type: import('vue').PropType<boolean>;
        };
        paddingSize: {
            type: import('vue').PropType<import('../../Cards/Card').CardPaddingSize>;
        };
        dividerUnderHeader: {
            type: import('vue').PropType<boolean>;
        };
        hasRibbon: {
            type: import('vue').PropType<boolean>;
        };
        elevation: {
            type: import('vue').PropType<import('../../Cards/Card').CardElevation>;
        };
        radius: {
            type: import('vue').PropType<import('../../Cards/Card').CardRadius>;
        };
        backgroundColor: {
            type: import('vue').PropType<import('../../Cards/Card').CardBackgroundColor>;
        };
        isFlat: {
            type: import('vue').PropType<boolean>;
        };
        ribbonPosition: {
            type: import('vue').PropType<import('../../Cards/Card').CardRibbonPositions>;
        };
        ribbonSize: {
            type: import('vue').PropType<import('../../Cards/Card').CardRibbonSizes>;
        };
        ribbonColor: {
            type: import('vue').PropType<import('../../Cards/Card').CardRibbonColors>;
        };
        hasRibbonRadius: {
            type: import('vue').PropType<boolean>;
        };
        hasLoadingBar: {
            type: import('vue').PropType<boolean>;
        };
        loadingBarColor: {
            type: import('vue').PropType<string>;
        };
        loadingBarTime: {
            type: import('vue').PropType<string>;
        };
        isContentScrollable: {
            type: import('vue').PropType<boolean>;
        };
        hasRadius: {
            type: import('vue').PropType<import('../../../utils/type.utils').RemovedProp<"renamed to radius">>;
        };
    }>> & Readonly<{}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, {}, {}, string, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, import('vue').ComponentProvideOptions> & import('vue').VNodeProps & import('vue').AllowedComponentProps & import('vue').ComponentCustomProps & (new () => {
        $slots: Readonly<{
            header?: () => any;
            content?: () => any;
            footer?: () => any;
            experimentalContent?: () => any;
        }> & {
            header?: () => any;
            content?: () => any;
            footer?: () => any;
            experimentalContent?: () => any;
        };
    });
    IconButton: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
        size: {
            type: StringConstructor;
            default: "large";
            validator(value: import('../../Buttons/IconButton').IconButtonSize): boolean;
        };
        radius: {
            type: StringConstructor;
            default: "capsule";
            validator(value: import('../../..').ButtonRadius): boolean;
        };
        variant: {
            type: import('vue').PropType<import('../../Buttons/IconButton').IconButtonVariant>;
            default: "icon-only";
            validator(value: import('../../Buttons/IconButton').IconButtonVariant): boolean;
        };
        icon: {
            type: ObjectConstructor;
            required: true;
            validator(icon: unknown): boolean;
        };
        color: {
            type: StringConstructor;
            default: "primary";
            validator(value: import('../../Buttons/IconButton').IconButtonColor): boolean;
        };
        colorScheme: {
            type: StringConstructor;
            default: "all-in-color";
            validator(value: import('../../Buttons/IconButton').IconButtonColorScheme): boolean;
        };
        elevation: {
            type: StringConstructor;
            default: "none";
            validator(value: import('../../..').ButtonElevation): boolean;
        };
        touchableDeprecated: {
            type: BooleanConstructor;
            default: boolean;
        };
        state: {
            type: StringConstructor;
            default: "default";
            validator(value: import('../../../utils/type.utils').Value<typeof import('../../Buttons/IconButton').ICON_BUTTON_STATES>): boolean;
        };
        type: {
            type: import('vue').PropType<import('../../../utils/type.utils').RemovedProp<"renamed to variant">>;
            default: undefined;
        };
    }>, {
        ICON_BUTTON_STATE_MAP: Record<import('../../Buttons/IconButton').IconButtonState, import('../../..').ButtonState>;
        isHovered: import('vue').Ref<boolean>;
        mouseOver: () => void;
        mouseLeave: () => void;
        touchStart: () => void;
        touchEnd: () => void;
    }, {
        ICONS: Readonly<{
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
        }>;
        ICON_SIZES: Readonly<{
            XXX_SMALL: string;
            XX_SMALL: string;
            X_SMALL: string;
            SMALL: string;
            MEDIUM: string;
            LARGE: string;
            X_LARGE: string;
            XX_LARGE: string;
        }>;
        ICON_BUTTON_SIZES: Readonly<{
            readonly XX_SMALL: "xx-small";
            readonly X_SMALL: "x-small";
            readonly SMALL: "small";
            readonly MEDIUM: "medium";
            readonly LARGE: "large";
        }>;
        ICON_BUTTON_COLOR_SCHEMES: Readonly<{
            readonly ALL_IN_COLOR: "all-in-color";
            readonly NEUTRAL_LABEL: "neutral-label";
        }>;
        ICON_BUTTON_VARIANTS: Readonly<{
            readonly ICON_ONLY: "icon-only";
            readonly OUTLINED: "outlined";
            readonly FILLED: "filled";
        }>;
        ICON_BUTTON_STATES: Readonly<{
            readonly DEFAULT: "default";
            readonly HOVERED: "hovered";
            readonly FOCUSED: "focused";
            readonly DISABLED: "disabled";
            readonly LOADING: "loading";
        }>;
        ICON_BUTTON_COLORS: Readonly<{
            readonly PRIMARY: "primary";
            readonly NEUTRAL: "neutral";
            readonly NEUTRAL_WEAK: "neutral-weak";
            readonly FAIL: "fail";
            readonly DANGER: "danger";
            readonly SUCCESS: "success";
            readonly INVERTED: "inverted";
            readonly WARNING: "warning";
            readonly INFO: "info";
            readonly MAGIC: "magic";
            readonly ACCENT: "accent";
        }>;
        BUTTON_COLORS: Readonly<{
            readonly PRIMARY: "primary";
            readonly NEUTRAL: "neutral";
            readonly DANGER: "danger";
            readonly SUCCESS: "success";
            readonly INVERTED: "inverted";
            readonly MAGIC: "magic";
        }>;
    }, {
        iconSize(): string;
        buttonVariant(): import('../../..').ButtonVariant;
        computedColor(): string | undefined;
        isButtonColor(): boolean;
        colorClassName(): string;
    }, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
        size: {
            type: StringConstructor;
            default: "large";
            validator(value: import('../../Buttons/IconButton').IconButtonSize): boolean;
        };
        radius: {
            type: StringConstructor;
            default: "capsule";
            validator(value: import('../../..').ButtonRadius): boolean;
        };
        variant: {
            type: import('vue').PropType<import('../../Buttons/IconButton').IconButtonVariant>;
            default: "icon-only";
            validator(value: import('../../Buttons/IconButton').IconButtonVariant): boolean;
        };
        icon: {
            type: ObjectConstructor;
            required: true;
            validator(icon: unknown): boolean;
        };
        color: {
            type: StringConstructor;
            default: "primary";
            validator(value: import('../../Buttons/IconButton').IconButtonColor): boolean;
        };
        colorScheme: {
            type: StringConstructor;
            default: "all-in-color";
            validator(value: import('../../Buttons/IconButton').IconButtonColorScheme): boolean;
        };
        elevation: {
            type: StringConstructor;
            default: "none";
            validator(value: import('../../..').ButtonElevation): boolean;
        };
        touchableDeprecated: {
            type: BooleanConstructor;
            default: boolean;
        };
        state: {
            type: StringConstructor;
            default: "default";
            validator(value: import('../../../utils/type.utils').Value<typeof import('../../Buttons/IconButton').ICON_BUTTON_STATES>): boolean;
        };
        type: {
            type: import('vue').PropType<import('../../../utils/type.utils').RemovedProp<"renamed to variant">>;
            default: undefined;
        };
    }>> & Readonly<{}>, {
        size: string;
        type: import('../../../utils/type.utils').RemovedProp<"renamed to variant">;
        touchableDeprecated: boolean;
        color: string;
        elevation: string;
        variant: import('../../Buttons/IconButton').IconButtonVariant;
        radius: string;
        state: string;
        colorScheme: string;
    }, {}, {
        WnlIcon: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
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
        WnlButton: {
            new (...args: any[]): import('vue').CreateComponentPublicInstanceWithMixins<Readonly<import('vue').ExtractPropTypes<{
                size: {
                    type: import('vue').PropType<string>;
                };
                variant: {
                    type: import('vue').PropType<import('../../..').ButtonVariant>;
                };
                color: {
                    type: import('vue').PropType<string | null>;
                };
                radius: {
                    type: import('vue').PropType<string>;
                };
                state: {
                    type: import('vue').PropType<string>;
                };
                iconLeft: import('../../Icons/Icon').IconItem | null;
                iconRight: import('../../Icons/Icon').IconItem | null;
                elevation: {
                    type: import('vue').PropType<string>;
                };
                as: {
                    type: import('vue').PropType<"a" | "button" | "span" | "router-link" | "nuxt-link">;
                };
                type: {
                    type: import('vue').PropType<import('../../../utils/type.utils').RemovedProp<"renamed to variant">>;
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
                    type: import('vue').PropType<string>;
                };
                variant: {
                    type: import('vue').PropType<import('../../..').ButtonVariant>;
                };
                color: {
                    type: import('vue').PropType<string | null>;
                };
                radius: {
                    type: import('vue').PropType<string>;
                };
                state: {
                    type: import('vue').PropType<string>;
                };
                iconLeft: import('../../Icons/Icon').IconItem | null;
                iconRight: import('../../Icons/Icon').IconItem | null;
                elevation: {
                    type: import('vue').PropType<string>;
                };
                as: {
                    type: import('vue').PropType<"a" | "button" | "span" | "router-link" | "nuxt-link">;
                };
                type: {
                    type: import('vue').PropType<import('../../../utils/type.utils').RemovedProp<"renamed to variant">>;
                };
            }>> & Readonly<{}>, {}, {}, {}, {}, {}>;
            __isFragment?: never;
            __isTeleport?: never;
            __isSuspense?: never;
        } & import('vue').ComponentOptionsBase<Readonly<import('vue').ExtractPropTypes<{
            size: {
                type: import('vue').PropType<string>;
            };
            variant: {
                type: import('vue').PropType<import('../../..').ButtonVariant>;
            };
            color: {
                type: import('vue').PropType<string | null>;
            };
            radius: {
                type: import('vue').PropType<string>;
            };
            state: {
                type: import('vue').PropType<string>;
            };
            iconLeft: import('../../Icons/Icon').IconItem | null;
            iconRight: import('../../Icons/Icon').IconItem | null;
            elevation: {
                type: import('vue').PropType<string>;
            };
            as: {
                type: import('vue').PropType<"a" | "button" | "span" | "router-link" | "nuxt-link">;
            };
            type: {
                type: import('vue').PropType<import('../../../utils/type.utils').RemovedProp<"renamed to variant">>;
            };
        }>> & Readonly<{}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, {}, {}, string, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, import('vue').ComponentProvideOptions> & import('vue').VNodeProps & import('vue').AllowedComponentProps & import('vue').ComponentCustomProps & (new () => {
            $slots: {
                default?(_: {}): any;
            };
        });
    }, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
    SurveyToggle: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
        label: {
            type: (StringConstructor | null)[];
            default: null;
        };
        contentText: {
            type: (StringConstructor | null)[];
            default: null;
        };
        meaning: {
            type: (StringConstructor | null)[];
            default: "primary";
            validator(meaning: import('../../SurveyToggle').SurveyToggleMeaning): boolean;
        };
        status: {
            type: StringConstructor;
            default: "default";
            validator(status: import('../../SurveyToggle').SurveyToggleStatus): boolean;
        };
        state: {
            type: StringConstructor;
            default: "default";
            validator(state: import('../../SurveyToggle').SurveyToggleState): boolean;
        };
        selectedIcon: {
            type: ObjectConstructor;
            default(): import('@fortawesome/fontawesome-common-types').IconDefinition;
            validator(selectedIcon: unknown): boolean;
        };
    }>, {}, {
        hovered: boolean;
        ICON_SIZES: Readonly<{
            XXX_SMALL: string;
            XX_SMALL: string;
            X_SMALL: string;
            SMALL: string;
            MEDIUM: string;
            LARGE: string;
            X_LARGE: string;
            XX_LARGE: string;
        }>;
        SURVEY_TOGGLE_MEANING: Readonly<{
            readonly PRIMARY: "primary";
            readonly NEUTRAL: "neutral";
        }>;
        SURVEY_TOGGLE_STATUSES: Readonly<{
            readonly DEFAULT: "default";
            readonly SELECTED: "selected";
        }>;
        SURVEY_TOGGLE_STATES: Readonly<{
            readonly DEFAULT: "default";
            readonly HOVERED: "hovered";
            readonly DISABLED: "disabled";
        }>;
    }, {
        isPrimarySelected(): boolean;
        isPrimary(): boolean;
        isNeutral(): boolean;
        isNeutralSelected(): boolean;
        isHoveredState(): any;
    }, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
        label: {
            type: (StringConstructor | null)[];
            default: null;
        };
        contentText: {
            type: (StringConstructor | null)[];
            default: null;
        };
        meaning: {
            type: (StringConstructor | null)[];
            default: "primary";
            validator(meaning: import('../../SurveyToggle').SurveyToggleMeaning): boolean;
        };
        status: {
            type: StringConstructor;
            default: "default";
            validator(status: import('../../SurveyToggle').SurveyToggleStatus): boolean;
        };
        state: {
            type: StringConstructor;
            default: "default";
            validator(state: import('../../SurveyToggle').SurveyToggleState): boolean;
        };
        selectedIcon: {
            type: ObjectConstructor;
            default(): import('@fortawesome/fontawesome-common-types').IconDefinition;
            validator(selectedIcon: unknown): boolean;
        };
    }>> & Readonly<{}>, {
        label: string | null;
        state: string;
        selectedIcon: Record<string, any>;
        status: string;
        contentText: string | null;
        meaning: string | null;
    }, {}, {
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
    DsModal: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
        size: {
            type: StringConstructor;
            default: "medium";
            validator: (value: import('../../Modals/Modal').ModalSize) => boolean;
        };
        danger: {
            type: BooleanConstructor;
            default: boolean;
        };
        headerTitleSize: {
            type: StringConstructor;
            default: "medium";
            validator: (value: import('../../Modals/Modal').ModalHeaderTitleSize) => boolean;
        };
        headerTitle: {
            type: StringConstructor;
            default: null;
        };
        headerSubtitle: {
            type: StringConstructor;
            default: null;
        };
        headerFeatureIcon: {
            type: ObjectConstructor;
            default: null;
            validator(icon: unknown): boolean;
        };
        headerFeatureIconColor: {
            type: StringConstructor;
            default: "neutral";
            validator(color: import('../../..').FeatureIconColor): boolean;
        };
        contentCentered: {
            type: BooleanConstructor;
            default: boolean;
        };
        headerImage: {
            type: StringConstructor;
            default: null;
        };
        footerPrimaryButtonText: {
            type: StringConstructor;
            default: null;
        };
        footerPrimaryButtonIcon: {
            type: ObjectConstructor;
            default: null;
            validator(icon: unknown): boolean;
        };
        footerPrimaryButtonState: {
            type: StringConstructor;
            default: "default";
            validator(state: import('../../..').ButtonState): boolean;
        };
        footerSecondaryButtonText: {
            type: StringConstructor;
            default: null;
        };
        footerSecondaryButtonIcon: {
            type: ObjectConstructor;
            default: null;
            validator(icon: unknown): boolean;
        };
        footerSecondaryButtonState: {
            type: StringConstructor;
            default: "default";
            validator(state: import('../../..').ButtonState): boolean;
        };
        footerTertiaryButtonText: {
            type: StringConstructor;
            default: null;
        };
        footerTertiaryButtonIcon: {
            type: ObjectConstructor;
            default: null;
            validator(icon: unknown): boolean;
        };
        footerTertiaryButtonState: {
            type: StringConstructor;
            default: "default";
            validator(state: import('../../..').ButtonState): boolean;
        };
        footerCheckboxText: {
            type: StringConstructor;
            default: null;
        };
        isFooterSticky: {
            type: BooleanConstructor;
            default: boolean;
        };
        footerLayout: {
            type: StringConstructor;
            default: "horizontal";
            validator: (value: import('../../Modals/Modal').ModalFooterLayout) => boolean;
        };
        isFullHeight: {
            type: BooleanConstructor;
            default: boolean;
        };
    }>, {
        BUTTON_COLORS: {
            readonly PRIMARY: "primary";
            readonly NEUTRAL: "neutral";
            readonly DANGER: "danger";
            readonly SUCCESS: "success";
            readonly INVERTED: "inverted";
            readonly MAGIC: "magic";
        };
        BUTTON_ELEVATIONS: {
            readonly NONE: "none";
            readonly X_SMALL: "x-small";
            readonly SMALL: "small";
        };
        BUTTON_RADIUSES: {
            readonly CAPSULE: "capsule";
            readonly ROUNDED: "rounded";
        };
        BUTTON_VARIANTS: {
            readonly FILLED: "filled";
            readonly OUTLINED: "outlined";
            readonly TEXT: "text";
        };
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
        ICON_BUTTON_COLORS: {
            readonly PRIMARY: "primary";
            readonly NEUTRAL: "neutral";
            readonly NEUTRAL_WEAK: "neutral-weak";
            readonly FAIL: "fail";
            readonly DANGER: "danger";
            readonly SUCCESS: "success";
            readonly INVERTED: "inverted";
            readonly WARNING: "warning";
            readonly INFO: "info";
            readonly MAGIC: "magic";
            readonly ACCENT: "accent";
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
        MODAL_SIZES: {
            readonly SMALL: "small";
            readonly MEDIUM: "medium";
        };
        MODAL_HEADER_TITLE_SIZES: {
            readonly SMALL: "small";
            readonly MEDIUM: "medium";
        };
        MODAL_FOOTER_LAYOUTS: {
            readonly HORIZONTAL: "horizontal";
            readonly VERTICAL: "vertical";
        };
        FEATURE_ICON_SIZES: {
            readonly X_SMALL: "xSmall";
            readonly SMALL: "small";
            readonly MEDIUM: "medium";
            readonly LARGE: "large";
            readonly X_LARGE: "xLarge";
        };
    }, {}, {
        calcHeaderFeatureIconColor(): any;
        calcFooterPrimaryButtonColor(): "primary" | "neutral";
        calcFooterSecondaryButtonColor(): "danger" | "neutral";
        calcSingleColumn(): boolean;
        displayFooter(): any;
    }, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
        'tertiary-button-click': () => true;
        'checkbox-change': (checked: boolean) => true;
        'close-modal': () => true;
        'secondary-button-click': () => true;
        'primary-button-click': () => true;
    }, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
        size: {
            type: StringConstructor;
            default: "medium";
            validator: (value: import('../../Modals/Modal').ModalSize) => boolean;
        };
        danger: {
            type: BooleanConstructor;
            default: boolean;
        };
        headerTitleSize: {
            type: StringConstructor;
            default: "medium";
            validator: (value: import('../../Modals/Modal').ModalHeaderTitleSize) => boolean;
        };
        headerTitle: {
            type: StringConstructor;
            default: null;
        };
        headerSubtitle: {
            type: StringConstructor;
            default: null;
        };
        headerFeatureIcon: {
            type: ObjectConstructor;
            default: null;
            validator(icon: unknown): boolean;
        };
        headerFeatureIconColor: {
            type: StringConstructor;
            default: "neutral";
            validator(color: import('../../..').FeatureIconColor): boolean;
        };
        contentCentered: {
            type: BooleanConstructor;
            default: boolean;
        };
        headerImage: {
            type: StringConstructor;
            default: null;
        };
        footerPrimaryButtonText: {
            type: StringConstructor;
            default: null;
        };
        footerPrimaryButtonIcon: {
            type: ObjectConstructor;
            default: null;
            validator(icon: unknown): boolean;
        };
        footerPrimaryButtonState: {
            type: StringConstructor;
            default: "default";
            validator(state: import('../../..').ButtonState): boolean;
        };
        footerSecondaryButtonText: {
            type: StringConstructor;
            default: null;
        };
        footerSecondaryButtonIcon: {
            type: ObjectConstructor;
            default: null;
            validator(icon: unknown): boolean;
        };
        footerSecondaryButtonState: {
            type: StringConstructor;
            default: "default";
            validator(state: import('../../..').ButtonState): boolean;
        };
        footerTertiaryButtonText: {
            type: StringConstructor;
            default: null;
        };
        footerTertiaryButtonIcon: {
            type: ObjectConstructor;
            default: null;
            validator(icon: unknown): boolean;
        };
        footerTertiaryButtonState: {
            type: StringConstructor;
            default: "default";
            validator(state: import('../../..').ButtonState): boolean;
        };
        footerCheckboxText: {
            type: StringConstructor;
            default: null;
        };
        isFooterSticky: {
            type: BooleanConstructor;
            default: boolean;
        };
        footerLayout: {
            type: StringConstructor;
            default: "horizontal";
            validator: (value: import('../../Modals/Modal').ModalFooterLayout) => boolean;
        };
        isFullHeight: {
            type: BooleanConstructor;
            default: boolean;
        };
    }>> & Readonly<{
        "onTertiary-button-click"?: (() => any) | undefined;
        "onCheckbox-change"?: ((checked: boolean) => any) | undefined;
        "onClose-modal"?: (() => any) | undefined;
        "onSecondary-button-click"?: (() => any) | undefined;
        "onPrimary-button-click"?: (() => any) | undefined;
    }>, {
        danger: boolean;
        size: string;
        headerTitleSize: string;
        headerTitle: string;
        headerSubtitle: string;
        headerFeatureIcon: Record<string, any>;
        headerFeatureIconColor: string;
        contentCentered: boolean;
        headerImage: string;
        footerPrimaryButtonText: string;
        footerPrimaryButtonIcon: Record<string, any>;
        footerPrimaryButtonState: string;
        footerSecondaryButtonText: string;
        footerSecondaryButtonIcon: Record<string, any>;
        footerSecondaryButtonState: string;
        footerTertiaryButtonText: string;
        footerTertiaryButtonIcon: Record<string, any>;
        footerTertiaryButtonState: string;
        footerCheckboxText: string;
        isFooterSticky: boolean;
        footerLayout: string;
        isFullHeight: boolean;
    }, {}, {
        FeatureIcon: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
            icon: import('../../Icons/Icon').IconItem;
            size: {
                type: import('vue').PropType<import('../../..').FeatureIconSize>;
            };
            color: {
                type: import('vue').PropType<import('../../..').FeatureIconColor>;
                required: true;
            };
            doubleBackground: {
                type: import('vue').PropType<boolean>;
            };
        }>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
            icon: import('../../Icons/Icon').IconItem;
            size: {
                type: import('vue').PropType<import('../../..').FeatureIconSize>;
            };
            color: {
                type: import('vue').PropType<import('../../..').FeatureIconColor>;
                required: true;
            };
            doubleBackground: {
                type: import('vue').PropType<boolean>;
            };
        }>> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
        WnlButton: {
            new (...args: any[]): import('vue').CreateComponentPublicInstanceWithMixins<Readonly<import('vue').ExtractPropTypes<{
                size: {
                    type: import('vue').PropType<string>;
                };
                variant: {
                    type: import('vue').PropType<import('../../..').ButtonVariant>;
                };
                color: {
                    type: import('vue').PropType<string | null>;
                };
                radius: {
                    type: import('vue').PropType<string>;
                };
                state: {
                    type: import('vue').PropType<string>;
                };
                iconLeft: import('../../Icons/Icon').IconItem | null;
                iconRight: import('../../Icons/Icon').IconItem | null;
                elevation: {
                    type: import('vue').PropType<string>;
                };
                as: {
                    type: import('vue').PropType<"a" | "button" | "span" | "router-link" | "nuxt-link">;
                };
                type: {
                    type: import('vue').PropType<import('../../../utils/type.utils').RemovedProp<"renamed to variant">>;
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
                    type: import('vue').PropType<string>;
                };
                variant: {
                    type: import('vue').PropType<import('../../..').ButtonVariant>;
                };
                color: {
                    type: import('vue').PropType<string | null>;
                };
                radius: {
                    type: import('vue').PropType<string>;
                };
                state: {
                    type: import('vue').PropType<string>;
                };
                iconLeft: import('../../Icons/Icon').IconItem | null;
                iconRight: import('../../Icons/Icon').IconItem | null;
                elevation: {
                    type: import('vue').PropType<string>;
                };
                as: {
                    type: import('vue').PropType<"a" | "button" | "span" | "router-link" | "nuxt-link">;
                };
                type: {
                    type: import('vue').PropType<import('../../../utils/type.utils').RemovedProp<"renamed to variant">>;
                };
            }>> & Readonly<{}>, {}, {}, {}, {}, {}>;
            __isFragment?: never;
            __isTeleport?: never;
            __isSuspense?: never;
        } & import('vue').ComponentOptionsBase<Readonly<import('vue').ExtractPropTypes<{
            size: {
                type: import('vue').PropType<string>;
            };
            variant: {
                type: import('vue').PropType<import('../../..').ButtonVariant>;
            };
            color: {
                type: import('vue').PropType<string | null>;
            };
            radius: {
                type: import('vue').PropType<string>;
            };
            state: {
                type: import('vue').PropType<string>;
            };
            iconLeft: import('../../Icons/Icon').IconItem | null;
            iconRight: import('../../Icons/Icon').IconItem | null;
            elevation: {
                type: import('vue').PropType<string>;
            };
            as: {
                type: import('vue').PropType<"a" | "button" | "span" | "router-link" | "nuxt-link">;
            };
            type: {
                type: import('vue').PropType<import('../../../utils/type.utils').RemovedProp<"renamed to variant">>;
            };
        }>> & Readonly<{}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, {}, {}, string, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, import('vue').ComponentProvideOptions> & import('vue').VNodeProps & import('vue').AllowedComponentProps & import('vue').ComponentCustomProps & (new () => {
            $slots: {
                default?(_: {}): any;
            };
        });
        WnlIconButton: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
            size: {
                type: StringConstructor;
                default: "large";
                validator(value: import('../../Buttons/IconButton').IconButtonSize): boolean;
            };
            radius: {
                type: StringConstructor;
                default: "capsule";
                validator(value: import('../../..').ButtonRadius): boolean;
            };
            variant: {
                type: import('vue').PropType<import('../../Buttons/IconButton').IconButtonVariant>;
                default: "icon-only";
                validator(value: import('../../Buttons/IconButton').IconButtonVariant): boolean;
            };
            icon: {
                type: ObjectConstructor;
                required: true;
                validator(icon: unknown): boolean;
            };
            color: {
                type: StringConstructor;
                default: "primary";
                validator(value: import('../../Buttons/IconButton').IconButtonColor): boolean;
            };
            colorScheme: {
                type: StringConstructor;
                default: "all-in-color";
                validator(value: import('../../Buttons/IconButton').IconButtonColorScheme): boolean;
            };
            elevation: {
                type: StringConstructor;
                default: "none";
                validator(value: import('../../..').ButtonElevation): boolean;
            };
            touchableDeprecated: {
                type: BooleanConstructor;
                default: boolean;
            };
            state: {
                type: StringConstructor;
                default: "default";
                validator(value: import('../../../utils/type.utils').Value<typeof import('../../Buttons/IconButton').ICON_BUTTON_STATES>): boolean;
            };
            type: {
                type: import('vue').PropType<import('../../../utils/type.utils').RemovedProp<"renamed to variant">>;
                default: undefined;
            };
        }>, {
            ICON_BUTTON_STATE_MAP: Record<import('../../Buttons/IconButton').IconButtonState, import('../../..').ButtonState>;
            isHovered: import('vue').Ref<boolean>;
            mouseOver: () => void;
            mouseLeave: () => void;
            touchStart: () => void;
            touchEnd: () => void;
        }, {
            ICONS: Readonly<{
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
            }>;
            ICON_SIZES: Readonly<{
                XXX_SMALL: string;
                XX_SMALL: string;
                X_SMALL: string;
                SMALL: string;
                MEDIUM: string;
                LARGE: string;
                X_LARGE: string;
                XX_LARGE: string;
            }>;
            ICON_BUTTON_SIZES: Readonly<{
                readonly XX_SMALL: "xx-small";
                readonly X_SMALL: "x-small";
                readonly SMALL: "small";
                readonly MEDIUM: "medium";
                readonly LARGE: "large";
            }>;
            ICON_BUTTON_COLOR_SCHEMES: Readonly<{
                readonly ALL_IN_COLOR: "all-in-color";
                readonly NEUTRAL_LABEL: "neutral-label";
            }>;
            ICON_BUTTON_VARIANTS: Readonly<{
                readonly ICON_ONLY: "icon-only";
                readonly OUTLINED: "outlined";
                readonly FILLED: "filled";
            }>;
            ICON_BUTTON_STATES: Readonly<{
                readonly DEFAULT: "default";
                readonly HOVERED: "hovered";
                readonly FOCUSED: "focused";
                readonly DISABLED: "disabled";
                readonly LOADING: "loading";
            }>;
            ICON_BUTTON_COLORS: Readonly<{
                readonly PRIMARY: "primary";
                readonly NEUTRAL: "neutral";
                readonly NEUTRAL_WEAK: "neutral-weak";
                readonly FAIL: "fail";
                readonly DANGER: "danger";
                readonly SUCCESS: "success";
                readonly INVERTED: "inverted";
                readonly WARNING: "warning";
                readonly INFO: "info";
                readonly MAGIC: "magic";
                readonly ACCENT: "accent";
            }>;
            BUTTON_COLORS: Readonly<{
                readonly PRIMARY: "primary";
                readonly NEUTRAL: "neutral";
                readonly DANGER: "danger";
                readonly SUCCESS: "success";
                readonly INVERTED: "inverted";
                readonly MAGIC: "magic";
            }>;
        }, {
            iconSize(): string;
            buttonVariant(): import('../../..').ButtonVariant;
            computedColor(): string | undefined;
            isButtonColor(): boolean;
            colorClassName(): string;
        }, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
            size: {
                type: StringConstructor;
                default: "large";
                validator(value: import('../../Buttons/IconButton').IconButtonSize): boolean;
            };
            radius: {
                type: StringConstructor;
                default: "capsule";
                validator(value: import('../../..').ButtonRadius): boolean;
            };
            variant: {
                type: import('vue').PropType<import('../../Buttons/IconButton').IconButtonVariant>;
                default: "icon-only";
                validator(value: import('../../Buttons/IconButton').IconButtonVariant): boolean;
            };
            icon: {
                type: ObjectConstructor;
                required: true;
                validator(icon: unknown): boolean;
            };
            color: {
                type: StringConstructor;
                default: "primary";
                validator(value: import('../../Buttons/IconButton').IconButtonColor): boolean;
            };
            colorScheme: {
                type: StringConstructor;
                default: "all-in-color";
                validator(value: import('../../Buttons/IconButton').IconButtonColorScheme): boolean;
            };
            elevation: {
                type: StringConstructor;
                default: "none";
                validator(value: import('../../..').ButtonElevation): boolean;
            };
            touchableDeprecated: {
                type: BooleanConstructor;
                default: boolean;
            };
            state: {
                type: StringConstructor;
                default: "default";
                validator(value: import('../../../utils/type.utils').Value<typeof import('../../Buttons/IconButton').ICON_BUTTON_STATES>): boolean;
            };
            type: {
                type: import('vue').PropType<import('../../../utils/type.utils').RemovedProp<"renamed to variant">>;
                default: undefined;
            };
        }>> & Readonly<{}>, {
            size: string;
            type: import('../../../utils/type.utils').RemovedProp<"renamed to variant">;
            touchableDeprecated: boolean;
            color: string;
            elevation: string;
            variant: import('../../Buttons/IconButton').IconButtonVariant;
            radius: string;
            state: string;
            colorScheme: string;
        }, {}, {
            WnlIcon: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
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
            WnlButton: {
                new (...args: any[]): import('vue').CreateComponentPublicInstanceWithMixins<Readonly<import('vue').ExtractPropTypes<{
                    size: {
                        type: import('vue').PropType<string>;
                    };
                    variant: {
                        type: import('vue').PropType<import('../../..').ButtonVariant>;
                    };
                    color: {
                        type: import('vue').PropType<string | null>;
                    };
                    radius: {
                        type: import('vue').PropType<string>;
                    };
                    state: {
                        type: import('vue').PropType<string>;
                    };
                    iconLeft: import('../../Icons/Icon').IconItem | null;
                    iconRight: import('../../Icons/Icon').IconItem | null;
                    elevation: {
                        type: import('vue').PropType<string>;
                    };
                    as: {
                        type: import('vue').PropType<"a" | "button" | "span" | "router-link" | "nuxt-link">;
                    };
                    type: {
                        type: import('vue').PropType<import('../../../utils/type.utils').RemovedProp<"renamed to variant">>;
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
                        type: import('vue').PropType<string>;
                    };
                    variant: {
                        type: import('vue').PropType<import('../../..').ButtonVariant>;
                    };
                    color: {
                        type: import('vue').PropType<string | null>;
                    };
                    radius: {
                        type: import('vue').PropType<string>;
                    };
                    state: {
                        type: import('vue').PropType<string>;
                    };
                    iconLeft: import('../../Icons/Icon').IconItem | null;
                    iconRight: import('../../Icons/Icon').IconItem | null;
                    elevation: {
                        type: import('vue').PropType<string>;
                    };
                    as: {
                        type: import('vue').PropType<"a" | "button" | "span" | "router-link" | "nuxt-link">;
                    };
                    type: {
                        type: import('vue').PropType<import('../../../utils/type.utils').RemovedProp<"renamed to variant">>;
                    };
                }>> & Readonly<{}>, {}, {}, {}, {}, {}>;
                __isFragment?: never;
                __isTeleport?: never;
                __isSuspense?: never;
            } & import('vue').ComponentOptionsBase<Readonly<import('vue').ExtractPropTypes<{
                size: {
                    type: import('vue').PropType<string>;
                };
                variant: {
                    type: import('vue').PropType<import('../../..').ButtonVariant>;
                };
                color: {
                    type: import('vue').PropType<string | null>;
                };
                radius: {
                    type: import('vue').PropType<string>;
                };
                state: {
                    type: import('vue').PropType<string>;
                };
                iconLeft: import('../../Icons/Icon').IconItem | null;
                iconRight: import('../../Icons/Icon').IconItem | null;
                elevation: {
                    type: import('vue').PropType<string>;
                };
                as: {
                    type: import('vue').PropType<"a" | "button" | "span" | "router-link" | "nuxt-link">;
                };
                type: {
                    type: import('vue').PropType<import('../../../utils/type.utils').RemovedProp<"renamed to variant">>;
                };
            }>> & Readonly<{}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, {}, {}, string, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, import('vue').ComponentProvideOptions> & import('vue').VNodeProps & import('vue').AllowedComponentProps & import('vue').ComponentCustomProps & (new () => {
                $slots: {
                    default?(_: {}): any;
                };
            });
        }, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
    }, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export default _default;
