<template>
  <main>
    <h1>Kitchen Storage</h1>
    <nuxt-link
      v-if="store.items.length === 0 && !store.loading"
      to="/add"
      class="add-btn"
      aria-label="Neues Item hinzufügen"
    >
      <FontAwesomeIcon icon="plus" />
    </nuxt-link>

    <div
      v-if="store.loading"
    >
      Lade...
    </div>

    <div v-else>
      <div
        v-if="store.items.length > 0"
        class="filters"
      >
        <input
          v-model="search"
          placeholder="Suche Name…"
        >

        <select
          v-model="year"
        >
          <option value="">
            Jahr
          </option>
          <option
            v-for="y in years"
            :key="y"
            :value="y"
          >
            {{ y }}
          </option>
        </select>

        <select
          v-model="location"
        >
          <option value="">
            Ort
          </option>
          <option
            v-for="l in locations"
            :key="l"
            :value="l"
          >
            {{ l }}
          </option>
        </select>

        <select
          v-model="type"
        >
          <option value="">
            Typ
          </option>
          <option
            v-for="t in types"
            :key="t"
            :value="t"
          >
            {{ t }}
          </option>
        </select>
      </div>

      <div class="grid">
        <ItemCard
          v-for="it in filteredItems"
          :key="it.id"
          :item="it"
          :on-use="() => store.useItem(it.id!)"
        />
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { useInventoryStore } from '../stores/inventory'
import ItemCard from '../components/ItemCard.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { ItemTypeEnumValues, ItemLocationEnumValues } from '../types/item'
import { computed, ref } from 'vue'
const store = useInventoryStore()
// Nur auf dem Server fetchen; der State wird via Pinia hydration an den Client übergeben.
if (import.meta.server && store.items.length === 0) {
  await store.fetchItems()
}
// Fallback: Sollte der State leer sein (z.B. CSR Navigierung), Client-seitig nachladen.
if (import.meta.client && store.items.length === 0) {
  store.fetchItems()
}

const search = ref('')
const year = ref('')
const location = ref('')
const type = ref('')
const types = ItemTypeEnumValues
const locations = ItemLocationEnumValues
const years = computed(() => {
  const set = new Set<string>()
  for (const it of store.items) {
    if (it.date instanceof Date) set.add(it.date.getFullYear().toString())
  }
  return Array.from(set).sort((a,b)=>Number(b)-Number(a))
})
const filteredItems = computed(() => {
  return store.items.filter(it => {
    if (search.value) {
      const s = search.value.toLowerCase()
      if (!it.name.toLowerCase().includes(s)) return false
    }
    if (year.value) {
      // Filter basiert jetzt auf dem optionalen item.date statt createdAt
      if (!it.date || !(it.date instanceof Date)) return false
      const y = it.date.getFullYear().toString()
      if (y !== year.value) return false
    }
    if (location.value) {
      if (it.location !== location.value) return false
    }
    if (type.value) {
      if (it.type !== type.value) return false
    }
    return true
  })
})
</script>

<style scoped>
/* Mobile-first: single column */
.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin-top: 1rem;
}

/* Tablet: two columns */
@media (min-width: 640px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop: three columns */
@media (min-width: 1024px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.add-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--color-primary);
  color: #fff;
  text-decoration: none;
  font-size: 1.25rem;
}
.add-btn:hover { background: var(--color-primary-hover); }
.filters { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.75rem; margin-bottom: 0.75rem; }
.filters select { flex: 1 1 140px; min-width: 140px; }
.filters input { width: 100%; }
</style>
