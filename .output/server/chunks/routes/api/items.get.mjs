import { l as listItems } from '../../_/itemsRepo.mjs';
import { c as defineEventHandler } from '../../_/nitro.mjs';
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

const items_get = defineEventHandler(() => listItems());

export { items_get as default };
//# sourceMappingURL=items.get.mjs.map
