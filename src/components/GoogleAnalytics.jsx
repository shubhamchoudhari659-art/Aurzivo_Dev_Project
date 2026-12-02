import {useEffect, useRef} from 'react';
import {useLocation} from 'react-router-dom';

const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;

export default function GoogleAnalytics() {
  const {pathname, search} = useLocation();
  const lastPage = useRef('');

  useEffect(() => {
    if (!/^G-[A-Z0-9]+$/i.test(measurementId || '')) return;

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

  return null;
}
