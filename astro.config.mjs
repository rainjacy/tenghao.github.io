import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tenghao.github.io',
  base: '/',
  output: 'static',
  build: {
    format: 'directory'
  },
  vite: {
    build: {
      cssCodeSplit: false
    }
  }
});
