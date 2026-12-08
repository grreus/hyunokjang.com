import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import RENAMED from './src/data/renamed-lessons.json' with { type: 'json' };

export default defineConfig({
  site: 'https://hyunokjang.com',
  output: 'static',
  // Estate convention: apex canonical, trailing slash always.
  trailingSlash: 'always',
  // English only at launch (owner, 2 December 2026); German under /de/ later.
  // /thank-you/ is a step in the signup flow, not a page for search.
  // Lessons renamed on 8 December 2026 (no Hangul in addresses): a redirect
  // page at each old address, so the old links work even before the nginx
  // 301s from deploy/nginx/old-addresses.conf are pasted; after that nginx
  // answers first and these pages are never reached.
  redirects: Object.fromEntries(Object.entries(RENAMED.renamed).map(([from, to]) => [`/lesson/${from}/`, `/lesson/${to}/`])),
  integrations: [sitemap({ filter: (page) => !page.includes('/thank-you/') })],
});
