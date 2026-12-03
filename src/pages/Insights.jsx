import {ArrowRight} from 'lucide-react';
import {motion} from 'framer-motion';
import {Link} from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import SEO from '../components/SEO.jsx';
import {insightPosts} from '../data/insights.js';
import {SEO_PAGES} from '../data/seoPages.js';
import {scrollRevealProps} from '../data/scrollReveal.js';

export default function Insights() {
  return (
    <>
      <SEO {...SEO_PAGES.insights} />
      <PageHero
        eyebrow="AURZIVO INSIGHTS"
        title="Practical guides."
        highlight="Clear next steps."
        description="Helpful starting points for digital projects and solar enquiries. We explain what to check and where site-specific advice is needed."
      />
      <main className="insights-page section-wrap">
        <div className="container">
          <div className="insights-intro">
            <p className="eyebrow eyebrow-dark"><span /> Guides &amp; insights</p>
            <h2>Explore by <span>topic.</span></h2>
            <p>These guides are general information, not a substitute for a project assessment, professional advice or current official scheme rules.</p>
          </div>
          <motion.div className="insights-grid" {...scrollRevealProps}>
            {insightPosts.map((post) => (
              <article className="insight-card" key={post.slug}>
                <p className="insight-category">{post.category}</p>
                <h2><Link to={`/insights/${post.slug}`}>{post.title}</Link></h2>
                <p>{post.excerpt}</p>
                <Link className="text-link" to={`/insights/${post.slug}`}>
                  Read guide <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </motion.div>
        </div>
      </main>
    </>
  );
}
