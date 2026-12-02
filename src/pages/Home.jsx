import {ArrowRight, Check, ChevronDown, Code2, Leaf, Sun, Workflow, Zap} from 'lucide-react';
import {Link} from 'react-router-dom';
import {motion} from 'framer-motion';
import SEO from '../components/SEO.jsx';
import {digitalCategories, energyCategories} from '../data/services.js';
import {portfolioSamples} from '../data/portfolio.js';
import {createWhatsAppUrl} from '../data/site.js';
import {SEO_PAGES} from '../data/seoPages.js';

const solutionCards = [
  {
    title: 'AURZIVO DIGITAL',
    tagline: 'Ideas into digital reality.',
    description: 'Websites, software, AI automation, creative media, marketing and IT quality services.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85',
    icon: Code2,
    href: '/digital',
    action: 'Explore Digital',
  },
  {
    title: 'AURZIVO ENERGY',
    tagline: 'Powering a sustainable future.',
    description: 'Solar consultation and enquiry coordination with an installation partner for homes and businesses.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=85',
    icon: Sun,
    href: '/energy',
    action: 'Explore Energy',
  },
];

const faqs = [
  ['What does AURZIVO do?', 'AURZIVO brings together digital solutions, creative services and solar enquiry coordination for individuals, startups and businesses.'],
  ['Does AURZIVO install solar systems?', 'AURZIVO does not install solar systems. Solar enquiries are coordinated with an installation partner; assessment, pricing, eligibility and timelines depend on partner confirmation.'],
  ['How can I request a quote?', 'Use the enquiry form on the relevant service page or send us a WhatsApp message with a short description of what you need.'],
  ['Do you work only in Pune?', 'Solar enquiries focus on Pune and PCMC and are coordinated with an installation partner. Digital service enquiries are welcome remotely from across India and international markets.'],
];

export default function Home() {
  const featuredSamples = portfolioSamples.slice(0, 3);

  return (
    <>
      <SEO {...SEO_PAGES.home} />
      <section className="hero" id="home">
        <img className="hero-image" src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2200&q=85" alt="" fetchPriority="high" />
        <div className="hero-overlay" />
        <div className="hero-grid" />
        <div className="container hero-content">
          <motion.div initial={{opacity: 0, y: 22}} animate={{opacity: 1, y: 0}} transition={{duration: 0.6}}>
            <p className="eyebrow"><span /> Technology. Creativity. Energy.</p>
            <h1>Powering Businesses<br />Through Technology,<br /><span>Creativity &amp; Clean Energy.</span></h1>
            <p className="hero-description">We help individuals and businesses move forward with digital solutions, creative services and solar energy enquiry support.</p>
            <div className="hero-actions">
              <Link className="button button-green" to="/digital">Explore our services <ArrowRight size={17} /></Link>
              <Link className="button button-outline" to="/contact">Get a free consultation</Link>
            </div>
            <div className="hero-points">
              <span><Leaf size={17} /> Energy enquiry support</span>
              <span><Zap size={17} /> Practical technology</span>
              <span><Check size={17} /> Clear communication</span>
            </div>
          </motion.div>
        </div>
        <div className="hero-stamp"><span>TECHNOLOGY</span><i /><span>CREATIVITY</span><i /><span>ENERGY</span></div>
      </section>

      <section className="section-wrap divisions-section" id="services">
        <div className="container">
          <div className="section-title">
            <div><p className="eyebrow eyebrow-dark"><span /> Two divisions. One vision.</p><h2>Solutions for a <span>changing world.</span></h2></div>
            <p>Your vision. Our solutions. Explore our digital services and partner-led solar enquiry support.</p>
          </div>
          <div className="division-grid">
            {solutionCards.map(({title, tagline, description, image, icon: Icon, href, action}, index) => (
              <motion.article className="division-card" key={title} initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}} transition={{delay: index * 0.08}}>
                <img src={image} alt="" loading="lazy" />
                <div className="division-shade" />
                <span className="division-icon"><Icon size={25} aria-hidden="true" /></span>
                <div className="division-copy">
                  <p>{tagline}</p><h3>{title}</h3><span>{description}</span>
                  <Link to={href}>{action} <ArrowRight size={16} aria-hidden="true" /></Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap service-overview-section">
        <div className="container">
          <div className="section-title">
            <div><p className="eyebrow eyebrow-dark"><span /> What we do</p><h2>One team for a range of <span>practical needs.</span></h2></div>
            <Link className="text-link" to="/digital">View all digital services <ArrowRight size={16} /></Link>
          </div>
          <div className="overview-grid">
            {[...digitalCategories.slice(0, 4), energyCategories[0]].map(({title, description, icon: Icon}, index) => (
              <Link className="overview-item" to={index === 4 ? '/energy' : '/digital'} key={title}>
                <span><Icon size={21} aria-hidden="true" /></span><div><h3>{title}</h3><p>{description}</p></div><ArrowRight size={17} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap why-section">
        <div className="container">
          <div className="section-title"><div><p className="eyebrow eyebrow-dark"><span /> Why AURZIVO</p><h2>Built around your <span>next step.</span></h2></div><p>We bring a broad set of services together while keeping scope and next steps clear.</p></div>
          <div className="why-grid">
            {[
              ['Cross-discipline thinking', 'Digital, creative and energy enquiries can start in one place.'],
              ['Clear project scope', 'Discuss your goals and requirements before deciding on an approach.'],
              ['Practical solutions', 'Explore services shaped around your business and project needs.'],
              ['Transparent coordination', 'Solar requirements are handled with an installation partner, with no unsupported promises.'],
            ].map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section-wrap about-preview-section">
        <div className="container about-preview">
          <div className="about-preview-image">
            <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80" alt="A bright collaborative workspace" loading="lazy" />
            <div className="image-note"><Workflow size={19} /> Your vision. Our solutions.</div>
          </div>
          <div>
            <p className="eyebrow"><span /> About AURZIVO</p>
            <h2>Helping ideas become <span>real solutions.</span></h2>
            <p>AURZIVO is a multi-service solutions brand focused on helping individuals, startups and businesses grow. We bring together technology, creativity, digital marketing and renewable energy to support practical goals.</p>
            <ul className="check-list"><li><Check size={17} /> Technology made accessible</li><li><Check size={17} /> Creative work with purpose</li><li><Check size={17} /> Transparent solar coordination</li></ul>
            <Link className="text-link" to="/about">Get to know us <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section-wrap process-section">
        <div className="container">
          <div className="section-title"><div><p className="eyebrow eyebrow-dark"><span /> How we work</p><h2>A clear path from idea to <span>next step.</span></h2></div></div>
          <div className="process-grid">
            {[
              ['01', 'Understand', 'We listen to your requirements, goals and constraints.'],
              ['02', 'Shape the plan', 'We discuss a practical approach and clarify the scope.'],
              ['03', 'Deliver or coordinate', 'Digital and creative work is scoped with you; solar work is coordinated with an installation partner.'],
            ].map(([number, title, text]) => <article className="process-card" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section-wrap portfolio-preview-section">
        <div className="container">
          <div className="section-title"><div><p className="eyebrow eyebrow-dark"><span /> Selected concepts</p><h2>Ideas in <span>progress.</span></h2></div><Link className="text-link" to="/work">Explore sample work <ArrowRight size={16} /></Link></div>
          <p className="demo-disclaimer">These are illustrative demo concepts, not completed customer projects.</p>
          <div className="portfolio-preview-grid">
            {featuredSamples.map((sample) => <Link className="portfolio-preview-card" key={sample.title} to="/work"><img src={sample.image} alt="" loading="lazy" /><span>{sample.category}</span><h3>{sample.title}</h3></Link>)}
          </div>
        </div>
      </section>

      <section className="section-wrap faq-section">
        <div className="container faq-layout">
          <div><p className="eyebrow"><span /> FAQs</p><h2>Good to <span>know.</span></h2><p>Clear answers to common questions about AURZIVO and how to get started.</p><a className="text-link" href={createWhatsAppUrl('Hi AURZIVO, I have a question about your services.')}>Ask us on WhatsApp <ArrowRight size={16} /></a></div>
          <div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={17} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section className="home-cta"><div className="container"><p className="eyebrow"><span /> YOUR VISION. OUR SOLUTIONS.</p><h2>Let’s build something <span>great together.</span></h2><p>Tell us what you’re planning. We’ll help you find the right next step.</p><Link className="button button-green" to="/contact">Start an enquiry <ArrowRight size={17} /></Link></div></section>
    </>
  );
}
