import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://iptvcanada.online',
  trailingSlash: 'always',
  output: 'static',
  redirects: {
    '/landing-v2': '/sports/',
    '/landing-v3': '/cord-cutting/'
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/landing-v2') &&
        !page.includes('/landing-v3') &&
        !page.includes('/404')
    })
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
