import { defineComponent as s, toRaw as n } from "vue";
import d from "../../Divider/Divider.vue.js";
import u from "../../Form/Checkbox/Checkbox.vue.js";
import c from "../../Icons/Icon/Icon.vue.js";
import { ICON_SIZES as h, ICONS as a, ICON_COLORS as C } from "../../Icons/Icon/Icon.consts.js";
import { RICH_LIST_ITEM_BACKGROUND_COLOR as l, RICH_LIST_ITEM_SIZE as i, RICH_LIST_ITEM_STATE as r, RICH_LIST_ITEM_LAYOUT as o, RICH_LIST_ITEM_VARIANTS as e, RICH_LIST_ITEM_ELEVATION as g, RICH_LIST_ITEM_BORDER_COLOR as I } from "./RichListItem.consts.js";
import { CHECKBOX_ELEVATIONS as f } from "../../Form/Checkbox/Checkbox.consts.js";
const L = s({
  name: "RichListItem",
  components: {
    DsCheckbox: u,
    DsDivider: d,
    DsIcon: c
  },
  props: {
    variant: {
      type: String,
      default: e.DEFAULT,
      validator(t) {
        return Object.values(e).includes(t);
      }
    },
    layout: {
      type: String,
      default: o.HORIZONTAL,
      validator(t) {
        return Object.values(o).includes(t);
      }
    },
    state: {
      type: String,
      default: r.DEFAULT,
      validator(t) {
        return Object.values(r).includes(t);
      }
    },
    size: {
      type: String,
      default: i.MEDIUM,
      validator(t) {
        return Object.values(i).includes(t);
      }
    },
    isInteractive: {
      type: Boolean,
      default: !0
    },
    isDimmed: {
      type: Boolean,
      default: !1
    },
    isDraggable: {
      type: Boolean,
      default: !0
    },
    icon: {
      type: Object,
      default: null,
      validator(t) {
        return Object.values(a).includes(n(t));
      }
    },
    iconColor: {
      type: String,
      default: null,
      validator(t) {
        return Object.values(C).includes(t);
      }
    },
    iconColorHex: {
      type: String,
      default: null
    },
    borderColor: {
      type: String,
      default: null,
      validator(t) {
        return Object.values(I).includes(t);
      }
    },
    borderColorHex: {
      type: String,
      default: null
    },
    draggableIconClassName: {
      type: String,
      default: null
    },
    backgroundColor: {
      type: String,
      default: l.NEUTRAL,
      validator(t) {
        return Object.values(l).includes(t);
      }
    },
    elevation: {
      type: String,
      default: null,
      validator(t) {
        return Object.values(g).includes(t);
      }
    },
    hasDraggableHandler: {
      type: Boolean,
      default: !0
    },
    hasActionsSlotDivider: {
      type: Boolean,
      default: !0
    },
    isSelectable: {
      type: Boolean,
      default: !0
    },
    isSelected: {
      type: Boolean,
      default: !1
    },
    // Removed props kept as removal markers so existing usages fail type-checking.
    /** @deprecated renamed to `variant` */
    type: {
      type: Object,
      default: void 0
    }
  },
  emits: {
    "icon-click": () => !0,
    click: (t) => !0,
    "update:is-selected": (t) => !0
  },
  setup() {
    return {
      ICONS: a,
      ICON_SIZES: h,
      RICH_LIST_ITEM_VARIANTS: e,
      RICH_LIST_ITEM_STATE: r,
      RICH_LIST_ITEM_SIZE: i,
      CHECKBOX_ELEVATIONS: f
    };
  },
  computed: {
    classList() {
      return {
        "-ds-default": this.variant === e.DEFAULT,
        "-ds-flat": this.variant === e.FLAT,
        "-ds-horizontal": this.isHorizontal,
        "-ds-verticalWithMedia": this.isVertical && this.hasMedia,
        "-ds-vertical": this.isVertical,
        "-ds-loading": this.state === r.LOADING,
        "-ds-dimmed": this.isDimmed,
        "-ds-interactive": this.isInteractive,
        "-ds-small": this.size === i.SMALL,
        ...this.backgroundColor && this.variant !== e.FLAT && {
          [`-ds-background-${this.backgroundColor}`]: !0
        },
        ...this.elevation && this.variant !== e.FLAT && {
          [`-ds-elevation-${this.elevation}`]: !0
        },
        "-ds-draggable": this.isDraggable,
        "-ds-draggable-without-handler": this.isDraggable && !this.hasDraggableHandler,
        "-ds-has-media": this.hasMedia,
        "-ds-drag": this.isDragging
      };
    },
    isHorizontal() {
      return this.layout === o.HORIZONTAL;
    },
    isVertical() {
      return this.layout === o.VERTICAL;
    },
    iconColorClass() {
      if (!(!this.iconColor || this.iconColor && this.iconColorHex))
        return `-ds-${this.iconColor}`;
    },
    iconColorStyle() {
      if (!(!this.iconColor || !this.iconColorHex))
        return {
          color: this.iconColorHex
        };
    },
    borderColorClass() {
      if (!(!this.borderColor || this.borderColorHex))
        return `-ds-border-${this.borderColor}`;
    },
    borderColorStyle() {
      if (this.borderColorHex)
        return {
          backgroundColor: this.borderColorHex
        };
    },
    hasMedia() {
      return !!this.$slots.media;
    },
    isDragging() {
      return this.isDraggable && this.state === r.DRAG;
    }
  }
});
export {
  L as default
};
//# sourceMappingURL=RichListItem.vue2.js.map
