import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'rename-html-output',
      writeBundle() {
        const htmlPath = path.resolve(__dirname, 'dist/components/index.components.html');
        const newHtmlPath = path.resolve(__dirname, 'dist/components/index.html');
        if (fs.existsSync(htmlPath)) {
          fs.renameSync(htmlPath, newHtmlPath);
        }
      }
    }
  ],
  build: {
    outDir: 'dist/components',
    rollupOptions: {
      input: path.resolve(__dirname, 'index.components.html'),
      output: {
        entryFileNames: 'assets/[name].[hash].js',
        chunkFileNames: 'assets/[name].[hash].js',
        assetFileNames: 'assets/[name].[hash].[ext]'
      }
    }
  }
});
