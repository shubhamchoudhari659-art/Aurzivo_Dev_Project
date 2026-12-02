import {Link} from 'react-router-dom';
import SEO from '../components/SEO.jsx';
import {SEO_PAGES} from '../data/seoPages.js';

export default function NotFound() {
  return (
    <main className="not-found-page">
      <SEO {...SEO_PAGES.notFound} />
      <div className="container"><p className="eyebrow"><span /> 404 / NOT FOUND</p><h1>This page took a <span>wrong turn.</span></h1><p>Let’s get you back to a useful place.</p><Link className="button button-green" to="/">Back to home</Link></div>
    </main>
  );
}
