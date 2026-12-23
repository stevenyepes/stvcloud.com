import type { APIRoute } from 'astro';
import { languages, homePaths, type Lang } from '../i18n/ui';
import { projectPages } from '../data/projects';

/** One entry per page and language, each listing its translations. */
export const GET: APIRoute = ({ site }) => {
  const langs = Object.keys(languages) as Lang[];
  const entries = [homePaths, ...Object.values(projectPages)].flatMap((paths) => {
    const url = (l: Lang) => new URL(paths[l], site).href;
    const alternates = langs.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${url(l)}"/>`).join('');
    return langs.map((l) => `<url><loc>${url(l)}</loc>${alternates}</url>`);
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries.join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
