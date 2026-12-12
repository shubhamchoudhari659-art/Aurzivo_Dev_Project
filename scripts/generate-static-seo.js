import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {createServer, loadEnv} from 'vite';
import {isComingSoonEnabled} from '../src/data/comingSoon.js';
import {insightPosts} from '../src/data/insights.js';
import {COMING_SOON_PAGE, getDocumentTitle, SEO_PAGES, SOCIAL_IMAGE} from '../src/data/seoPages.js';
import {normalizeSitePath, SITE_URL} from '../src/data/site.js';
import {buildStructuredData} from '../src/data/structuredData.js';

const root = process.cwd();
const outputDirectory = resolve(root, 'dist');
const template = await readFile(resolve(outputDirectory, 'index.html'), 'utf8');
const buildEnv = loadEnv('production', root, '');

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function setMeta(html, attribute, name, content) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`<meta\\b(?=[^>]*\\b${attribute}=["']${escapedName}["'])[^>]*>`, 'i');
  if (!content) return html.replace(pattern, '');

  const tag = `<meta ${attribute}="${escapeHtml(name)}" content="${escapeHtml(content)}" />`;
  return pattern.test(html)
    ? html.replace(pattern, tag)
    : html.replace('</head>', `    ${tag}\n  </head>`);
}

function setCanonical(html, url) {
  const pattern = /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i;
  const tag = `<link rel="canonical" href="${escapeHtml(url)}" />`;
  return pattern.test(html)
    ? html.replace(pattern, tag)
    : html.replace('</head>', `    ${tag}\n  </head>`);
}

function setStructuredData(html, metadata) {
  const pattern = /<script\b(?=[^>]*\bid=["']aurzivo-structured-data["'])[^>]*>[\s\S]*?<\/script>/i;
  const structuredData = buildStructuredData(metadata);
  if (!structuredData) return html.replace(pattern, '');

  const json = JSON.stringify(structuredData).replace(/</g, '\\u003c');
  const tag = `<script id="aurzivo-structured-data" type="application/ld+json">${json}</script>`;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

function renderPage(metadata) {
  const {title, description, path, type = 'website', noindex = false} = metadata;
  const pageTitle = getDocumentTitle(title);
  const routePath = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`;
  const pageUrl = `${SITE_URL}${normalizeSitePath(routePath)}`;
  const pageContent = renderedPages.get(routePath);
  if (pageContent === undefined) throw new Error(`Missing prerendered content for ${routePath}.`);
  let html = template.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(pageTitle)}</title>`);

  html = html.replace(/<div id="root">\s*<\/div>/i, `<div id="root">${pageContent}</div>`);
  html = setMeta(html, 'name', 'description', description);
  html = setMeta(html, 'name', 'robots', noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large');
  html = setMeta(html, 'property', 'og:site_name', 'AURZIVO');
  html = setMeta(html, 'property', 'og:type', type);
  html = setMeta(html, 'property', 'og:title', pageTitle);
  html = setMeta(html, 'property', 'og:description', description);
  html = setMeta(html, 'property', 'og:url', pageUrl);
  html = setMeta(html, 'property', 'og:image', SOCIAL_IMAGE);
  html = setMeta(html, 'property', 'og:image:alt', 'AURZIVO digital, creative and energy solutions');
  html = setMeta(html, 'property', 'og:locale', 'en_IN');
  html = setMeta(html, 'name', 'twitter:card', 'summary_large_image');
  html = setMeta(html, 'name', 'twitter:title', pageTitle);
  html = setMeta(html, 'name', 'twitter:description', description);
  html = setMeta(html, 'name', 'twitter:image', SOCIAL_IMAGE);
  html = setMeta(html, 'name', 'google-site-verification', buildEnv.VITE_GOOGLE_SITE_VERIFICATION?.trim());
  html = setStructuredData(html, metadata);
  if (noindex) {
    html = html.replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i, '');
  } else {
    html = setCanonical(html, pageUrl);
  }
  return html;
}

const pages = [
  ...Object.values(SEO_PAGES).filter((page) => !page.noindex && page.path !== '/'),
  isComingSoonEnabled(buildEnv.VITE_COMING_SOON) ? COMING_SOON_PAGE : SEO_PAGES.home,
  ...insightPosts.map((post) => ({
    title: post.title,
    description: post.description,
    path: `/insights/${post.slug}`,
    type: 'article',
    schemaType: 'article',
    articleSection: post.category,
  })),
];

const homePage = pages.find(({path}) => path === '/');
const prerenderPages = [...pages, SEO_PAGES.notFound];
const viteServer = await createServer({
  mode: 'production',
  ssr: {resolve: {externalConditions: ['node', 'module-sync']}},
  server: {middlewareMode: true},
  appType: 'custom',
});
const renderedPages = new Map();
try {
  const {render} = await viteServer.ssrLoadModule('/src/entry-server.jsx');
  for (const page of prerenderPages) {
    renderedPages.set(page.path, render(page.path));
  }
} finally {
  await viteServer.close();
}

await writeFile(resolve(outputDirectory, 'index.html'), renderPage(homePage), 'utf8');

for (const page of pages.filter(({path}) => path !== '/')) {
  const segments = page.path.split('/').filter(Boolean);
  const pageDirectory = resolve(outputDirectory, ...segments);
  await mkdir(pageDirectory, {recursive: true});
  await writeFile(resolve(pageDirectory, 'index.html'), renderPage(page), 'utf8');
}

const cloudflareRedirects = pages
  .filter(({path}) => path !== '/')
  .map(({path}) => `${path} ${path}/index.html 200`)
  .join('\n');
await writeFile(resolve(outputDirectory, '_redirects'), `${cloudflareRedirects}\n`, 'utf8');

await writeFile(resolve(outputDirectory, '404.html'), renderPage(SEO_PAGES.notFound), 'utf8');

console.log(`Generated static SEO documents for ${pages.length} routes and a noindex 404 page.`);
