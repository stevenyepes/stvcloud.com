import type { APIRoute } from 'astro';
import { languages, homePath, type Lang } from '../i18n/ui';

/** One entry per language, each listing its translations. */
export const GET: APIRoute = ({ site }) => {
  const langs = Object.keys(languages) as Lang[];
  const url = (l: Lang) => new URL(homePath(l), site).href;
  const alternates = langs.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${url(l)}"/>`).join('');
  const entries = langs.map((l) => `<url><loc>${url(l)}</loc>${alternates}</url>`).join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
