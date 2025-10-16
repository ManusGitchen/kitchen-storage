import { defineEventHandler, createError, type H3Event } from 'h3'
import { useItem } from '../../../repositories/itemsRepo'

export default defineEventHandler(async (event: H3Event) => {
  const idParam = event.context.params?.id
  const id = Number(idParam)
  if (!id || Number.isNaN(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid id' })
  }
  try {
    const updated = useItem(id)
    if (updated.quantity === 0) {
      return { id, deleted: true }
    }
    return updated
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Unknown error'
    throw createError({ statusCode: 400, statusMessage: message })
  }
})
