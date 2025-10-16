<template>
  <main>
    <div>
      <h1><nuxt-link to="/" aria-label="Zurück zur Übersicht">
        <FontAwesomeIcon icon="chevron-left" />
      </nuxt-link> Neues Item hinzufügen</h1>
    </div>
    <ItemForm @submit="add" />
  </main>
</template>

<script setup lang="ts">
import { useInventoryStore } from '../stores/inventory'
import ItemForm from '../components/ItemForm.vue'
const store = useInventoryStore()
  function add(payload: { name: string; quantity: number; location: string; unit?: string; date?: string; type: string }) {
    store.addItem(payload)
}
</script>
