import { z } from 'zod'

// Persisted Item (id & createdAt vorhanden)
export const ItemSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1),
  quantity: z.number().int().nonnegative(),
  location: z.string().min(1),
  unit: z.string().min(1).optional(),
  createdAt: z.date(),
  date: z.date().optional(), // Benutzerdefiniertes Datum (z.B. Ablaufdatum oder Einkaufsdatum)
  type: z.string().min(1) // einfache Validierung, Auswahl erfolgt über Select
})

export type Item = z.infer<typeof ItemSchema>

// Payload zum Erstellen (ohne id/createdAt)
// Für Create erlauben wir ein optionales date Feld als ISO String -> wird später zu Date geparst
export const ItemTypeEnumValues = [
  'Brotaufstrich',
  'Essig',
  'Fleisch',
  'Kompott',
  'Gemüse',
  'Getränk',
  'Marmelade',
  'Obst',
  'Salat',
  'Soße',
  'Suppe',
  'Sonstiges'
] as const
export const ItemLocationEnumValues = [
  'Kammer Tür oben',
  'Kammer Tür unten',
  'Kammer hinten',
  'Tresenschrank 1 (oben)',
  'Tresenschrank 2',
  'Tresenschrank 3',
  'Tresenschrank 4 (unten)',
  'Kommode',
  'Highboard, linke Tür',
] as const
export const CreateItemSchema = ItemSchema.omit({ id: true, createdAt: true }).extend({
  // Akzeptiere HTML Date Input (YYYY-MM-DD) zusätzlich zur vollständigen ISO datetime
  date: z.union([
    z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(), // plain date
    z.string().datetime().optional(),
    z.date().optional()
  ]).optional(),
  type: z.enum(ItemTypeEnumValues),
  location: z.enum(ItemLocationEnumValues)
})
export type CreateItemInput = z.infer<typeof CreateItemSchema>
