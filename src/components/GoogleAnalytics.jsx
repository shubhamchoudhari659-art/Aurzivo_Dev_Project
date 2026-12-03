import {useEffect, useRef} from 'react';
import {useLocation} from 'react-router-dom';
import {trackAnalyticsEvent} from '../data/analytics.js';

const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
const isConfigured = /^G-[A-Z0-9]+$/i.test(measurementId || '');

export default function GoogleAnalytics() {
  const {pathname, search} = useLocation();
  const lastPage = useRef('');

  useEffect(() => {
    if (!isConfigured) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function gtag() {
      window.dataLayer.push(arguments);
    };

    if (!document.getElementById('aurzivo-ga4-script')) {
      window.gtag('js', new Date());
      window.gtag('config', measurementId, {send_page_view: false});
      const script = document.createElement('script');
      script.id = 'aurzivo-ga4-script';
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      document.head.append(script);
    }

    const pagePath = `${pathname}${search}`;
    if (lastPage.current !== pagePath) {
      window.gtag('event', 'page_view', {page_path: pagePath});
      lastPage.current = pagePath;
    }
  }, [pathname, search]);

  useEffect(() => {
    if (!isConfigured) return undefined;

    function trackLinkClick(event) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest('a');
      if (!link) return;

      if (link.protocol === 'tel:') {
        trackAnalyticsEvent('phone_click', {
          link_url: link.href,
          link_text: link.textContent?.trim().slice(0, 100),
        });
      } else if (link.hostname === 'wa.me') {
        trackAnalyticsEvent('whatsapp_click', {
          link_url: link.href,
          link_text: link.textContent?.trim().slice(0, 100),
        });
      } else if (link.dataset.analyticsEvent === 'quote_click') {
        trackAnalyticsEvent('quote_click', {
          link_url: link.href,
          link_text: link.textContent?.trim().slice(0, 100),
        });
      }
    }

    document.addEventListener('click', trackLinkClick);
    return () => document.removeEventListener('click', trackLinkClick);
  }, []);

  return null;
}
