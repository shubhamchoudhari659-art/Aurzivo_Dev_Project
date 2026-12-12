import assert from 'node:assert/strict';
import {readFile, readdir} from 'node:fs/promises';
import {resolve, relative} from 'node:path';
import {insightPosts} from '../src/data/insights.js';
import {SEO_PAGES, getDocumentTitle} from '../src/data/seoPages.js';
import {normalizeSitePath, SITE_URL} from '../src/data/site.js';

const root = process.cwd();
const outputDirectory = resolve(root, 'dist');
const indexablePages = [
  ...Object.values(SEO_PAGES).filter(({noindex, path}) => !noindex && path !== '/'),
  SEO_PAGES.home,
  ...insightPosts.map((post) => ({
    title: post.title,
    description: post.description,
    path: `/insights/${post.slug}`,
    schemaType: 'article',
  })),
];

function extractTagContent(html, pattern, contentAttribute = 'content') {
  const tag = html.match(pattern)?.[0];
  if (!tag) return null;
  return tag.match(new RegExp(`\\b${contentAttribute}=["']([^"']*)["']`, 'i'))?.[1] ?? null;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function getSchema(html) {
  const scripts = [...html.matchAll(/<script\b(?=[^>]*\btype=["']application\/ld\+json["'])[^>]*>([\s\S]*?)<\/script>/gi)];
  assert.equal(scripts.length, 1, 'each indexable HTML page should have one JSON-LD graph');
  return JSON.parse(scripts[0][1]);
}

async function* walk(directory) {
  for (const entry of await readdir(directory, {withFileTypes: true})) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else yield path;
  }
}

assert.equal(insightPosts.length, 11, 'the existing 11 Insight articles should remain');
assert.equal(indexablePages.length, 18, 'all 18 sitemap routes should have static HTML');

const titles = new Set();
const descriptions = new Set();
const canonicals = new Set();
for (const page of indexablePages) {
  const segments = page.path.split('/').filter(Boolean);
  const file = segments.length ? resolve(outputDirectory, ...segments, 'index.html') : resolve(outputDirectory, 'index.html');
  const html = await readFile(file, 'utf8');
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
  const description = extractTagContent(html, /<meta\b(?=[^>]*\bname=["']description["'])[^>]*>/i);
  const canonical = extractTagContent(html, /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i, 'href');
  const robots = extractTagContent(html, /<meta\b(?=[^>]*\bname=["']robots["'])[^>]*>/i);

  assert.equal(title, escapeHtml(getDocumentTitle(page.title)), `${page.path} should have the expected title`);
  assert.ok(description, `${page.path} should have a description`);
  assert.ok(canonical, `${page.path} should have a canonical URL`);
  assert.equal(robots, 'index,follow,max-image-preview:large', `${page.path} should be indexable`);
  assert.equal(canonical, `${SITE_URL}${normalizeSitePath(page.path)}`, `${page.path} canonical should match its route`);
  assert.ok(html.includes('id="root"></div>') === false, `${page.path} should contain prerendered React content`);

  titles.add(title);
  descriptions.add(description);
  canonicals.add(canonical);

  const schema = getSchema(html);
  const types = schema['@graph'].map((node) => node['@type']);
  for (const requiredType of ['Organization', 'WebSite', 'WebPage']) {
    assert.ok(types.includes(requiredType), `${page.path} should include ${requiredType}`);
  }
  if (page.path !== '/') assert.ok(types.includes('BreadcrumbList'), `${page.path} should include breadcrumbs`);
  if (page.schemaType === 'digital' || page.schemaType === 'energy') {
    assert.ok(types.includes('Service'), `${page.path} should include Service schema`);
  }
  if (page.schemaType === 'article') {
    assert.ok(types.includes('BlogPosting'), `${page.path} should include BlogPosting schema`);
  }
  if (page.path === '/') {
    assert.ok(html.includes('class="hero"'), 'the production root should render the full homepage');
  }
}

assert.equal(titles.size, indexablePages.length, 'all indexable page titles should be unique');
assert.equal(descriptions.size, indexablePages.length, 'all indexable page descriptions should be unique');
assert.equal(canonicals.size, indexablePages.length, 'all indexable canonical URLs should be unique');

const notFoundHtml = await readFile(resolve(outputDirectory, '404.html'), 'utf8');
assert.match(notFoundHtml, /name="robots" content="noindex,follow"/);
assert.doesNotMatch(notFoundHtml, /rel="canonical"/);
assert.doesNotMatch(notFoundHtml, /application\/ld\+json/);

const sitemap = await readFile(resolve(root, 'public/sitemap.xml'), 'utf8');
assert.equal([...sitemap.matchAll(/<loc>/g)].length, 18, 'sitemap should contain all 18 existing URLs');

const textExtensions = new Set(['.html', '.js', '.css', '.xml', '.txt', '.json', '.svg', '.map']);
const routerFallbackOrigin = /\b(?:let|var|const)\s+\w+="http:\/\/localhost";|new URL\("http:\/\/localhost"\)/g;
const localUrl = /https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?/i;
for await (const file of walk(outputDirectory)) {
  if (!textExtensions.has(file.slice(file.lastIndexOf('.')))) continue;
  const content = await readFile(file, 'utf8');
  const productionContent = content.replace(routerFallbackOrigin, '');
  const match = productionContent.match(localUrl);
  assert.equal(match, null, `${relative(outputDirectory, file)} contains localhost URL ${match?.[0] ?? ''}`);
}

console.log(`Validated ${indexablePages.length} prerendered routes, 11 articles, JSON-LD, metadata, sitemap, and production URLs.`);
