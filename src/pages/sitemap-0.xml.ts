import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { enrichPosts } from '../lib/notes';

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
  const posts = enrichPosts(await getCollection('posts'));

  const staticRoutes = [
    '/',
    '/chapters/',
    '/syllabus/',
    '/mock-test/',
    '/about/',
    '/contact/',
    '/privacy-policy/',
    '/dmca/',
    '/disclaimer/',
  ];

  const staticEntries = staticRoutes.map(
    (route) => `  <url>
    <loc>${escapeXml(`${origin}${route}`)}</loc>
  </url>`
  );

  const postEntries = posts.map((post) => {
    const loc = `${origin}/post/${encodeURIComponent(post.slug)}/`;
    const lastmod = post.entry.data.pubDate.toISOString().slice(0, 10);
    return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${escapeXml(lastmod)}</lastmod>
  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticEntries, ...postEntries].join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
