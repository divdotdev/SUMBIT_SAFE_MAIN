import deploymentKey from '../../server/config/demo-key.js';
import { randomBytes } from 'node:crypto';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createApp } from '../../server/app.js';
import { getConfig } from '../../server/config/index.js';
import { Store } from '../../server/services/store.js';
import { seed } from '../../server/seed/data.js';

async function initialize() {
  const config = getConfig();
  config.uploadDir = path.join(tmpdir(), 'submitsafe-uploads');
  if (config.appMode === 'MOCK' && config.jwtSecret.includes('dummy-jwt')) {
    config.jwtSecret = deploymentKey || randomBytes(32).toString('hex');
  }
  const store = new Store(config);
  await store.connect();
  if (config.appMode === 'MOCK') await seed(store);
  const app = createApp({ config, store });
  app.set('trust proxy', 1);
  return app;
}

let ready;
export default async function handler(req, res) {
  ready ??= initialize().catch(error => {
    ready = undefined;
    throw error;
  });
  const app = await ready;
  // Vercel adds the rewrite capture to the query. Keep strict API validation.
  const url = new URL(req.url, 'http://localhost');
  url.searchParams.delete('path');
  req.url = url.pathname + url.search;
  if (req.query) delete req.query.path;
  return app(req, res);
}
