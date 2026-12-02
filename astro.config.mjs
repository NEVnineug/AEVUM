// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/config/site-url.mjs';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // Службові сторінки (брошура для PDF) не потрапляють у карту сайту
      filter: (page) => !page.includes('/brochure'),
      i18n: {
        defaultLocale: 'uk',
        locales: { uk: 'uk-UA', en: 'en' },
      },
    }),
  ],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
