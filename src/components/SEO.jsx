import {useEffect} from 'react';
import {SITE_URL} from '../data/site.js';
import {getDocumentTitle, SOCIAL_IMAGE} from '../data/seoPages.js';
import {buildStructuredData} from '../data/structuredData.js';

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

export default function SEO({title, description, path = '', type = 'website', schemaType, articleSection, noindex = false}) {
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

    const script = structuredData || document.createElement('script');
    script.id = 'aurzivo-structured-data';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(buildStructuredData({
      title,
      description,
      path: normalizedPath,
      type,
      schemaType,
      articleSection,
    })).replace(/</g, '\\u003c');
    if (!structuredData) document.head.append(script);
  }, [description, noindex, path, schemaType, title, type]);

  return null;
}
