import {CONTACT_EMAIL, normalizeSitePath, SITE_URL, WHATSAPP_NUMBER} from './site.js';
import {getDocumentTitle, SOCIAL_IMAGE} from './seoPages.js';

const organizationId = `${SITE_URL}/#organization`;
const websiteId = `${SITE_URL}/#website`;
const routeLabels = {
  '/about': 'About Us',
  '/contact': 'Contact',
  '/digital': 'AURZIVO DIGITAL',
  '/energy': 'AURZIVO ENERGY',
  '/insights': 'Insights',
  '/work': 'Our Work',
};

function getBreadcrumbSchema(path, title) {
  const normalizedPath = normalizeSitePath(path);
  const routePath = normalizedPath === '/' ? '/' : normalizedPath.slice(0, -1);
  if (routePath === '/') return null;

  const items = [{name: 'Home', url: `${SITE_URL}/`}];
  if (routePath.startsWith('/insights/')) {
    items.push({name: 'Insights', url: `${SITE_URL}/insights/`});
    items.push({name: title, url: `${SITE_URL}${normalizedPath}`});
  } else {
    items.push({name: routeLabels[routePath] || title, url: `${SITE_URL}${normalizedPath}`});
  }

  return {
    '@type': 'BreadcrumbList',
    '@id': `${SITE_URL}${normalizedPath}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildStructuredData({title, description, path = '/', type = 'website', schemaType, articleSection, noindex = false}) {
  if (noindex) return null;

  const normalizedPath = normalizeSitePath(path);
  const pageUrl = `${SITE_URL}${normalizedPath}`;
  const pageTitle = getDocumentTitle(title);
  const organization = {
    '@type': 'Organization',
    '@id': organizationId,
    name: 'AURZIVO',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/aurzivo-mark.svg`,
    email: CONTACT_EMAIL,
    telephone: `+${WHATSAPP_NUMBER}`,
    description: 'Digital solutions, creative services and partner-coordinated solar enquiry support.',
  };
  const graph = [
    organization,
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: 'AURZIVO',
      url: `${SITE_URL}/`,
      inLanguage: 'en-IN',
      publisher: {'@id': organizationId},
    },
  ];
  const breadcrumbs = getBreadcrumbSchema(normalizedPath, title);
  const webPage = {
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    name: pageTitle,
    description,
    url: pageUrl,
    isPartOf: {'@id': websiteId},
    about: {'@id': organizationId},
    inLanguage: 'en-IN',
  };
  if (breadcrumbs) {
    webPage.breadcrumb = {'@id': breadcrumbs['@id']};
    graph.push(breadcrumbs);
  }
  graph.push(webPage);

  if (schemaType === 'digital' || schemaType === 'energy') {
    const digital = schemaType === 'digital';
    const serviceId = `${pageUrl}#service`;
    webPage.mainEntity = {'@id': serviceId};
    graph.push({
      '@type': 'Service',
      '@id': serviceId,
      name: digital ? 'AURZIVO DIGITAL' : 'Solar consultation and enquiry coordination',
      serviceType: digital
        ? ['Website and software development', 'AI automation', 'Creative media', 'Digital marketing', 'Software testing']
        : 'Partner-coordinated solar enquiries',
      description: digital
        ? 'Remote digital service enquiries from across India and international markets.'
        : 'AURZIVO coordinates solar enquiries with an installation partner; assessment and availability depend on partner confirmation.',
      provider: {'@id': organizationId},
      areaServed: digital
        ? ['India', 'International remote clients']
        : ['Pune, Maharashtra, India', 'Pimpri-Chinchwad, Maharashtra, India'],
    });
  } else if (schemaType === 'article') {
    graph.push({
      '@type': 'BlogPosting',
      '@id': `${pageUrl}#article`,
      headline: title,
      description,
      image: SOCIAL_IMAGE,
      author: {'@id': organizationId},
      publisher: {'@id': organizationId},
      mainEntityOfPage: {'@id': `${pageUrl}#webpage`},
      inLanguage: 'en-IN',
      ...(articleSection ? {articleSection} : {}),
    });
  }

  return {'@context': 'https://schema.org', '@graph': graph};
}
