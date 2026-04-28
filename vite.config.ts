import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@domain': path.resolve(__dirname, './src/domain'),
      '@data': path.resolve(__dirname, './src/data'),
      '@presentation': path.resolve(__dirname, './src/presentation'),
      '@main': path.resolve(__dirname, './src/main'),
      '@infra': path.resolve(__dirname, './src/infra'),
      '@shared': path.resolve(__dirname, './src/shared'),
    },
  },
});
