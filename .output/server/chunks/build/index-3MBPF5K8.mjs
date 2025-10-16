import { _ as _export_sfc, a as __nuxt_component_0 } from './server.mjs';
import { defineComponent, withAsyncContext, ref, computed, unref, withCtx, createVNode, mergeProps, useSSRContext } from 'vue';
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
  __name: "ItemCard",
  __ssrInlineRender: true,
  props: {
    item: {},
    onUse: { type: Function }
  },
  setup(__props) {
    function formatDate(d) {
      if (!d) return "";
      if (d instanceof Date) return d.toISOString().split("T")[0];
      if (typeof d === "string") {
        if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
        const parsed = new Date(d);
        return isNaN(parsed.getTime()) ? "" : parsed.toISOString().split("T")[0];
      }
      return "";
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "item-card" }, _attrs))} data-v-f2492406><strong data-v-f2492406>${ssrInterpolate(__props.item.name)}</strong><div class="item__quantity" data-v-f2492406>${ssrInterpolate(__props.item.quantity)}</div><div class="item__type" data-v-f2492406>${ssrInterpolate(__props.item.type)}</div><div class="item__location" data-v-f2492406><span data-v-f2492406>Ort: ${ssrInterpolate(__props.item.location)}</span></div><div class="meta" data-v-f2492406>`);
      if (__props.item.date) {
        _push(`<span data-v-f2492406>Datum: ${ssrInterpolate(formatDate(__props.item.date))}</span>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.item.unit) {
        _push(`<span data-v-f2492406>${ssrInterpolate(__props.item.unit)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><button class="use-btn"${ssrIncludeBooleanAttr(__props.item.quantity <= 0) ? " disabled" : ""} data-v-f2492406>`);
      _push(ssrRenderComponent(unref(FontAwesomeIcon), { icon: "utensils" }, null, _parent));
      _push(` Benutzen </button></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ItemCard.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const ItemCard = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$1, [["__scopeId", "data-v-f2492406"]]), { __name: "ItemCard" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const store = useInventoryStore();
    if (store.items.length === 0) {
      [__temp, __restore] = withAsyncContext(() => store.fetchItems()), await __temp, __restore();
    }
    const search = ref("");
    const year = ref("");
    const location = ref("");
    const type = ref("");
    const types = ItemTypeEnumValues;
    const locations = ItemLocationEnumValues;
    const years = computed(() => {
      const set = /* @__PURE__ */ new Set();
      for (const it of store.items) {
        if (it.date instanceof Date) set.add(it.date.getFullYear().toString());
      }
      return Array.from(set).sort((a, b) => Number(b) - Number(a));
    });
    const filteredItems = computed(() => {
      return store.items.filter((it) => {
        if (search.value) {
          const s = search.value.toLowerCase();
          if (!it.name.toLowerCase().includes(s)) return false;
        }
        if (year.value) {
          if (!it.date || !(it.date instanceof Date)) return false;
          const y = it.date.getFullYear().toString();
          if (y !== year.value) return false;
        }
        if (location.value) {
          if (it.location !== location.value) return false;
        }
        if (type.value) {
          if (it.type !== type.value) return false;
        }
        return true;
      });
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_nuxt_link = __nuxt_component_0;
      _push(`<main${ssrRenderAttrs(_attrs)} data-v-f5ae0720><h1 data-v-f5ae0720>Kitchen Storage</h1>`);
      if (unref(store).items.length === 0 && !unref(store).loading) {
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/add",
          class: "add-btn",
          "aria-label": "Neues Item hinzufügen"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(unref(FontAwesomeIcon), { icon: "plus" }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(unref(FontAwesomeIcon), { icon: "plus" })
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      if (unref(store).loading) {
        _push(`<div data-v-f5ae0720> Lade... </div>`);
      } else {
        _push(`<div data-v-f5ae0720>`);
        if (unref(store).items.length > 0) {
          _push(`<div class="filters" data-v-f5ae0720><input${ssrRenderAttr("value", search.value)} placeholder="Suche Name…" data-v-f5ae0720><select data-v-f5ae0720><option value="" data-v-f5ae0720${ssrIncludeBooleanAttr(Array.isArray(year.value) ? ssrLooseContain(year.value, "") : ssrLooseEqual(year.value, "")) ? " selected" : ""}> Jahr </option><!--[-->`);
          ssrRenderList(years.value, (y) => {
            _push(`<option${ssrRenderAttr("value", y)} data-v-f5ae0720${ssrIncludeBooleanAttr(Array.isArray(year.value) ? ssrLooseContain(year.value, y) : ssrLooseEqual(year.value, y)) ? " selected" : ""}>${ssrInterpolate(y)}</option>`);
          });
          _push(`<!--]--></select><select data-v-f5ae0720><option value="" data-v-f5ae0720${ssrIncludeBooleanAttr(Array.isArray(location.value) ? ssrLooseContain(location.value, "") : ssrLooseEqual(location.value, "")) ? " selected" : ""}> Ort </option><!--[-->`);
          ssrRenderList(unref(locations), (l) => {
            _push(`<option${ssrRenderAttr("value", l)} data-v-f5ae0720${ssrIncludeBooleanAttr(Array.isArray(location.value) ? ssrLooseContain(location.value, l) : ssrLooseEqual(location.value, l)) ? " selected" : ""}>${ssrInterpolate(l)}</option>`);
          });
          _push(`<!--]--></select><select data-v-f5ae0720><option value="" data-v-f5ae0720${ssrIncludeBooleanAttr(Array.isArray(type.value) ? ssrLooseContain(type.value, "") : ssrLooseEqual(type.value, "")) ? " selected" : ""}> Typ </option><!--[-->`);
          ssrRenderList(unref(types), (t) => {
            _push(`<option${ssrRenderAttr("value", t)} data-v-f5ae0720${ssrIncludeBooleanAttr(Array.isArray(type.value) ? ssrLooseContain(type.value, t) : ssrLooseEqual(type.value, t)) ? " selected" : ""}>${ssrInterpolate(t)}</option>`);
          });
          _push(`<!--]--></select></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="grid" data-v-f5ae0720><!--[-->`);
        ssrRenderList(filteredItems.value, (it) => {
          _push(ssrRenderComponent(ItemCard, {
            key: it.id,
            item: it,
            "on-use": () => unref(store).useItem(it.id)
          }, null, _parent));
        });
        _push(`<!--]--></div></div>`);
      }
      _push(`</main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f5ae0720"]]);

export { index as default };
//# sourceMappingURL=index-3MBPF5K8.mjs.map
