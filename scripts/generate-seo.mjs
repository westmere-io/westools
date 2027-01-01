import fs from 'node:fs';
import path from 'node:path';
import { loadRegistry } from './load-registry.mjs';

const { STUDIOS, TOOLS, getCanonicalToolUrl } = await loadRegistry();

const BASE_URL = (process.env.SITE_URL || 'https://westmere.tools').replace(/\/+$/, '');
const TODAY = new Date().toISOString().slice(0, 10);

const staticRoutes = [
  '/',
  '/settings/api-keys',
  '/about',
  '/privacy',
  '/terms',
  '/contact',
];

const urls = [
  ...staticRoutes,
  ...STUDIOS.map((s) => s.route),
  ...TOOLS.map((t) => getCanonicalToolUrl(t)),
];

const uniqueUrls = [...new Set(urls)];

const xmlEscape = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniqueUrls
  .map(
    (u) => `  <url>
    <loc>${xmlEscape(`${BASE_URL}${u}`)}</loc>
    <lastmod>${TODAY}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${BASE_URL}/sitemap.xml
`;

const pubDir = path.resolve('public');
fs.mkdirSync(pubDir, { recursive: true });
fs.writeFileSync(path.join(pubDir, 'sitemap.xml'), sitemap, 'utf8');
fs.writeFileSync(path.join(pubDir, 'robots.txt'), robots, 'utf8');

console.log(`Generated public/sitemap.xml (${uniqueUrls.length} URLs) and public/robots.txt`);
