import k from "./Modal.vue2.js";
import { resolveComponent as m, createBlock as d, openBlock as o, Teleport as p, createElementVNode as a, mergeProps as _, withModifiers as f, normalizeClass as i, renderSlot as S, createVNode as B, createElementBlock as s, createCommentVNode as r, toDisplayString as n, withCtx as c, createTextVNode as T } from "vue";
/* empty css           */
import I from "../../../_virtual/_plugin-vue_export-helper.js";
const O = { class: "ds-modal__rightActions" }, C = { class: "ds-modal__scrollableWrapper" }, b = ["src"], v = {
  key: 0,
  class: "ds-modal__header"
}, A = {
  key: 1,
  class: "ds-modal__headerSubtitle"
}, E = {
  key: 1,
  class: "ds-modal__slotContent"
}, N = {
  key: 0,
  class: "ds-modal__footerCtaSecondary"
}, L = {
  key: 0,
  class: "ds-modal__checkbox"
}, g = {
  for: "ds-modal__checkboxInput",
  class: "ds-modal__checkboxLabel"
}, U = {
  key: 1,
  class: "ds-modal__footerCtaPrimary"
};
function $(e, t, R, D, F, M) {
  const y = m("wnl-icon-button"), h = m("feature-icon"), u = m("wnl-button");
  return o(), d(p, { to: "body" }, [
    a("div", _({ class: "ds-modal" }, e.$attrs, {
      onClick: t[5] || (t[5] = f((l) => e.$emit("close-modal"), ["self"]))
    }), [
      a("div", {
        class: i(["ds-modal__wrapper", {
          "-ds-small": e.size === e.MODAL_SIZES.SMALL,
          "-ds-isFullHeight": e.isFullHeight
        }])
      }, [
        a("div", O, [
          S(e.$slots, "rightActions", {}, void 0, !0),
          B(y, {
            "touchable-deprecated": "",
            icon: e.ICONS.FA_XMARK,
            size: e.ICON_SIZES.SMALL,
            elevation: e.BUTTON_ELEVATIONS.X_SMALL,
            color: e.ICON_BUTTON_COLORS.NEUTRAL_WEAK,
            "data-test-selector": "ds-modal__closeButton",
            onClick: t[0] || (t[0] = f((l) => e.$emit("close-modal"), ["stop"]))
          }, null, 8, ["icon", "size", "elevation", "color"])
        ]),
        a("div", C, [
          e.headerImage ? (o(), s("img", {
            key: 0,
            class: "ds-modal__image",
            src: e.headerImage,
            alt: ""
          }, null, 8, b)) : r("", !0),
          a("div", {
            class: i(["ds-modal__content", { "-ds-centered": e.contentCentered }])
          }, [
            e.headerTitle ? (o(), s("div", v, [
              e.headerFeatureIcon ? (o(), d(h, {
                key: 0,
                class: "ds-modal__headerFeatureIcon",
                color: e.calcHeaderFeatureIconColor,
                icon: e.headerFeatureIcon,
                size: e.FEATURE_ICON_SIZES.X_LARGE,
                "double-background": ""
              }, null, 8, ["color", "icon", "size"])) : r("", !0),
              a("h4", {
                class: i(["ds-modal__headerTitle", {
                  "-ds-small": e.headerTitleSize === e.MODAL_HEADER_TITLE_SIZES.SMALL
                }])
              }, n(e.headerTitle), 3),
              e.headerSubtitle ? (o(), s("h5", A, n(e.headerSubtitle), 1)) : r("", !0)
            ])) : r("", !0),
            e.$slots.default ? (o(), s("div", E, [
              S(e.$slots, "default", {}, void 0, !0)
            ])) : r("", !0),
            a("div", {
              class: i(["ds-modal__footerWrapper", { "-ds-stickyFooter": e.isFooterSticky }])
            }, [
              e.displayFooter ? (o(), s("div", {
                key: 0,
                class: i(["ds-modal__footer", {
                  "-ds-singleColumn": e.calcSingleColumn,
                  "-ds-horizontal": e.footerLayout === e.MODAL_FOOTER_LAYOUTS.HORIZONTAL
                }])
              }, [
                e.footerTertiaryButtonText || e.footerCheckboxText ? (o(), s("div", N, [
                  e.footerCheckboxText ? (o(), s("div", L, [
                    a("input", {
                      id: "ds-modal__checkboxInput",
                      type: "checkbox",
                      checked: !1,
                      onChange: t[1] || (t[1] = (l) => e.$emit(
                        "checkbox-change",
                        l.target.checked
                      ))
                    }, null, 32),
                    a("label", g, n(e.footerCheckboxText), 1)
                  ])) : r("", !0),
                  e.footerTertiaryButtonText ? (o(), d(u, {
                    key: 1,
                    variant: e.BUTTON_VARIANTS.TEXT,
                    color: e.BUTTON_COLORS.NEUTRAL,
                    radius: e.BUTTON_RADIUSES.ROUNDED,
                    "icon-left": e.footerTertiaryButtonIcon,
                    state: e.footerTertiaryButtonState,
                    class: "ds-modal__tertiaryButton",
                    onClick: t[2] || (t[2] = (l) => e.$emit("tertiary-button-click"))
                  }, {
                    default: c(() => [
                      T(n(e.footerTertiaryButtonText), 1)
                    ]),
                    _: 1
                  }, 8, ["variant", "color", "radius", "icon-left", "state"])) : r("", !0)
                ])) : r("", !0),
                e.footerSecondaryButtonText || e.footerPrimaryButtonText ? (o(), s("div", U, [
                  e.footerSecondaryButtonText ? (o(), d(u, {
                    key: 0,
                    variant: e.BUTTON_VARIANTS.OUTLINED,
                    color: e.calcFooterSecondaryButtonColor,
                    radius: e.BUTTON_RADIUSES.ROUNDED,
                    "icon-right": e.footerSecondaryButtonIcon,
                    state: e.footerSecondaryButtonState,
                    onClick: t[3] || (t[3] = (l) => e.$emit("secondary-button-click"))
                  }, {
                    default: c(() => [
                      T(n(e.footerSecondaryButtonText), 1)
                    ]),
                    _: 1
                  }, 8, ["variant", "color", "radius", "icon-right", "state"])) : r("", !0),
                  e.footerPrimaryButtonText ? (o(), d(u, {
                    key: 1,
                    color: e.calcFooterPrimaryButtonColor,
                    radius: e.BUTTON_RADIUSES.ROUNDED,
                    "icon-right": e.footerPrimaryButtonIcon,
                    state: e.footerPrimaryButtonState,
                    onClick: t[4] || (t[4] = (l) => e.$emit("primary-button-click"))
                  }, {
                    default: c(() => [
                      T(n(e.footerPrimaryButtonText), 1)
                    ]),
                    _: 1
                  }, 8, ["color", "radius", "icon-right", "state"])) : r("", !0)
                ])) : r("", !0)
              ], 2)) : r("", !0)
            ], 2)
          ], 2)
        ])
      ], 2)
    ], 16)
  ]);
}
const H = /* @__PURE__ */ I(k, [["render", $], ["__scopeId", "data-v-f8a9904b"]]);
export {
  H as default
};
//# sourceMappingURL=Modal.vue.js.map
