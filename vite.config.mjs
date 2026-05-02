import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
import svgr from '@svgr/rollup';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  server: {
    port: 3000,
    host: '0.0.0.0'
  },
  build: {
    outDir: 'build'
  },
  publicDir: 'public',
  plugins: [react(), tsconfigPaths(), svgr(), tailwindcss()]//eslint()
});
