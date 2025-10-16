import { d as defineStore } from './server.mjs';
import { $ as $fetch } from '../_/nitro.mjs';
import { z } from 'zod';

const useInventoryStore = defineStore("inventory", {
  state: () => ({ items: [], loading: false, error: null }),
  actions: {
    async fetchItems() {
      this.loading = true;
      try {
        const data = await $fetch("/api/items");
        this.items = data.map((i) => ({
          ...i,
          date: i.date instanceof Date ? i.date : typeof i.date === "string" && i.date ? new Date(/^\d{4}-\d{2}-\d{2}$/.test(i.date) ? i.date + "T00:00:00Z" : i.date) : void 0,
          type: i.type || ""
        }));
        this.error = null;
      } catch (e) {
        this.error = e instanceof Error ? e.message : "Unbekannter Fehler";
      } finally {
        this.loading = false;
      }
    },
    async addItem(payload) {
      const item = await $fetch("/api/items", { method: "POST", body: payload });
      const normalized = {
        ...item,
        date: item.date instanceof Date ? item.date : typeof item.date === "string" && item.date ? new Date(/^\d{4}-\d{2}-\d{2}$/.test(item.date) ? item.date + "T00:00:00Z" : item.date) : void 0,
        type: item.type || payload.type
      };
      this.items.unshift(normalized);
    },
    async useItem(id) {
      const index = this.items.findIndex((i) => i.id === id);
      if (index === -1) return;
      const original = this.items[index];
      if (original.quantity <= 0) return;
      this.items[index].quantity -= 1;
      try {
        const updated = await $fetch(`/api/items/${id}/use`, { method: "POST", body: {} });
        if ("deleted" in updated) {
          this.items.splice(index, 1);
        } else {
          this.items[index] = updated;
        }
      } catch (e) {
        this.items[index] = original;
      }
    }
  }
});
const ItemSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1),
  quantity: z.number().int().nonnegative(),
  location: z.string().min(1),
  unit: z.string().min(1).optional(),
  createdAt: z.date(),
  date: z.date().optional(),
  // Benutzerdefiniertes Datum (z.B. Ablaufdatum oder Einkaufsdatum)
  type: z.string().min(1)
  // einfache Validierung, Auswahl erfolgt über Select
});
const ItemTypeEnumValues = [
  "Brotaufstrich",
  "Essig",
  "Fleisch",
  "Kompott",
  "Gemüse",
  "Getränk",
  "Marmelade",
  "Obst",
  "Salat",
  "Soße",
  "Suppe",
  "Sonstiges"
];
const ItemLocationEnumValues = [
  "Kammer Tür oben",
  "Kammer Tür unten",
  "Kammer hinten",
  "Tresenschrank 1 (oben)",
  "Tresenschrank 2",
  "Tresenschrank 3",
  "Tresenschrank 4 (unten)",
  "Kommode",
  "Highboard, linke Tür"
];
ItemSchema.omit({ id: true, createdAt: true }).extend({
  // Akzeptiere HTML Date Input (YYYY-MM-DD) zusätzlich zur vollständigen ISO datetime
  date: z.union([
    z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    // plain date
    z.string().datetime().optional(),
    z.date().optional()
  ]).optional(),
  type: z.enum(ItemTypeEnumValues),
  location: z.enum(ItemLocationEnumValues)
});

export { ItemLocationEnumValues as I, ItemTypeEnumValues as a, useInventoryStore as u };
//# sourceMappingURL=item-B2aHqCND.mjs.map
