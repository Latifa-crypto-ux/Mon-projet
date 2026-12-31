import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        tailleur: resolve(__dirname, 'tailleur/index.html'),
        gateaux: resolve(__dirname, 'gateaux/index.html'),
      },
    },
  },
});
