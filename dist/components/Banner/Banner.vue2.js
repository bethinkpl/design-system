import { defineComponent as k, mergeModels as C, useModel as D, computed as p, createElementBlock as n, openBlock as t, createElementVNode as a, normalizeClass as A, unref as o, createCommentVNode as i, createVNode as c, createTextVNode as S, toDisplayString as f, renderSlot as N, withCtx as B } from "vue";
import h from "../Buttons/Button/Button.vue.js";
import { BUTTON_SIZES as y, BUTTON_TYPES as $, BUTTON_COLORS as F, BUTTON_RADIUSES as L } from "../Buttons/Button/Button.consts.js";
import W from "../Divider/Divider.vue.js";
import { DIVIDER_PROMINENCES as g } from "../Divider/Divider.consts.js";
import R from "../Buttons/IconButton/IconButton.vue.js";
import { ICON_BUTTON_COLORS as I, ICON_BUTTON_SIZES as O } from "../Buttons/IconButton/IconButton.consts.js";
import { BANNER_COLORS as s, BANNER_SIZES as u } from "./Banner.consts.js";
import b from "../Icons/FeatureIcon/FeatureIcon.vue.js";
/* empty css                                    */
import { FEATURE_ICON_COLOR as l, FEATURE_ICON_SIZES as v } from "../Icons/FeatureIcon/FeatureIcon.consts.js";
import { ICONS as T } from "../Icons/Icon/Icon.consts.js";
const P = { class: "ds-banner" }, G = { class: "ds-banner__content" }, V = { class: "ds-banner__header" }, x = {
  key: 0,
  class: "ds-banner__iconWrapper"
}, H = { class: "ds-banner__textWrapper" }, Y = { class: "ds-banner__titleWrapper" }, Z = {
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
  props: /* @__PURE__ */ C({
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
  emits: /* @__PURE__ */ C(["button-clicked", "close"], ["update:isExpanded"]),
  setup(d) {
    const _ = D(d, "isExpanded"), { sizeClass: M, colorClass: U } = z(), m = p(() => d.color === s.DEFAULT && d.iconColor ? d.iconColor : {
      [s.DEFAULT]: l.NEUTRAL,
      [s.NEUTRAL]: l.NEUTRAL,
      [s.PRIMARY]: l.PRIMARY,
      [s.INFO]: l.INFO,
      [s.SUCCESS]: l.SUCCESS,
      [s.WARNING]: l.WARNING,
      [s.FAIL]: l.FAIL,
      [s.DANGER]: l.DANGER,
      [s.ACCENT]: l.ACCENT
    }[d.color]);
    function z() {
      const e = p(() => ({
        [s.NEUTRAL]: "-ds-neutral",
        [s.DEFAULT]: "-ds-default",
        [s.PRIMARY]: "-ds-primary",
        [s.FAIL]: "-ds-fail",
        [s.INFO]: "-ds-info",
        [s.SUCCESS]: "-ds-success",
        [s.WARNING]: "-ds-warning",
        [s.DANGER]: "-ds-danger",
        [s.ACCENT]: "-ds-accent"
      })[d.color]), r = p(() => ({
        [u.SMALL]: "-ds-small",
        [u.MEDIUM]: "-ds-medium"
      })[d.size]);
      return {
        colorClass: e,
        sizeClass: r
      };
    }
    return (e, r) => (t(), n("div", P, [
      a("div", {
        class: A(["ds-banner__inner", [
          o(U),
          o(M),
          {
            "-ds-iconHiddenOnMobile": e.isIconHiddenOnMobile
          }
        ]])
      }, [
        a("div", G, [
          a("div", V, [
            e.icon && e.size === o(u).MEDIUM ? (t(), n("div", x, [
              c(o(b), {
                icon: e.icon,
                color: m.value,
                size: o(v).SMALL
              }, null, 8, ["icon", "color", "size"])
            ])) : i("", !0),
            a("div", H, [
              a("div", Y, [
                a("div", {
                  class: A(["ds-banner__title", { "-ds-titleWeak": e.isTitleWeak }])
                }, [
                  e.icon && e.size === o(u).SMALL ? (t(), n("div", Z, [
                    c(o(b), {
                      icon: e.icon,
                      color: m.value,
                      size: o(v).X_SMALL
                    }, null, 8, ["icon", "color", "size"])
                  ])) : i("", !0),
                  S(" " + f(e.title), 1)
                ], 2),
                e.$slots.defaultText ? (t(), n("div", w, [
                  N(e.$slots, "defaultText", {}, void 0, !0)
                ])) : i("", !0)
              ]),
              e.buttonText || e.$slots.rightSlot ? (t(), n("div", X, [
                e.buttonText ? (t(), n("div", K, [
                  c(o(h), {
                    class: "ds-banner__ctaButton",
                    color: o(F).NEUTRAL,
                    type: o($).OUTLINED,
                    size: o(y).SMALL,
                    onClick: r[0] || (r[0] = (E) => e.$emit("button-clicked"))
                  }, {
                    default: B(() => [
                      S(f(e.buttonText), 1)
                    ]),
                    _: 1
                  }, 8, ["color", "type", "size"])
                ])) : i("", !0),
                e.$slots.rightSlot ? (t(), n("div", j, [
                  N(e.$slots, "rightSlot", {}, void 0, !0)
                ])) : i("", !0)
              ])) : i("", !0)
            ])
          ]),
          e.$slots.expandedText ? (t(), n("div", q, [
            c(o(R), {
              size: o(O).SMALL,
              icon: _.value ? o(T).FA_CHEVRON_UP : o(T).FA_CHEVRON_DOWN,
              color: o(I).NEUTRAL,
              radius: o(L).CAPSULE,
              onClick: r[1] || (r[1] = (E) => _.value = !_.value)
            }, null, 8, ["size", "icon", "color", "radius"])
          ])) : i("", !0),
          !e.$slots.expandedText && e.closable ? (t(), n("div", J, [
            c(o(R), {
              size: o(O).SMALL,
              icon: o(T).FA_XMARK,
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
          a("div", ee, [
            N(e.$slots, "expandedText", {}, void 0, !0)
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
