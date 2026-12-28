import { defineComponent as u, createBlock as c, openBlock as i, unref as e, withCtx as o, createVNode as a, createElementBlock as d, Fragment as N, renderList as k, createTextVNode as y, toDisplayString as A } from "vue";
import D from "../../Buttons/Button/Button.vue.js";
import { BUTTON_VARIANTS as L } from "../../Buttons/Button/Button.consts.js";
import { ICONS as n } from "../../Icons/Icon/Icon.consts.js";
import g from "../../Dropdown/Dropdown.vue.js";
/* empty css                           */
import { DROPDOWN_ALIGNS as C } from "../../Dropdown/Dropdown.consts.js";
import F from "../../SelectList/SelectList.vue.js";
import S from "../../SelectList/SelectListItem/SelectListItem.vue.js";
import { useLegacyI18n as T } from "../../../composables/useLegacyI18n.js";
const $ = /* @__PURE__ */ u({
  __name: "StatsFiltersDropdown",
  props: {
    filterItems: { default: () => [] },
    selectedFilterKey: { default: null }
  },
  emits: ["select"],
  setup(O, { emit: m }) {
    const f = m, { t: p } = T(), _ = (t, s) => {
      f("select", t.key), s();
    };
    return (t, s) => (i(), c(e(g), {
      align: e(C).END
    }, {
      reference: o(({ isOpen: l }) => [
        a(e(D), {
          "icon-left": e(n).FA_CHART_COLUMN,
          "icon-right": l ? e(n).FA_ANGLE_UP : e(n).FA_ANGLE_DOWN,
          variant: e(L).TEXT
        }, {
          default: o(() => [
            y(A(e(p)("ds.statsLayout.filtersDropdown.title")), 1)
          ]),
          _: 2
        }, 1032, ["icon-left", "icon-right", "variant"])
      ]),
      default: o(({ close: l }) => [
        a(F, null, {
          default: o(() => [
            (i(!0), d(N, null, k(t.filterItems, (r) => (i(), c(S, {
              key: r.key,
              label: r.label,
              "is-selected": r.key === t.selectedFilterKey,
              onClick: (E) => _(r, l)
            }, null, 8, ["label", "is-selected", "onClick"]))), 128))
          ]),
          _: 2
        }, 1024)
      ]),
      _: 1
    }, 8, ["align"]));
  }
});
export {
  $ as default
};
//# sourceMappingURL=StatsFiltersDropdown.vue.js.map
