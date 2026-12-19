import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';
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

  const items = posts
    .map((post) => {
      const link = `${origin}/post/${encodeURIComponent(post.slug)}/`;
      const pubDate = post.entry.data.pubDate.toUTCString();
      return `    <item>
      <title>${escapeXml(post.entry.data.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${escapeXml(pubDate)}</pubDate>
      <category>${escapeXml(post.entry.data.topic)}</category>
      <description>${escapeXml(post.entry.data.description)}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE.rssTitle)}</title>
    <link>${escapeXml(origin)}/</link>
    <atom:link href="${escapeXml(origin)}/rss.xml" rel="self" type="application/rss+xml" />
    <description>${escapeXml(SITE.rssDescription)}</description>
    <language>en-us</language>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
