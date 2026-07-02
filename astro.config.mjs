import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rainjacy.github.io',
  base: '/tenghao.github.io',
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