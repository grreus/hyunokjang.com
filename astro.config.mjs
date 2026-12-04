import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hyunokjang.com',
  output: 'static',
  // Estate convention: apex canonical, trailing slash always.
  trailingSlash: 'always',
  // English only at launch (owner, 2 December 2026); German under /de/ later.
  // /thank-you/ is a step in the signup flow, not a page for search.
  integrations: [sitemap({ filter: (page) => !page.includes('/thank-you/') })],
});
