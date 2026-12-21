// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// Pages are prerendered. Only src/pages/api/quote.ts opts out (prerender = false),
// which is why the Node adapter (standalone, for Railway) is needed.
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://www.thebfsupply.com',
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  trailingSlash: 'always',
  build: { format: 'directory' },
  server: { host: true },
});
