// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Canonical URLs, OG tags and the sitemap use `site`.
// Use the public custom domain for production metadata and allow explicit overrides.
const site =
  process.env.SITE_URL ||
  (process.env.VERCEL && 'https://aylabasha.com') ||
  'http://localhost:4321';

export default defineConfig({
  site,
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
  },
});
