import { defineConfig } from 'vite';

/** Railpack reads outDir to locate the static bundle (actual build uses vite.spa.config.ts). */
export default defineConfig({
  build: {
    outDir: 'dist',
  },
});
