// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://stvcloud.com',
  // Keeps en/404.astro as en/404.html, the file Cloudflare serves for misses under /en/.
  build: { format: 'preserve' },
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
});
