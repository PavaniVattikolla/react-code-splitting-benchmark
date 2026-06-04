import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist/nosplit',
    rollupOptions: {
      input: path.resolve(__dirname, 'index.nosplit.html'),
      output: {
        entryFileNames: 'assets/index.[hash].js',
        chunkFileNames: 'assets/index.[hash].js',
        assetFileNames: 'assets/[name].[hash].[ext]',
        manualChunks: () => 'index'
      }
    }
  }
});
