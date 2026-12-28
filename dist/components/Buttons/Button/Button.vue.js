import { defineComponent as N, computed as n, createBlock as l, openBlock as d, resolveDynamicComponent as m, normalizeStyle as T, normalizeClass as O, unref as t, withCtx as M, createElementVNode as v, createCommentVNode as u, renderSlot as z } from "vue";
import L from "../../Icons/Icon/Icon.vue.js";
import { ICON_SIZES as i, ICONS as C } from "../../Icons/Icon/Icon.consts.js";
import { BUTTON_ELEVATIONS as I, BUTTON_STATES as s, BUTTON_RADIUSES as S, BUTTON_COLORS as A, BUTTON_VARIANTS as r, BUTTON_SIZES as o } from "./Button.consts.js";
import { useMagicGradient as R, GRADIENT_MAGIC_ICON_DISABLED_ID as U, GRADIENT_MAGIC_ICON_ID as B } from "./useMagicGradient.js";
const G = { class: "ds-button__content" }, V = /* @__PURE__ */ N({
  __name: "Button",
  props: {
    size: { default: () => o.MEDIUM },
    variant: { default: () => r.FILLED },
    color: { default: () => A.PRIMARY },
    radius: { default: () => S.CAPSULE },
    state: { default: () => s.DEFAULT },
    iconLeft: { default: null },
    iconRight: { default: null },
    elevation: { default: () => I.NONE },
    as: { default: "span" },
    type: {}
  },
  setup(a) {
    const D = n(() => a.size === o.SMALL || a.size === o.MEDIUM ? i.XX_SMALL : i.X_SMALL), E = n(
      () => a.as === "button" && (a.state === s.LOADING || a.state === s.DISABLED)
    ), c = n(() => `-ds-color-${a.color}`);
    R(() => a.color === A.MAGIC);
    const f = n(() => a.size === o.LARGE ? i.MEDIUM : a.size === o.SMALL ? i.X_SMALL : i.SMALL);
    return (e, b) => (d(), l(m(e.as), {
      class: O(["ds-button", {
        "-ds-outlined": e.variant === t(r).OUTLINED,
        "-ds-text": e.variant === t(r).TEXT,
        "-ds-small": e.size === t(o).SMALL,
        "-ds-large": e.size === t(o).LARGE,
        "-ds-rounded": e.variant !== t(r).TEXT && e.radius === t(S).ROUNDED,
        "-ds-hovered": e.state === t(s).HOVERED,
        "-ds-focused": e.state === t(s).FOCUSED,
        "-ds-loading": e.state === t(s).LOADING,
        "-ds-disabled": e.state === t(s).DISABLED,
        [c.value]: !0,
        "-ds-elevation-x-small": e.elevation === t(I).X_SMALL,
        "-ds-elevation-small": e.elevation === t(I).SMALL
      }]),
      disabled: E.value || void 0,
      "aria-busy": e.state === t(s).LOADING || void 0,
      style: T(
        e.color === t(A).MAGIC ? {
          "--ds-magic-fill": `url(#${e.state === t(s).DISABLED ? t(U) : t(B)})`
        } : void 0
      )
    }, {
      default: M(() => [
        v("span", G, [
          e.iconLeft ? (d(), l(t(L), {
            key: 0,
            class: "ds-button__icon -ds-left",
            icon: e.iconLeft,
            size: D.value
          }, null, 8, ["icon", "size"])) : u("", !0),
          z(e.$slots, "default"),
          e.iconRight ? (d(), l(t(L), {
            key: 1,
            class: "ds-button__icon -ds-right",
            icon: e.iconRight,
            size: D.value
          }, null, 8, ["icon", "size"])) : u("", !0)
        ]),
        e.state === t(s).LOADING ? (d(), l(t(L), {
          key: 0,
          class: "ds-button__loadingIcon",
          icon: t(C).FAD_SPINNER_THIRD,
          size: f.value
        }, null, 8, ["icon", "size"])) : u("", !0)
      ]),
      _: 3
    }, 8, ["class", "disabled", "aria-busy", "style"]));
  }
});
export {
  V as default
};
//# sourceMappingURL=Button.vue.js.map
