import { defineStore } from 'pinia'
import { $fetch } from 'ofetch'
import type { Item } from '../types/item'

interface State {
  items: Item[]
  loading: boolean
  error: string | null
}

export const useInventoryStore = defineStore('inventory', {
  state: (): State => ({ items: [], loading: false, error: null }),
  actions: {
    async fetchItems() {
      this.loading = true
      try {
        const data = await $fetch<Item[]>('/api/items')
        this.items = data.map(i => ({
          ...i,
          date: i.date instanceof Date ? i.date : (typeof i.date === 'string' && i.date ? new Date(/^\d{4}-\d{2}-\d{2}$/.test(i.date) ? i.date + 'T00:00:00Z' : i.date) : undefined),
          type: i.type || ''
        }))
        this.error = null
      } catch (e: unknown) {
        this.error = e instanceof Error ? e.message : 'Unbekannter Fehler'
      } finally {
        this.loading = false
      }
    },
    async addItem(payload: { name: string; quantity: number; location: string; unit?: string; date?: string; type: string }) {
      const item = await $fetch<Item>('/api/items', { method: 'POST', body: payload })
      const normalized = {
        ...item,
        date: item.date instanceof Date ? item.date : (typeof item.date === 'string' && item.date ? new Date(/^\d{4}-\d{2}-\d{2}$/.test(item.date) ? item.date + 'T00:00:00Z' : item.date) : undefined),
        type: item.type || payload.type
      }
      this.items.unshift(normalized)
    },
    async useItem(id: number) {
      const index = this.items.findIndex(i => i.id === id)
      if (index === -1) return
      const original = this.items[index]
      if (original.quantity <= 0) return
      // Optimistic update
      this.items[index].quantity -= 1
      try {
        const updated = await $fetch<Item | { id: number; deleted: true }>(`/api/items/${id}/use`, { method: 'POST', body: {} })
        if ('deleted' in updated) {
          // Entfernen
          this.items.splice(index, 1)
        } else {
          this.items[index] = updated
        }
      } catch (e: unknown) {
        this.items[index] = original
      }
    }
  }
})
