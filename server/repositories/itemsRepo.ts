import { getDb, isInMemory } from '../db'
import type { Item, CreateItemInput } from '../../types/item'
import { ItemSchema, CreateItemSchema } from '../../types/item'

interface DBItem {
  id: number
  name: string
  quantity: number
  location: string
  unit: string | null
  createdAt: string
  date: string | null
  type: string | null
}

// In-Memory Fallback Storage (nur aktiv wenn native SQLite nicht verfügbar oder explizit KITCHEN_STORAGE_MODE=memory gesetzt)
const memoryItems: Item[] = []

export function listItems(): Item[] {
  const db = getDb()
  if (isInMemory()) {
    // Neueste zuerst wie SQL ORDER BY createdAt DESC
    return [...memoryItems].sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime())
  }
  const rows = db.prepare('SELECT * FROM items ORDER BY createdAt DESC').all() as DBItem[]
  return rows.map(r => ({
    id: r.id,
    name: r.name,
    quantity: r.quantity,
    location: r.location,
    unit: r.unit ?? undefined,
    createdAt: new Date(r.createdAt),
    date: r.date ? new Date(r.date) : undefined,
    type: r.type || ''
  }))
}

export function createItem(data: CreateItemInput): Item {
  const parsed = CreateItemSchema.parse(data)
  const userDate = parsed.date ? (parsed.date instanceof Date ? parsed.date : new Date(parsed.date)) : undefined
  const db = getDb()
  const createdAt = new Date()
  if (isInMemory()) {
    const mem: Item = { id: memoryItems.length + 1, ...parsed, date: userDate, createdAt }
    memoryItems.push(mem)
    return mem
  }
  const stmt = db.prepare('INSERT INTO items (name, quantity, location, unit, createdAt, date, type) VALUES (?, ?, ?, ?, ?, ?, ?)')
  const info = stmt.run(parsed.name, parsed.quantity, parsed.location, parsed.unit ?? null, createdAt.toISOString(), userDate ? userDate.toISOString() : null, parsed.type)
  return { id: Number(info.lastInsertRowid), ...parsed, date: userDate, createdAt }
}

export function useItem(id: number): Item {
  const db = getDb()
  if (isInMemory()) {
    const existing = memoryItems.find(i => i.id === id)
    if (!existing) throw new Error('Item not found')
    if (existing.quantity <= 0) throw new Error('Quantity already zero')
    existing.quantity -= 1
    if (existing.quantity === 0) {
      const idx = memoryItems.findIndex(i => i.id === id)
      if (idx !== -1) memoryItems.splice(idx, 1)
      // Signal Löschung durch Rückgabe eines Platzhalter-Objekts mit quantity 0 oder besser null -> ändern wir Signatur unten
    }
    return existing
  }
  const existing = db.prepare('SELECT * FROM items WHERE id = ?').get(id) as DBItem | undefined
  if (!existing) throw new Error('Item not found')
  if (existing.quantity <= 0) throw new Error('Quantity already zero')
  const newQty = existing.quantity - 1
  if (newQty === 0) {
    db.prepare('DELETE FROM items WHERE id = ?').run(id)
    // Wir geben ein spezielles Objekt mit quantity 0 zurück um API eindeutig zu machen
    return {
      id: existing.id,
      name: existing.name,
      quantity: 0,
      location: existing.location,
      unit: existing.unit ?? undefined,
      createdAt: new Date(existing.createdAt),
      date: existing.date ? new Date(existing.date) : undefined,
      type: existing.type || ''
    }
  } else {
    db.prepare('UPDATE items SET quantity = ? WHERE id = ?').run(newQty, id)
    return {
      id: existing.id,
      name: existing.name,
      quantity: newQty,
      location: existing.location,
      unit: existing.unit ?? undefined,
      createdAt: new Date(existing.createdAt),
      date: existing.date ? new Date(existing.date) : undefined,
      type: existing.type || ''
    }
  }
}
