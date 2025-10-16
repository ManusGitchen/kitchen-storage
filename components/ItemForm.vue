<template>
  <form @submit.prevent="submit">
    <div class="card">
      <div>
        <label>Name</label>
        <input v-model="form.name" required />
      </div>
      <div>
        <label>Menge</label>
        <input type="number" v-model.number="form.quantity" min="0" required />
      </div>
      <div>
        <label>Ort</label>
        <select v-model="form.location" required>
          <option disabled value="">-- wählen --</option>
          <option v-for="l in locations" :key="l" :value="l">{{ l }}</option>
        </select>
      </div>
      <div>
        <label>Einheit (optional)</label>
        <input v-model="form.unit" />
      </div>
      <div>
        <label>Typ</label>
        <select v-model="form.type" required>
          <option disabled value="">-- wählen --</option>
          <option v-for="t in TYPES" :key="t" :value="t">{{ t }}</option>
        </select>
      </div>
      <div>
        <label>Datum (optional)</label>
        <input type="date" v-model="form.date" />
      </div>
      <hr />
      <div> 
        <button type="submit"><FontAwesomeIcon icon="plus" /> Hinzufügen</button>
      </div>
    </div>
  </form>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { ItemTypeEnumValues, ItemLocationEnumValues } from '../types/item'
const locations = ItemLocationEnumValues
const TYPES = ItemTypeEnumValues
const emit = defineEmits<{ (e: 'submit', payload: { name: string; quantity: number; location: string; unit?: string; date?: string; type: string }): void }>()
const form = reactive({ name: '', quantity: 0, location: '', unit: '', date: '', type: '' })
function submit() {
  emit('submit', { name: form.name, quantity: form.quantity, location: form.location, unit: form.unit || undefined, date: form.date || undefined, type: form.type })
  form.name = ''
  form.quantity = 0
  form.location = ''
  form.unit = ''
  form.date = ''
  form.type = ''
}
</script>

<style scoped>
form { display: flex; flex-direction: column; gap: 0.75rem; width: 100%; }
label { font-size: 0.8rem; font-weight: 600; }
input { padding: 0.4rem 0.5rem; }
button { padding: 0.5rem 0.75rem; width: 100%; display: flex; justify-content: center; align-items: center; }
hr { border: none; border-top: 1px solid var(--color-border); margin: 0.5rem 0; }
</style>
