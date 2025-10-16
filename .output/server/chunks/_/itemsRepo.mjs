import { join } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { z } from 'zod';

const db = new Database('./data/database.sqlite');
let inMemoryMode = false;
function desiredMode() {
  return (process.env.KITCHEN_STORAGE_MODE || "sqlite").toLowerCase();
}
function isInMemory() {
  return inMemoryMode;
}
function getDb() {
  if (inMemoryMode) return null;
  if (db) return db;
  if (desiredMode() === "memory") {
    inMemoryMode = true;
    return null;
  }
  try {
    const Database = require("better-sqlite3");
    const dbPath = resolveDbPath();
    db = new Database(dbPath);
    initialize(db);
    return db;
  } catch (e) {
    console.warn("[DB] SQLite native Modul nicht verf\xFCgbar, wechsle zu In-Memory:", e.message);
    inMemoryMode = true;
    return null;
  }
}
function resolveDbPath() {
  const custom = process.env.KITCHEN_STORAGE_DB_PATH;
  if (custom) return custom;
  const dataDir = join(process.cwd(), "data");
  if (!existsSync(dataDir)) mkdirSync(dataDir);
  return join(dataDir, "kitchen-storage.db");
}
function initialize(database) {
  database.prepare(`CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    location TEXT NOT NULL,
    unit TEXT,
    createdAt TEXT NOT NULL,
    date TEXT,
    type TEXT NOT NULL DEFAULT ''
  )`).run();
  try {
    const info = database.prepare("PRAGMA table_info(items)").all();
    const hasDate = info.some((c) => c.name === "date");
    const hasType = info.some((c) => c.name === "type");
    if (!hasDate) {
      database.prepare("ALTER TABLE items ADD COLUMN date TEXT").run();
    }
    if (!hasType) {
      database.prepare("ALTER TABLE items ADD COLUMN type TEXT NOT NULL DEFAULT ''").run();
    }
  } catch (e) {
    console.warn("[DB] Pr\xFCfen/Erweitern der date-Spalte fehlgeschlagen:", e.message);
  }
}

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
  "Gem\xFCse",
  "Getr\xE4nk",
  "Marmelade",
  "Obst",
  "Salat",
  "So\xDFe",
  "Suppe",
  "Sonstiges"
];
const ItemLocationEnumValues = [
  "Kammer T\xFCr oben",
  "Kammer T\xFCr unten",
  "Kammer hinten",
  "Tresenschrank 1 (oben)",
  "Tresenschrank 2",
  "Tresenschrank 3",
  "Tresenschrank 4 (unten)",
  "Kommode",
  "Highboard, linke T\xFCr"
];
const CreateItemSchema = ItemSchema.omit({ id: true, createdAt: true }).extend({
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

const memoryItems = [];
function listItems() {
  const db = getDb();
  if (isInMemory()) {
    return [...memoryItems].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
  const rows = db.prepare("SELECT * FROM items ORDER BY createdAt DESC").all();
  return rows.map((r) => {
    var _a;
    return {
      id: r.id,
      name: r.name,
      quantity: r.quantity,
      location: r.location,
      unit: (_a = r.unit) != null ? _a : void 0,
      createdAt: new Date(r.createdAt),
      date: r.date ? new Date(r.date) : void 0,
      type: r.type || ""
    };
  });
}
function createItem(data) {
  var _a;
  const parsed = CreateItemSchema.parse(data);
  const userDate = parsed.date ? parsed.date instanceof Date ? parsed.date : new Date(parsed.date) : void 0;
  const db = getDb();
  const createdAt = /* @__PURE__ */ new Date();
  if (isInMemory()) {
    const mem = { id: memoryItems.length + 1, ...parsed, date: userDate, createdAt };
    memoryItems.push(mem);
    return mem;
  }
  const stmt = db.prepare("INSERT INTO items (name, quantity, location, unit, createdAt, date, type) VALUES (?, ?, ?, ?, ?, ?, ?)");
  const info = stmt.run(parsed.name, parsed.quantity, parsed.location, (_a = parsed.unit) != null ? _a : null, createdAt.toISOString(), userDate ? userDate.toISOString() : null, parsed.type);
  return { id: Number(info.lastInsertRowid), ...parsed, date: userDate, createdAt };
}
function useItem(id) {
  var _a, _b;
  const db = getDb();
  if (isInMemory()) {
    const existing2 = memoryItems.find((i) => i.id === id);
    if (!existing2) throw new Error("Item not found");
    if (existing2.quantity <= 0) throw new Error("Quantity already zero");
    existing2.quantity -= 1;
    if (existing2.quantity === 0) {
      const idx = memoryItems.findIndex((i) => i.id === id);
      if (idx !== -1) memoryItems.splice(idx, 1);
    }
    return existing2;
  }
  const existing = db.prepare("SELECT * FROM items WHERE id = ?").get(id);
  if (!existing) throw new Error("Item not found");
  if (existing.quantity <= 0) throw new Error("Quantity already zero");
  const newQty = existing.quantity - 1;
  if (newQty === 0) {
    db.prepare("DELETE FROM items WHERE id = ?").run(id);
    return {
      id: existing.id,
      name: existing.name,
      quantity: 0,
      location: existing.location,
      unit: (_a = existing.unit) != null ? _a : void 0,
      createdAt: new Date(existing.createdAt),
      date: existing.date ? new Date(existing.date) : void 0,
      type: existing.type || ""
    };
  } else {
    db.prepare("UPDATE items SET quantity = ? WHERE id = ?").run(newQty, id);
    return {
      id: existing.id,
      name: existing.name,
      quantity: newQty,
      location: existing.location,
      unit: (_b = existing.unit) != null ? _b : void 0,
      createdAt: new Date(existing.createdAt),
      date: existing.date ? new Date(existing.date) : void 0,
      type: existing.type || ""
    };
  }
}

export { CreateItemSchema as C, createItem as c, listItems as l, useItem as u };
//# sourceMappingURL=itemsRepo.mjs.map
