import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {isComingSoonEnabled} from '../src/data/comingSoon.js';
import {insightPosts} from '../src/data/insights.js';
import {COMING_SOON_PAGE, SEO_PAGES} from '../src/data/seoPages.js';

const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
const robots = await readFile(new URL('../public/robots.txt', import.meta.url), 'utf8');
const vercel = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));

test('robots.txt allows site pages and advertises the sitemap', () => {
  assert.match(robots, /User-agent: \*/);
  assert.match(robots, /Allow: \//);
  assert.match(robots, /Disallow: \/api\//);
  assert.match(robots, /Sitemap: https:\/\/aurzivo\.com\/sitemap\.xml/);
});

test('sitemap lists public routes and every insight article exactly once', () => {
  const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  const requiredRoutes = ['/', '/digital', '/energy', '/about', '/work', '/contact', '/insights'];
  const expected = [
    ...requiredRoutes.map((path) => `https://aurzivo.com${path === '/' ? '/' : path}`),
    ...insightPosts.map(({slug}) => `https://aurzivo.com/insights/${slug}`),
  ];

  assert.deepEqual(locations, expected);
  assert.equal(new Set(locations).size, locations.length);
});

test('Vercel direct-route rewrites cover every non-root sitemap route', () => {
  const rewrites = new Map(vercel.rewrites.map(({source, destination}) => [source, destination]));
  const sitemapPaths = [...sitemap.matchAll(/<loc>https:\/\/aurzivo\.com(.*?)<\/loc>/g)]
    .map((match) => match[1] || '/')
    .filter((path) => path !== '/');

  assert.equal(rewrites.size, sitemapPaths.length);
  for (const path of sitemapPaths) {
    assert.equal(rewrites.get(path), `${path}/index.html`);
  }
});

test('insight articles have unique slugs and useful search metadata', () => {
  const slugs = insightPosts.map(({slug}) => slug);
  assert.equal(new Set(slugs).size, slugs.length);
  assert.ok(insightPosts.length >= 10);
  for (const post of insightPosts) {
    assert.ok(post.title.length > 10);
    assert.ok(post.description.length > 50);
    assert.ok(post.sections.length >= 3);
  }
});

test('indexable route metadata has unique canonical paths, titles and descriptions', () => {
  const pages = Object.values(SEO_PAGES).filter(({noindex}) => !noindex);

  for (const key of ['path', 'title', 'description']) {
    const values = pages.map((page) => page[key]);
    assert.equal(new Set(values).size, values.length, `${key} values should be unique`);
  }
});

test('Coming Soon is enabled by default and can be disabled for the full-site launch', () => {
  assert.equal(isComingSoonEnabled(undefined), true);
  assert.equal(isComingSoonEnabled('true'), true);
  assert.equal(isComingSoonEnabled('false'), false);
  assert.equal(COMING_SOON_PAGE.path, '/');
  assert.equal(COMING_SOON_PAGE.title, 'Something Amazing Is Coming');
});
