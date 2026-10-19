import { buildSitemapUrls, urlsToXml } from '../lib/sitemap';

export const prerender = true;

export async function GET() {
  const urls = await buildSitemapUrls();
  return new Response(urlsToXml(urls), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
