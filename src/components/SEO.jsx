import {useEffect} from 'react';
import {CONTACT_EMAIL, SITE_URL, WHATSAPP_NUMBER} from '../data/site.js';
import {getDocumentTitle, SOCIAL_IMAGE} from '../data/seoPages.js';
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

function setMeta(attribute, key, content) {
  let meta = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!content) {
    meta?.remove();
    return;
  }
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, key);
    document.head.append(meta);
  }
  meta.content = content;
}

function getBreadcrumbSchema(path, title) {
  if (!path || path === '/') return null;

  const items = [{name: 'Home', url: `${SITE_URL}/`}];
  if (path.startsWith('/insights/')) {
    items.push({name: 'Insights', url: `${SITE_URL}/insights`});
    items.push({name: title, url: `${SITE_URL}${path}`});
  } else {
    items.push({name: routeLabels[path] || title, url: `${SITE_URL}${path}`});
  }

  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export default function SEO({title, description, path = '', type = 'website', schemaType, noindex = false}) {
  useEffect(() => {
    const pageTitle = getDocumentTitle(title);
    const normalizedPath = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`;
    const pageUrl = `${SITE_URL}${normalizedPath}`;
    document.title = pageTitle;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large');
    setMeta('property', 'og:site_name', 'AURZIVO');
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:title', pageTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', pageUrl);
    setMeta('property', 'og:image', SOCIAL_IMAGE);
    setMeta('property', 'og:image:alt', 'AURZIVO digital, creative and energy solutions');
    setMeta('property', 'og:locale', 'en_IN');
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', pageTitle);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', SOCIAL_IMAGE);
    setMeta('name', 'google-site-verification', import.meta.env.VITE_GOOGLE_SITE_VERIFICATION?.trim());

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (noindex) {
      canonical?.remove();
    } else {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.append(canonical);
      }
      canonical.href = pageUrl;
    }

    const structuredData = document.getElementById('aurzivo-structured-data');
    if (noindex) {
      structuredData?.remove();
      return;
    }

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
        inLanguage: 'en',
        publisher: {'@id': organizationId},
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        name: pageTitle,
        description,
        url: pageUrl,
        isPartOf: {'@id': websiteId},
        about: {'@id': organizationId},
        inLanguage: 'en',
      },
    ];
    const breadcrumbs = getBreadcrumbSchema(normalizedPath, title);
    if (breadcrumbs) graph.push(breadcrumbs);

    if (schemaType === 'digital') {
      graph.push({
        '@type': 'Service',
        name: 'AURZIVO DIGITAL',
        serviceType: ['Website and software development', 'AI automation', 'Creative media', 'Digital marketing', 'Software testing'],
        description: 'Remote digital service enquiries from across India and international markets.',
        provider: {'@id': organizationId},
        areaServed: ['India', 'International remote clients'],
      });
    } else if (schemaType === 'energy') {
      graph.push({
        '@type': 'Service',
        name: 'Solar consultation and enquiry coordination',
        serviceType: 'Partner-coordinated solar enquiries',
        description: 'AURZIVO coordinates solar enquiries with an installation partner; assessment and availability depend on partner confirmation.',
        provider: {'@id': organizationId},
        areaServed: ['Pune, Maharashtra, India', 'Pimpri-Chinchwad, Maharashtra, India'],
      });
    } else if (schemaType === 'article') {
      graph.push({
        '@type': 'BlogPosting',
        headline: title,
        description,
        image: SOCIAL_IMAGE,
        author: {'@id': organizationId},
        publisher: {'@id': organizationId},
        mainEntityOfPage: {'@type': 'WebPage', '@id': `${pageUrl}#webpage`},
        inLanguage: 'en',
      });
    }

    const script = structuredData || document.createElement('script');
    script.id = 'aurzivo-structured-data';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({'@context': 'https://schema.org', '@graph': graph}).replace(/</g, '\\u003c');
    if (!structuredData) document.head.append(script);
  }, [description, noindex, path, schemaType, title, type]);

  return null;
}
