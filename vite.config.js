import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rolldownOptions: { input: { app: 'index.html', guide: 'guide.html' } }
  },
  server: {
    proxy: {
      '/api': 'http://127.0.0.1:4174'
    }
  }
});
