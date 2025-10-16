import { c as defineEventHandler, e as createError } from '../../../../_/nitro.mjs';
import { u as useItem } from '../../../../_/itemsRepo.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'path';
import 'fs';
import 'zod';

const use_post = defineEventHandler(async (event) => {
  var _a;
  const idParam = (_a = event.context.params) == null ? void 0 : _a.id;
  const id = Number(idParam);
  if (!id || Number.isNaN(id)) {
    throw createError({ statusCode: 400, statusMessage: "Invalid id" });
  }
  try {
    const updated = useItem(id);
    if (updated.quantity === 0) {
      return { id, deleted: true };
    }
    return updated;
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    throw createError({ statusCode: 400, statusMessage: message });
  }
});

export { use_post as default };
//# sourceMappingURL=use.post.mjs.map
