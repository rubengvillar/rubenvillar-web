import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindVite from '@tailwindcss/vite';
import adapter from '@astrojs/cloudflare';

export default defineConfig({
  output: 'server',
  adapter: adapter(),
  trailingSlash: 'always',
  integrations: [
    react(),
    sitemap(),
  ],
  vite: {
    plugins: [
      tailwindVite(),
    ],
  },
  site: 'https://rubenvillar.online',
  base: '/',
});