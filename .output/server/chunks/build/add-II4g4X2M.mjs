import { a as __nuxt_component_0, _ as _export_sfc } from './server.mjs';
import { defineComponent, resolveComponent, withCtx, createVNode, reactive, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { u as useInventoryStore, I as ItemLocationEnumValues, a as ItemTypeEnumValues } from './item-B2aHqCND.mjs';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'vue-router';
import '@fortawesome/fontawesome-svg-core';
import '@fortawesome/free-solid-svg-icons';
import 'zod';

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ItemForm",
  __ssrInlineRender: true,
  emits: ["submit"],
  setup(__props, { emit: __emit }) {
    const locations = ItemLocationEnumValues;
    const TYPES = ItemTypeEnumValues;
    const form = reactive({ name: "", quantity: 0, location: "", unit: "", date: "", type: "" });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<form${ssrRenderAttrs(_attrs)} data-v-6113ae83><div class="card" data-v-6113ae83><div data-v-6113ae83><label data-v-6113ae83>Name</label><input${ssrRenderAttr("value", form.name)} required data-v-6113ae83></div><div data-v-6113ae83><label data-v-6113ae83>Menge</label><input type="number"${ssrRenderAttr("value", form.quantity)} min="0" required data-v-6113ae83></div><div data-v-6113ae83><label data-v-6113ae83>Ort</label><select required data-v-6113ae83><option disabled value="" data-v-6113ae83${ssrIncludeBooleanAttr(Array.isArray(form.location) ? ssrLooseContain(form.location, "") : ssrLooseEqual(form.location, "")) ? " selected" : ""}>-- wählen --</option><!--[-->`);
      ssrRenderList(unref(locations), (l) => {
        _push(`<option${ssrRenderAttr("value", l)} data-v-6113ae83${ssrIncludeBooleanAttr(Array.isArray(form.location) ? ssrLooseContain(form.location, l) : ssrLooseEqual(form.location, l)) ? " selected" : ""}>${ssrInterpolate(l)}</option>`);
      });
      _push(`<!--]--></select></div><div data-v-6113ae83><label data-v-6113ae83>Einheit (optional)</label><input${ssrRenderAttr("value", form.unit)} data-v-6113ae83></div><div data-v-6113ae83><label data-v-6113ae83>Typ</label><select required data-v-6113ae83><option disabled value="" data-v-6113ae83${ssrIncludeBooleanAttr(Array.isArray(form.type) ? ssrLooseContain(form.type, "") : ssrLooseEqual(form.type, "")) ? " selected" : ""}>-- wählen --</option><!--[-->`);
      ssrRenderList(unref(TYPES), (t) => {
        _push(`<option${ssrRenderAttr("value", t)} data-v-6113ae83${ssrIncludeBooleanAttr(Array.isArray(form.type) ? ssrLooseContain(form.type, t) : ssrLooseEqual(form.type, t)) ? " selected" : ""}>${ssrInterpolate(t)}</option>`);
      });
      _push(`<!--]--></select></div><div data-v-6113ae83><label data-v-6113ae83>Datum (optional)</label><input type="date"${ssrRenderAttr("value", form.date)} data-v-6113ae83></div><hr data-v-6113ae83><div data-v-6113ae83><button type="submit" data-v-6113ae83>`);
      _push(ssrRenderComponent(unref(FontAwesomeIcon), { icon: "plus" }, null, _parent));
      _push(` Hinzufügen</button></div></div></form>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ItemForm.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const ItemForm = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$1, [["__scopeId", "data-v-6113ae83"]]), { __name: "ItemForm" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "add",
  __ssrInlineRender: true,
  setup(__props) {
    const store = useInventoryStore();
    function add(payload) {
      store.addItem(payload);
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_nuxt_link = __nuxt_component_0;
      const _component_FontAwesomeIcon = resolveComponent("FontAwesomeIcon");
      _push(`<main${ssrRenderAttrs(_attrs)}><div><h1>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/",
        "aria-label": "Zurück zur Übersicht"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_FontAwesomeIcon, { icon: "chevron-left" }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_FontAwesomeIcon, { icon: "chevron-left" })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(` Neues Item hinzufügen</h1></div>`);
      _push(ssrRenderComponent(ItemForm, { onSubmit: add }, null, _parent));
      _push(`</main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/add.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=add-II4g4X2M.mjs.map
