import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'dist', // This is what you will load into Chrome
    rollupOptions: {
      input: {
        popup: 'popup.html',
        // If you have a background script, add it here:
        // background: 'src/background.js', 
      },
      output: {
        entryFileNames: `assets/[name].js`,
      }
    }
  }
});