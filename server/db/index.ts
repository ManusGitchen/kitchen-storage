import { join, dirname } from 'path'
import { existsSync, mkdirSync } from 'fs'
import { createRequire } from 'module'

// Nitro baut den Server als ESM-Bundle, dort existiert kein globales require().
// createRequire stellt es explizit bereit, damit das native Modul auch im
// Produktions-Build geladen werden kann.
const nodeRequire = createRequire(import.meta.url)

let db: any | null = null
let inMemoryMode = false

function desiredMode() {
  return (process.env.KITCHEN_STORAGE_MODE || 'sqlite').toLowerCase()
}

export function isInMemory() {
  return inMemoryMode
}

export function getDb() {
  if (inMemoryMode) return null
  if (db) return db
  if (desiredMode() === 'memory') {
    inMemoryMode = true
    return null
  }
  try {
    const Database = nodeRequire('better-sqlite3')
    const dbPath = resolveDbPath()
    db = new Database(dbPath)
    initialize(db)
    return db
  } catch (e) {
    console.warn('[DB] SQLite native Modul nicht verfügbar, wechsle zu In-Memory:', (e as Error).message)
    inMemoryMode = true
    return null
  }
}

function resolveDbPath() {
  const custom = process.env.KITCHEN_STORAGE_DB_PATH
  if (custom) {
    // Zielordner anlegen, falls er (z.B. bei frischem Docker-Volume) fehlt
    const customDir = dirname(custom)
    if (!existsSync(customDir)) mkdirSync(customDir, { recursive: true })
    return custom
  }
  const dataDir = join(process.cwd(), 'data')
  if (!existsSync(dataDir)) mkdirSync(dataDir)
  return join(dataDir, 'kitchen-storage.db')
}

function initialize(database: any) {
  database.prepare(`CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    location TEXT NOT NULL,
    unit TEXT,
    createdAt TEXT NOT NULL,
    date TEXT,
    type TEXT NOT NULL DEFAULT ''
  )`).run()
  // Migration fallback: falls Spalte 'date' noch nicht existiert
  try {
    const info = database.prepare("PRAGMA table_info(items)").all() as { name: string }[]
    const hasDate = info.some(c => c.name === 'date')
    const hasType = info.some(c => c.name === 'type')
    if (!hasDate) {
      database.prepare('ALTER TABLE items ADD COLUMN date TEXT').run()
    }
    if (!hasType) {
      database.prepare("ALTER TABLE items ADD COLUMN type TEXT NOT NULL DEFAULT ''").run()
    }
  } catch (e) {
    console.warn('[DB] Prüfen/Erweitern der date-Spalte fehlgeschlagen:', (e as Error).message)
  }
}
