import { listItems } from '../repositories/itemsRepo'
import { defineEventHandler } from 'h3'

export default defineEventHandler(() => listItems())
