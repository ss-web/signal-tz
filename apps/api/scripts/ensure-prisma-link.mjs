import fs from 'node:fs';
import path from 'node:path';

const apiRoot = path.resolve(import.meta.dirname, '..');
const clientDir = path.join(apiRoot, 'node_modules', '@prisma', 'client');
const target = path.join(apiRoot, 'node_modules', '.prisma');
const linkPath = path.join(clientDir, '.prisma');

function exists(p) {
  try {
    fs.lstatSync(p);
    return true;
  } catch {
    return false;
  }
}

if (!exists(clientDir)) {
  console.error('[ensure-prisma-link] @prisma/client not installed');
  process.exit(1);
}

if (!exists(target)) {
  console.error(
    '[ensure-prisma-link] node_modules/.prisma missing (run prisma generate first)',
  );
  process.exit(1);
}

if (!exists(linkPath)) {
  // On Windows, "junction" works without admin and is what Prisma expects.
  fs.symlinkSync(target, linkPath, 'junction');
  console.log(
    '[ensure-prisma-link] created junction @prisma/client/.prisma -> node_modules/.prisma',
  );
} else {
  // If it's already there, leave it.
  console.log('[ensure-prisma-link] link exists');
}
