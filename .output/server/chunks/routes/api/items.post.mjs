import { C as CreateItemSchema, c as createItem } from '../../_/itemsRepo.mjs';
import { c as defineEventHandler, r as readBody } from '../../_/nitro.mjs';
import 'path';
import 'fs';
import 'zod';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

const items_post = defineEventHandler(async (event) => {
  const raw = await readBody(event);
  const parsed = CreateItemSchema.parse(raw);
  const normalized = { ...parsed, date: parsed.date ? parsed.date instanceof Date ? parsed.date : new Date(parsed.date) : void 0 };
  const item = createItem(normalized);
  return item;
});

export { items_post as default };
//# sourceMappingURL=items.post.mjs.map
