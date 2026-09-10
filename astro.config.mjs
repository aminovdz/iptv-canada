import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://iptvcanada.online',
  output: 'static',
  redirects: {
    '/landing-v2': '/sports',
    '/landing-v3': '/cord-cutting'
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
