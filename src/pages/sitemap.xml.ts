import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const SITE = 'https://rbenhassine.com';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog')).filter((post) => !post.data.draft);

  const staticRoutes = [
    '/',
    '/services',
    '/work',
    '/for-agencies',
    '/about',
    '/contact',
    '/cv',
    '/blog',
    '/case-study-1.html',
    '/case-study-2.html',
    '/case-study-3.html',
    '/case-study-checkout-reliability.html',
  ];

  const urls = [
    ...staticRoutes.map((path) => `${SITE}${path}`),
    ...posts.map((post) => `${SITE}/blog/${post.slug}`),
  ];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((url) => `  <url><loc>${url}</loc></url>`),
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
