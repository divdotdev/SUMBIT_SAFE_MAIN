import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

export default defineConfig(({ mode }) => {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const { PORT = '5001', FRONTEND_PORT = '5173' } = loadEnv(mode, root, ['PORT', 'FRONTEND_PORT']);
  const proxy = { '/api': { target: `http://127.0.0.1:${PORT}` } };
  return {
    plugins: [react()],
    build: { sourcemap: false },
    server: { host: 'localhost', port: Number(FRONTEND_PORT), strictPort: true, proxy },
    preview: { proxy },
  };
});
