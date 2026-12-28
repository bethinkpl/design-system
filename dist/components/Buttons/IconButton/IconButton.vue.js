import d from "./IconButton.vue2.js";
import { resolveComponent as i, createElementBlock as r, openBlock as n, normalizeStyle as T, normalizeClass as l, createCommentVNode as N, createVNode as O, renderSlot as S, withCtx as I, createBlock as t } from "vue";
/* empty css                */
import C from "../../../_virtual/_plugin-vue_export-helper.js";
function m(o, e, B, E, A, v) {
  const a = i("wnl-icon"), u = i("wnl-button");
  return n(), r("div", {
    class: l(["ds-iconButton", {
      "-ds-xx-small": o.size === o.ICON_BUTTON_SIZES.XX_SMALL,
      "-ds-x-small": o.size === o.ICON_BUTTON_SIZES.X_SMALL,
      "-ds-small": o.size === o.ICON_BUTTON_SIZES.SMALL,
      "-ds-large": o.size === o.ICON_BUTTON_SIZES.LARGE,
      "-ds-hovered": o.state === o.ICON_BUTTON_STATES.HOVERED,
      "-ds-focused": o.state === o.ICON_BUTTON_STATES.FOCUSED,
      "-ds-disabled": o.state === o.ICON_BUTTON_STATES.DISABLED,
      "-ds-loading": o.state === o.ICON_BUTTON_STATES.LOADING,
      [o.colorClassName]: o.isButtonColor,
      "-ds-touchable": o.touchableDeprecated
    }]),
    style: T({ color: o.computedColor }),
    onMouseover: e[0] || (e[0] = (...s) => o.mouseOver && o.mouseOver(...s)),
    onMouseleave: e[1] || (e[1] = (...s) => o.mouseLeave && o.mouseLeave(...s)),
    onTouchstart: e[2] || (e[2] = (...s) => o.touchStart && o.touchStart(...s)),
    onTouchend: e[3] || (e[3] = (...s) => o.touchEnd && o.touchEnd(...s))
  }, [
    o.$slots.default && o.variant !== o.ICON_BUTTON_VARIANTS.ICON_ONLY ? (n(), r("div", {
      key: 0,
      class: l(["ds-iconButton__label", {
        "-ds-neutral": o.colorScheme === o.ICON_BUTTON_COLOR_SCHEMES.NEUTRAL_LABEL
      }])
    }, [
      S(o.$slots, "default", {}, void 0, !0)
    ], 2)) : N("", !0),
    O(u, {
      ref: "button",
      class: l(["ds-iconButton__button", {
        "-ds-iconOnly": o.variant === o.ICON_BUTTON_VARIANTS.ICON_ONLY
      }]),
      radius: o.radius,
      variant: o.buttonVariant,
      state: o.ICON_BUTTON_STATE_MAP[o.state],
      elevation: o.elevation,
      color: o.isButtonColor ? o.color : null
    }, {
      default: I(() => [
        o.state === o.ICON_BUTTON_STATES.LOADING ? (n(), t(a, {
          key: 0,
          class: "ds-iconButton__icon",
          icon: o.ICONS.FAD_SPINNER_THIRD,
          size: o.iconSize,
          spinning: ""
        }, null, 8, ["icon", "size"])) : (n(), t(a, {
          key: 1,
          class: "ds-iconButton__icon",
          icon: o.icon,
          size: o.iconSize
        }, null, 8, ["icon", "size"]))
      ]),
      _: 1
    }, 8, ["class", "radius", "variant", "state", "elevation", "color"])
  ], 38);
}
const z = /* @__PURE__ */ C(d, [["render", m], ["__scopeId", "data-v-00669ba1"]]);
export {
  z as default
};
//# sourceMappingURL=IconButton.vue.js.map
