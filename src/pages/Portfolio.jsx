import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import SEO from '../components/SEO.jsx';
import {portfolioCategories, portfolioSamples} from '../data/portfolio.js';
import {SEO_PAGES} from '../data/seoPages.js';
import {motion} from 'framer-motion';
import {scrollRevealProps} from '../data/scrollReveal.js';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const filters = ['All', ...portfolioCategories];
  const visibleSamples = activeCategory === 'All'
    ? portfolioSamples
    : portfolioSamples.filter((sample) => sample.category === activeCategory);

  return (
    <>
      <SEO {...SEO_PAGES.work} />
      <PageHero eyebrow="OUR WORK" title="Creative direction." highlight="Digital possibility." description="A collection of visual concepts across websites, media, social campaigns and solar. Samples are shown for direction and are not client projects." />
      <main className="portfolio-page section-wrap">
        <div className="container">
          <div className="portfolio-intro"><p className="eyebrow eyebrow-dark"><span /> Concept gallery</p><h2>Exploring the <span>possibilities.</span></h2><p>Each tile is an illustrative demo concept using sample imagery. It does not represent a completed customer project or claim a customer result.</p></div>
          <div className="portfolio-filters" role="group" aria-label="Filter portfolio samples">
            {filters.map((filter) => <button key={filter} type="button" className={activeCategory === filter ? 'is-active' : ''} aria-pressed={activeCategory === filter} onClick={() => setActiveCategory(filter)}>{filter}</button>)}
          </div>
          <motion.div className="portfolio-grid" {...scrollRevealProps}>
            {visibleSamples.map((sample) => <article className="portfolio-card" key={sample.title}>
              <div className="portfolio-image"><img src={sample.image} alt={sample.imageAlt} loading="lazy" /><span>DEMO CONCEPT</span></div>
              <div className="portfolio-card-copy"><small>{sample.category}</small><h3>{sample.title}</h3><p>Illustrative sample — not a client project.</p><Link to="/contact" aria-label={`Enquire about ${sample.category}`}><ArrowUpRight size={17} /></Link></div>
            </article>)}
          </motion.div>
          <p className="demo-disclaimer">We’ll add actual customer work here only when it is available and approved for publication.</p>
        </div>
      </main>
    </>
  );
}
