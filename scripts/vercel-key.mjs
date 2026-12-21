import { randomBytes } from 'node:crypto';
import { writeFileSync } from 'node:fs';

// One private signing key per deployment, shared by its function instances.
if (process.env.VERCEL === '1') {
  writeFileSync(new URL('../server/config/demo-key.js', import.meta.url),
    `export default '${randomBytes(32).toString('hex')}';\n`);
}
