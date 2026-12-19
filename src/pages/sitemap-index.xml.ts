import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async ({ site, url }) => {
  const origin = (site ?? url).toString().replace(/\/+$/, '');
  const posts = await getCollection('posts');

  let latestDate = '';
  for (const post of posts) {
    const iso = post.data.pubDate.toISOString().slice(0, 10);
    if (iso > latestDate) latestDate = iso;
  }

  const lastmodTag = latestDate ? `\n    <lastmod>${escapeXml(latestDate)}</lastmod>` : '';

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${escapeXml(origin)}/sitemap-0.xml</loc>${lastmodTag}
  </sitemap>
</sitemapindex>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
