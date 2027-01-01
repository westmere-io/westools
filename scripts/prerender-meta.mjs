/**
 * Post-build static HTML metadata prerenderer.
 * Copies dist/index.html to dist/<route>/index.html with route-specific
 * <title>, <meta name="description">, <link rel="canonical">, and Open Graph tags
 * so search engines and link-preview crawlers get real unique HTML without SSR.
 */
import fs from 'node:fs';
import path from 'node:path';
import { loadRegistry } from './load-registry.mjs';

const { STUDIOS, TOOLS, getCanonicalToolUrl } = await loadRegistry();

const BASE_URL = (process.env.SITE_URL || 'https://www.westmere.tools').replace(/\/+$/, '');
const distDir = path.resolve('dist');
const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

const escAttr = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function injectMeta(html, { title, description, route }) {
  const url = `${BASE_URL}${route}`;
  let out = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escAttr(title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escAttr(description)}" />`
  );
  const headExtra = [
    `<link rel="canonical" href="${escAttr(url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escAttr(title)}" />`,
    `<meta property="og:description" content="${escAttr(description)}" />`,
    `<meta property="og:url" content="${escAttr(url)}" />`,
  ].join('\n    ');
  return out.replace('</head>', `    ${headExtra}\n  </head>`);
}

const pages = [
  { route: '/', title: 'WESTMERE TOOLS — Powerful tools. Simplified workflows.', description: 'Eight focused studios for Image, PDF, AI, Developer, Text, SEO, Business, and Creator workflows in your browser.' },
  { route: '/settings/api-keys', title: 'API Key Settings — WESTMERE TOOLS', description: 'Configure your own Google Gemini or OpenAI API key locally in your browser.' },
  { route: '/about', title: 'About — WESTMERE TOOLS', description: 'Learn about WESTMERE TOOLS and our browser-first architecture.' },
  { route: '/privacy', title: 'Privacy Policy — WESTMERE TOOLS', description: 'On-device processing, storage keys, and every named external service.' },
  { route: '/terms', title: 'Terms of Use — WESTMERE TOOLS', description: 'Terms and conditions for using WESTMERE TOOLS.' },
  { route: '/contact', title: 'Contact — WESTMERE TOOLS', description: 'Get in touch with WESTMERE TOOLS.' },
  ...STUDIOS.map((s) => ({
    route: s.route,
    title: `${s.name} — WESTMERE TOOLS`,
    description: s.description,
  })),
  ...TOOLS.map((t) => ({
    route: getCanonicalToolUrl(t),
    title: t.metaTitle || `${t.name} — WESTMERE TOOLS`,
    description: t.metaDescription || t.shortDesc,
  })),
];

let count = 0;
for (const pg of pages) {
  const html = injectMeta(template, pg);
  if (pg.route === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
  } else {
    const outDir = path.join(distDir, pg.route.replace(/^\/+/, ''));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  }
  count++;
}

console.log(`Prerendered metadata HTML for ${count} routes in dist/`);
