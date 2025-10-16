import { createItem } from '../repositories/itemsRepo'
import { readBody, defineEventHandler, type H3Event } from 'h3'
import { CreateItemSchema } from '../../types/item'

export default defineEventHandler(async (event: H3Event) => {
  const raw = await readBody(event)
  // Validierung & Umwandlung des optionalen date Feldes
  const parsed = CreateItemSchema.parse(raw)
  const normalized = { ...parsed, date: parsed.date ? (parsed.date instanceof Date ? parsed.date : new Date(parsed.date)) : undefined }
  const item = createItem(normalized)
  return item
})
