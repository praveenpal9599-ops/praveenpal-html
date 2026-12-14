import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// base './' + single-file output lets dist/index.html open directly from disk (file://):
// browsers block external module scripts and lazy chunks on file://, so JS, CSS and fonts are inlined.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  build: { target: 'es2022' },
});
