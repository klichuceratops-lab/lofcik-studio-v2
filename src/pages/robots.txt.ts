import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../config/site';

export const GET: APIRoute = (context) => {
  const allowIndexing = import.meta.env.PUBLIC_ALLOW_INDEXING === 'true';

  if (allowIndexing) {
    const site = context.site || new URL(SITE_CONFIG.url);
    const sitemapUrl = new URL('sitemap-index.xml', site).toString();
    const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;
    return new Response(body, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  const body = `# Wersja testowa — blokada indeksowania\nUser-agent: *\nDisallow: /\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
