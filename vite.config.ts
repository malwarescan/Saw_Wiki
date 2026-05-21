import { defineConfig } from 'vite';

/**
 * Minimal config for Railpack: static wiki builds to `dist/` via `npm run build`.
 * Railpack deploys the Vite outDir — must match scripts/build-static-site.ts output.
 */
export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: false,
  },
});
