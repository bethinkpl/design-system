import s from "./RadioButton.vue2.js";
import { resolveComponent as l, createBlock as i, openBlock as r } from "vue";
import p from "../../../_virtual/_plugin-vue_export-helper.js";
function d(e, o, u, c, m, a) {
  const n = l("selection-control");
  return r(), i(n, {
    size: e.size,
    label: e.label,
    "is-selected": e.isSelected,
    "selected-icon": e.ICONS.FA_DOT_CIRCLE_SOLID,
    "not-selected-icon": e.ICONS.FA_CIRCLE,
    state: e.state,
    "control-type": e.SELECTION_CONTROL_TYPE.RADIO_BUTTON,
    "onUpdate:isSelected": o[0] || (o[0] = (t) => e.$emit("update:is-selected", t)),
    "onInput:focus": o[1] || (o[1] = (t) => e.$emit("input:focus")),
    "onInput:blur": o[2] || (o[2] = (t) => e.$emit("input:blur"))
  }, null, 8, ["size", "label", "is-selected", "selected-icon", "not-selected-icon", "state", "control-type"]);
}
const O = /* @__PURE__ */ p(s, [["render", d]]);
export {
  O as default
};
//# sourceMappingURL=RadioButton.vue.js.map
