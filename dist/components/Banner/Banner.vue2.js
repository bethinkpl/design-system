import { defineComponent as k, mergeModels as m, useModel as D, computed as N, createElementBlock as n, openBlock as t, createElementVNode as d, normalizeClass as C, unref as o, createCommentVNode as i, createVNode as c, createTextVNode as S, toDisplayString as f, renderSlot as p, withCtx as B } from "vue";
import h from "../Buttons/Button/Button.vue.js";
import { BUTTON_SIZES as $, BUTTON_VARIANTS as y, BUTTON_COLORS as F, BUTTON_RADIUSES as L } from "../Buttons/Button/Button.consts.js";
import W from "../Divider/Divider.vue.js";
import { DIVIDER_PROMINENCES as g } from "../Divider/Divider.consts.js";
import R from "../Buttons/IconButton/IconButton.vue.js";
import { ICON_BUTTON_COLORS as I, ICON_BUTTON_SIZES as v } from "../Buttons/IconButton/IconButton.consts.js";
import { BANNER_COLORS as s, BANNER_SIZES as u } from "./Banner.consts.js";
import O from "../Icons/FeatureIcon/FeatureIcon.vue.js";
/* empty css                                    */
import { FEATURE_ICON_COLOR as l, FEATURE_ICON_SIZES as b } from "../Icons/FeatureIcon/FeatureIcon.consts.js";
import { ICONS as A } from "../Icons/Icon/Icon.consts.js";
const V = { class: "ds-banner" }, G = { class: "ds-banner__content" }, P = { class: "ds-banner__header" }, x = {
  key: 0,
  class: "ds-banner__iconWrapper"
}, H = { class: "ds-banner__textWrapper" }, Z = { class: "ds-banner__titleWrapper" }, Y = {
  key: 0,
  class: "ds-banner__iconWrapperSmall"
}, w = {
  key: 0,
  class: "ds-banner__defaultText"
}, X = {
  key: 0,
  class: "ds-banner__rightWrapper"
}, K = {
  key: 0,
  class: "ds-banner__buttonWrapper"
}, j = {
  key: 1,
  class: "ds-banner__rightSlot"
}, q = {
  key: 0,
  class: "ds-banner__expander"
}, J = {
  key: 1,
  class: "ds-banner__close"
}, Q = {
  key: 0,
  class: "ds-banner__expandedContainer"
}, ee = { class: "ds-banner__expandedText" }, Ee = /* @__PURE__ */ k({
  __name: "Banner",
  props: /* @__PURE__ */ m({
    icon: { default: null },
    buttonText: {},
    closable: { type: Boolean, default: !1 },
    title: {},
    isIconHiddenOnMobile: { type: Boolean, default: !1 },
    size: { default: () => u.MEDIUM },
    isTitleWeak: { type: Boolean, default: !1 },
    color: { default: () => s.DEFAULT },
    iconColor: { default: null }
  }, {
    isExpanded: { type: Boolean, default: !1 },
    isExpandedModifiers: {}
  }),
  emits: /* @__PURE__ */ m(["button-clicked", "close"], ["update:isExpanded"]),
  setup(a) {
    const _ = D(a, "isExpanded"), { sizeClass: M, colorClass: U } = z(), T = N(() => a.color === s.DEFAULT && a.iconColor ? a.iconColor : {
      [s.DEFAULT]: l.NEUTRAL,
      [s.NEUTRAL]: l.NEUTRAL,
      [s.PRIMARY]: l.PRIMARY,
      [s.INFO]: l.INFO,
      [s.SUCCESS]: l.SUCCESS,
      [s.WARNING]: l.WARNING,
      [s.FAIL]: l.FAIL,
      [s.DANGER]: l.DANGER,
      [s.ACCENT]: l.ACCENT
    }[a.color]);
    function z() {
      const e = N(() => ({
        [s.NEUTRAL]: "-ds-neutral",
        [s.DEFAULT]: "-ds-default",
        [s.PRIMARY]: "-ds-primary",
        [s.FAIL]: "-ds-fail",
        [s.INFO]: "-ds-info",
        [s.SUCCESS]: "-ds-success",
        [s.WARNING]: "-ds-warning",
        [s.DANGER]: "-ds-danger",
        [s.ACCENT]: "-ds-accent"
      })[a.color]), r = N(() => ({
        [u.SMALL]: "-ds-small",
        [u.MEDIUM]: "-ds-medium"
      })[a.size]);
      return {
        colorClass: e,
        sizeClass: r
      };
    }
    return (e, r) => (t(), n("div", V, [
      d("div", {
        class: C(["ds-banner__inner", [
          o(U),
          o(M),
          {
            "-ds-iconHiddenOnMobile": e.isIconHiddenOnMobile
          }
        ]])
      }, [
        d("div", G, [
          d("div", P, [
            e.icon && e.size === o(u).MEDIUM ? (t(), n("div", x, [
              c(o(O), {
                icon: e.icon,
                color: T.value,
                size: o(b).SMALL
              }, null, 8, ["icon", "color", "size"])
            ])) : i("", !0),
            d("div", H, [
              d("div", Z, [
                d("div", {
                  class: C(["ds-banner__title", { "-ds-titleWeak": e.isTitleWeak }])
                }, [
                  e.icon && e.size === o(u).SMALL ? (t(), n("div", Y, [
                    c(o(O), {
                      icon: e.icon,
                      color: T.value,
                      size: o(b).X_SMALL
                    }, null, 8, ["icon", "color", "size"])
                  ])) : i("", !0),
                  S(" " + f(e.title), 1)
                ], 2),
                e.$slots.defaultText ? (t(), n("div", w, [
                  p(e.$slots, "defaultText", {}, void 0, !0)
                ])) : i("", !0)
              ]),
              e.buttonText || e.$slots.rightSlot ? (t(), n("div", X, [
                e.buttonText ? (t(), n("div", K, [
                  c(o(h), {
                    class: "ds-banner__ctaButton",
                    color: o(F).NEUTRAL,
                    variant: o(y).OUTLINED,
                    size: o($).SMALL,
                    onClick: r[0] || (r[0] = (E) => e.$emit("button-clicked"))
                  }, {
                    default: B(() => [
                      S(f(e.buttonText), 1)
                    ]),
                    _: 1
                  }, 8, ["color", "variant", "size"])
                ])) : i("", !0),
                e.$slots.rightSlot ? (t(), n("div", j, [
                  p(e.$slots, "rightSlot", {}, void 0, !0)
                ])) : i("", !0)
              ])) : i("", !0)
            ])
          ]),
          e.$slots.expandedText ? (t(), n("div", q, [
            c(o(R), {
              size: o(v).SMALL,
              icon: _.value ? o(A).FA_CHEVRON_UP : o(A).FA_CHEVRON_DOWN,
              color: o(I).NEUTRAL,
              radius: o(L).CAPSULE,
              onClick: r[1] || (r[1] = (E) => _.value = !_.value)
            }, null, 8, ["size", "icon", "color", "radius"])
          ])) : i("", !0),
          !e.$slots.expandedText && e.closable ? (t(), n("div", J, [
            c(o(R), {
              size: o(v).SMALL,
              icon: o(A).FA_XMARK,
              color: o(I).NEUTRAL,
              radius: o(L).CAPSULE,
              onClick: r[2] || (r[2] = (E) => e.$emit("close"))
            }, null, 8, ["size", "icon", "color", "radius"])
          ])) : i("", !0)
        ]),
        e.$slots.expandedText && _.value ? (t(), n("div", Q, [
          c(o(W), {
            prominence: o(g).STRONG
          }, null, 8, ["prominence"]),
          d("div", ee, [
            p(e.$slots, "expandedText", {}, void 0, !0)
          ])
        ])) : i("", !0)
      ], 2)
    ]));
  }
});
export {
  Ee as default
};
//# sourceMappingURL=Banner.vue2.js.map
