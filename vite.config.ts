import path from 'path';
import { defineConfig } from 'vite';  // loadEnv tidak perlu lagi
import react from '@vitejs/plugin-react';

export default defineConfig({
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    }
  }
  // define: {} ← HAPUS SELURUH BAGIAN INI
});