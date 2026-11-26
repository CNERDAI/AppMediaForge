import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

export default defineConfig({
  plugins: [react()],
  // Keep asset URLs relative to the app's directory.
  base: './',
  css: {
    postcss: {
      plugins: [
        tailwindcss({ content: ['./index.html', './App.tsx', './components/**/*.tsx'] }),
        autoprefixer()
      ]
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});
