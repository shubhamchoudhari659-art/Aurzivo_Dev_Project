import {Code2, Leaf, Sun} from 'lucide-react';
import SEO from '../components/SEO.jsx';
import {COMING_SOON_PAGE} from '../data/seoPages.js';

const divisions = [
  {
    name: 'AURZIVO DIGITAL',
    description: 'Worldwide Digital Solutions.',
    icon: Code2,
  },
  {
    name: 'AURZIVO ENERGY',
    description: 'Solar Solutions in Pune & PCMC.',
    icon: Sun,
  },
];

export default function ComingSoon() {
  return (
    <>
      <SEO {...COMING_SOON_PAGE} />
      <main className="coming-soon-page">
        <div className="coming-soon-grid" aria-hidden="true" />
        <div className="coming-soon-glow coming-soon-glow-one" aria-hidden="true" />
        <div className="coming-soon-glow coming-soon-glow-two" aria-hidden="true" />
        <div className="coming-soon-content container">
          <div className="brand coming-soon-brand">
            <span className="brand-mark"><span>A</span><Leaf size={16} fill="currentColor" aria-hidden="true" /></span>
            <span className="brand-copy"><b>AURZIVO</b><small>TECHNOLOGY. CREATIVITY. ENERGY.</small></span>
          </div>

          <p className="eyebrow coming-soon-eyebrow"><span /> Technology. Creativity. Energy.</p>
          <h1>Something Amazing<br /><span>Is Coming.</span></h1>
          <p className="coming-soon-intro">We’re preparing what’s next. AURZIVO brings digital ideas and energy solutions together.</p>

          <div className="coming-soon-divisions">
            {divisions.map(({name, description, icon: Icon}) => (
              <article className="coming-soon-card" key={name}>
                <span className="coming-soon-card-icon"><Icon size={20} aria-hidden="true" /></span>
                <span className="coming-soon-card-copy">
                  <strong>{name}</strong>
                  <span>{description}</span>
                </span>
              </article>
            ))}
          </div>
          <p className="coming-soon-note">Our full website is on its way.</p>
        </div>
      </main>
    </>
  );
}
