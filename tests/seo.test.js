import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {isComingSoonEnabled} from '../src/data/comingSoon.js';
import {insightPosts} from '../src/data/insights.js';
import {COMING_SOON_PAGE, SEO_PAGES} from '../src/data/seoPages.js';
import {CONTACT_EMAIL, normalizeSitePath, SITE_URL} from '../src/data/site.js';
import {buildStructuredData} from '../src/data/structuredData.js';
import {digitalCategories, energyCategories} from '../src/data/services.js';

const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
const robots = await readFile(new URL('../public/robots.txt', import.meta.url), 'utf8');
const vercel = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
const growthStrategy = await readFile(new URL('../docs/organic-growth-strategy.md', import.meta.url), 'utf8');

test('robots.txt allows site pages and advertises the sitemap', () => {
  assert.match(robots, /User-agent: \*/);
  assert.match(robots, /Allow: \//);
  assert.match(robots, /Disallow: \/api\//);
  assert.match(robots, /Sitemap: https:\/\/aurzivo\.com\/sitemap\.xml/);
});

test('public AURZIVO contact email uses the current address', () => {
  assert.equal(CONTACT_EMAIL, 'info.aurzivo@gmail.com');
});

test('sitemap lists public routes and every insight article exactly once', () => {
  const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  const requiredRoutes = ['/', '/digital', '/energy', '/about', '/work', '/contact', '/insights'];
  const expected = [
    ...requiredRoutes.map((path) => `${SITE_URL}${normalizeSitePath(path)}`),
    ...insightPosts.map(({slug}) => `${SITE_URL}${normalizeSitePath(`/insights/${slug}`)}`),
  ];

  assert.deepEqual(locations, expected);
  assert.equal(new Set(locations).size, locations.length);
});

test('Vercel direct-route rewrites cover every non-root sitemap route', () => {
  const rewrites = new Map(vercel.rewrites.map(({source, destination}) => [source, destination]));
  const sitemapPaths = [...sitemap.matchAll(/<loc>https:\/\/aurzivo\.com(.*?)<\/loc>/g)]
    .map((match) => match[1] || '/')
    .filter((path) => path !== '/')
    .map((path) => path.replace(/\/$/, ''));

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

test('every insight has usable checklists, FAQs, references and related articles', () => {
  const slugs = new Set(insightPosts.map(({slug}) => slug));

  for (const post of insightPosts) {
    assert.ok(post.checklistTitle);
    assert.ok(post.checklist.length > 0);
    assert.ok(post.faqs.length >= 2);
    assert.ok(post.references.length > 0);
    assert.ok(post.relatedSlugs.length > 0);
    assert.ok(post.relatedSlugs.every((slug) => slug !== post.slug && slugs.has(slug)));
    assert.ok(post.references.every(({href}) => href.startsWith('https://')));
  }
});

test('qualitative keyword map covers every current service', () => {
  const serviceNames = [...digitalCategories, ...energyCategories]
    .flatMap(({services}) => services.map(([name]) => name));

  for (const name of serviceNames) {
    assert.ok(growthStrategy.includes(`| ${name} |`), `keyword map should include ${name}`);
  }
});

test('indexable route metadata has unique canonical paths, titles and descriptions', () => {
  const pages = Object.values(SEO_PAGES).filter(({noindex}) => !noindex);

  for (const key of ['path', 'title', 'description']) {
    const values = pages.map((page) => page[key]);
    assert.equal(new Set(values).size, values.length, `${key} values should be unique`);
  }
});

test('digital and energy metadata describe their actual service areas', () => {
  assert.match(SEO_PAGES.digital.description, /India and internationally/);
  assert.match(SEO_PAGES.energy.title, /Pune & PCMC/);
  assert.match(SEO_PAGES.energy.description, /installation partner/);
  assert.doesNotMatch(SEO_PAGES.energy.description, /AURZIVO installs solar/i);
});

test('structured data includes accurate page, service and article entities', () => {
  const digital = JSON.parse(JSON.stringify(buildStructuredData(SEO_PAGES.digital)));
  const energy = buildStructuredData(SEO_PAGES.energy);
  const article = buildStructuredData({
    title: insightPosts[0].title,
    description: insightPosts[0].description,
    path: `/insights/${insightPosts[0].slug}`,
    schemaType: 'article',
    articleSection: insightPosts[0].category,
  });
  const digitalTypes = digital['@graph'].map((node) => node['@type']);
  const digitalPage = digital['@graph'].find((node) => node['@type'] === 'WebPage');
  const energyService = energy['@graph'].find((node) => node['@type'] === 'Service');
  const articleSchema = article['@graph'].find((node) => node['@type'] === 'BlogPosting');

  assert.deepEqual(digitalTypes, ['Organization', 'WebSite', 'BreadcrumbList', 'WebPage', 'Service']);
  assert.equal(digitalPage.url, `${SITE_URL}/digital/`);
  assert.ok(energyService);
  assert.match(energyService.description, /coordinates solar enquiries/);
  assert.doesNotMatch(energyService.description, /installs solar systems/i);
  assert.ok(articleSchema);
  assert.equal(articleSchema.articleSection, insightPosts[0].category);
  assert.equal(buildStructuredData(SEO_PAGES.notFound), null);
});

test('Insight calls to action link to the relevant service category', () => {
  for (const post of insightPosts.filter(({category}) => !category.startsWith('Solar'))) {
    assert.match(post.ctaPath, /^\/digital#digital-[1-5]$/);
  }
  for (const post of insightPosts.filter(({category}) => category.startsWith('Solar'))) {
    assert.equal(post.ctaPath, '/energy#solar-enquiry');
  }
});

test('Coming Soon is enabled by default and can be disabled for the full-site launch', () => {
  assert.equal(isComingSoonEnabled(undefined), true);
  assert.equal(isComingSoonEnabled('true'), true);
  assert.equal(isComingSoonEnabled('false'), false);
  assert.equal(COMING_SOON_PAGE.path, '/');
  assert.equal(COMING_SOON_PAGE.title, 'Something Amazing Is Coming');
});
