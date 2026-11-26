import { SITE_LASTMOD, SITE_URL } from '../config/site';
import { getPublishedPosts, isoDate, postUrl } from './posts';
import { niches } from '../data/templates';
import { replyPages } from '../data/replies';

// Real last-changed dates (2026-11-26: related-links block added to every tools/templates/replies/embed page) so crawlers (and IndexNow) see fresh pages as fresh.
const PAGE_LASTMOD: Record<string, string> = {
  '/tools/': '2026-11-26',
  '/tools/scope-creep-calculator/': '2026-11-26',
  '/embed/': '2026-11-26',
  '/tools/change-order-generator/': '2026-11-26',
  '/tools/client-red-flag-checker/': '2026-11-26',
  '/tools/freelance-rate-calculator/': '2026-11-26',
  '/tools/late-fee-calculator/': '2026-11-26',
  '/tools/scope-roast/': '2026-11-26',
  '/templates/': '2026-11-26',
  '/replies/': '2026-11-26',
  '/scope-setup/': '2026-10-20',
  '/launch/': '2026-11-26',
};

const SKIP = new Set([
  '/404',
  '/sitemap.xml',
  '/embed/scope-creep-calculator/', // noindex iframe widget
]);

function pagePathToLoc(file: string): string | null {
  const rel = file
    .replace(/\\/g, '/')
    .replace(/^.*\/pages\//, '')
    .replace(/\.astro$/, '');
  if (rel.includes('[')) return null;
  if (rel === '404') return null;
  if (rel.endsWith('rss.xml') || rel.endsWith('sitemap.xml')) return null;
  if (rel === 'index') return '/';
  const withoutIndex = rel.replace(/\/index$/, '');
  return `/${withoutIndex}/`;
}

export async function buildSitemapUrls(): Promise<{ loc: string; lastmod: string }[]> {
  const pageFiles = import.meta.glob('../pages/**/*.astro');
  const urls: { loc: string; lastmod: string }[] = [];
  const seen = new Set<string>();

  const published = await getPublishedPosts();

  for (const file of Object.keys(pageFiles)) {
    const path = pagePathToLoc(file);
    if (!path) continue;
    if (SKIP.has(path)) continue;
    if (path === '/blog/' && published.length === 0) continue;
    if (seen.has(path)) continue;
    seen.add(path);
    urls.push({ loc: `${SITE_URL}${path === '/' ? '/' : path}`, lastmod: PAGE_LASTMOD[path] ?? SITE_LASTMOD });
  }

  for (const n of niches) {
    const loc = `${SITE_URL}/templates/${n.slug}/`;
    if (!seen.has(loc)) { seen.add(loc); urls.push({ loc, lastmod: '2026-11-26' }); }
  }

  for (const r of replyPages) {
    const loc = `${SITE_URL}/replies/${r.slug}/`;
    if (!seen.has(loc)) { seen.add(loc); urls.push({ loc, lastmod: '2026-11-26' }); }
  }

  for (const post of published) {
    const loc = `${SITE_URL}${postUrl(post)}`;
    const lastmod = isoDate(post.data.updatedDate ?? post.data.pubDate);
    urls.push({ loc, lastmod });
  }

  urls.sort((a, b) => a.loc.localeCompare(b.loc));
  return urls;
}

export function urlsToXml(urls: { loc: string; lastmod: string }[]): string {
  const body = urls
    .map(
      (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}
