import type { APIRoute } from 'astro';

import { localizePath, withBase } from '../i18n';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(withBase('/sitemap-index.xml'), site).href;
  const brochureUk = localizePath('/brochure', 'uk');
  const brochureEn = localizePath('/brochure', 'en');
  return new Response(`User-agent: *\nAllow: /\nDisallow: ${brochureUk}\nDisallow: ${brochureEn}\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
