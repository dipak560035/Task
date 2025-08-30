import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'), // absolute path alias
      // Optional: you can add direct alias for components
      '../../components': path.resolve(__dirname, './src/components'),
    },
    extensions: ['.js', '.jsx'], // Vite will resolve these automatically
  },
  server: {
    open: true,
    port: 5173,
  },
});
