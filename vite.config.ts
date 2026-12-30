import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: ['index.html', 'system-design.html'],
    },
  },
  server: {
    port: 5173,
    open: false,
  },
});
