<template>
  <div class="item-card">
    <strong>{{ item.name }}</strong>
    <div class="item__quantity">
      {{ item.quantity }}
    </div>
    <div class="item__type">
      {{ item.type }}
    </div>
    <div class="item__location">
      <span>Ort: {{ item.location }}</span>
    </div>
    <div class="meta">
      <span v-if="item.date">Datum: {{ formatDate(item.date) }}</span>
      <span v-if="item.unit">{{ item.unit }}</span>
    </div>
    <button 
      class="use-btn"
      :disabled="item.quantity <= 0" 
      @click="onUse"
    >
      <FontAwesomeIcon icon="utensils" /> 
      Benutzen
    </button>
  </div>
</template>

<script setup lang="ts">
import type { Item } from '../types/item'
defineProps<{ item: Item; onUse: () => void }>()
function formatDate(d?: unknown) {
  if (!d) return ''
  if (d instanceof Date) return d.toISOString().split('T')[0]
  if (typeof d === 'string') {
    // Versuche direktes Parsen; bei einfachem YYYY-MM-DD unverändert zurückgeben
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d
    const parsed = new Date(d)
    return isNaN(parsed.getTime()) ? '' : parsed.toISOString().split('T')[0]
  }
  return ''
}
// Lokaler Import für Typ-Sicherheit (Global Registration existiert zusätzlich)
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
</script>

<style scoped>
.item-card { 
  position: relative;
  border: 1px solid #ccc; 
  padding: 0.75rem; 
  border-radius: 6px; 
  display: flex; 
  flex-direction: column; 
  gap: 0.5rem; 
}
.item__quantity {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  height: 1.5rem;
  width: 1.5rem;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0.25rem;
  font-weight: 700;
  background: var(--color-primary);
  color: #fff;
  border-radius: 50%;
}
.item__type {
  font-size: 0.9rem;
  font-style: italic;
  border-radius: 8px;
  border: 1px solid var(--color-primary);
  padding: 0.1rem 0.5rem;
  width: max-content;
}
.meta { 
  display: flex;  
  justify-content: space-between;
  width: 100%
}
button { 
  display: flex;
  justify-content: center;  
  width: 100%;
}
button:disabled { opacity: 0.5; cursor: not-allowed; }
</style>
