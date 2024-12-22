import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  resolve: {
    alias: {
      'clonefrancois': path.resolve(__dirname, '../../dist/esm'),
    },
  },
});
