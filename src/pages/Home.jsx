import {
  AppWindow,
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  Code2,
  Dumbbell,
  GraduationCap,
  HeartPulse,
  Rocket,
  ShoppingCart,
  Sun,
  Store,
  Utensils,
  Workflow,
} from 'lucide-react';
import {Link} from 'react-router-dom';
import {motion} from 'framer-motion';
import SEO from '../components/SEO.jsx';
import {digitalCategories, energyCategories} from '../data/services.js';
import {portfolioSamples} from '../data/portfolio.js';
import {createWhatsAppUrl} from '../data/site.js';
import {SEO_PAGES} from '../data/seoPages.js';
import {scrollRevealProps} from '../data/scrollReveal.js';

const solutionCards = [
  {
    title: 'AURZIVO DIGITAL',
    tagline: 'Ideas into digital reality.',
    description: 'Digital products tailored to your goals, customers and day-to-day operations.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Modern workspace with a desktop computer for digital product development',
    icon: Code2,
    href: '/digital',
    action: 'Explore Digital Services',
    services: [
      'Website Development',
      'E-commerce Development',
      'Custom Web Applications',
      'UI/UX Design',
      'Branding & Graphic Design',
      'Digital Marketing',
      'SEO Services',
      'IT Solutions',
    ],
  },
  {
    title: 'AURZIVO ENERGY',
    tagline: 'Powering a sustainable future.',
    description: 'Solar enquiry and consultation coordination for homes and businesses. Suitability and installation details require a site assessment.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Solar panels installed across a rooftop',
    icon: Sun,
    href: '/energy',
    action: 'Explore Solar Solutions',
    services: [
      'Residential Solar Solutions',
      'Commercial Solar Solutions',
      'Rooftop Solar Enquiries',
      'Solar Consultation',
      'Solar Installation Enquiry Coordination',
    ],
  },
];

const industries = [
  {name: 'Real Estate', description: 'Property websites, listings and enquiry tools.', icon: Building2},
  {name: 'Healthcare', description: 'Digital experiences for clinics and care providers.', icon: HeartPulse},
  {name: 'Fitness & Gyms', description: 'Websites and apps for memberships and classes.', icon: Dumbbell},
  {name: 'Grocery & Retail', description: 'Online catalogues, ordering and store tools.', icon: ShoppingCart},
  {name: 'Restaurants', description: 'Menus, reservations and customer experiences.', icon: Utensils},
  {name: 'Education', description: 'Websites, learning platforms and applications.', icon: GraduationCap},
  {name: 'Startups', description: 'Launch-ready digital products for new ventures.', icon: Rocket},
  {name: 'Small & Medium Businesses', description: 'Practical digital tools for growing teams.', icon: Briefcase},
];

const faqs = [
  ['What does AURZIVO do?', 'AURZIVO builds websites, e-commerce platforms and custom applications, and coordinates solar enquiries and consultations for homes and businesses.'],
  ['Does AURZIVO install solar systems?', 'AURZIVO coordinates solar enquiries and consultations but does not perform installations. Suitability, pricing and installation details require a site assessment.'],
  ['How can I request a quote?', 'Use the enquiry form on the relevant service page or send us a WhatsApp message with a short description of what you need.'],
  ['Do you work only in Pune?', 'Solar enquiries currently focus on Pune and PCMC. Digital service enquiries are welcome remotely from across India and international markets.'],
];

export default function Home() {
  const featuredSamples = portfolioSamples.slice(0, 3);

  return (
    <>
      <SEO {...SEO_PAGES.home} />
      <section className="hero" id="home">
        <img className="hero-image" src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=80" alt="" fetchPriority="high" />
        <div className="hero-solar-visual" aria-hidden="true">
          <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=75" alt="" decoding="async" fetchPriority="low" />
          <span><Sun size={14} /> Solar energy</span>
        </div>
        <div className="hero-overlay" />
        <div className="hero-grid" />
        <div className="container hero-content">
          <motion.div initial={{opacity: 0, y: 22}} animate={{opacity: 1, y: 0}} transition={{duration: 0.6}}>
            <p className="eyebrow"><span /> Technology. Creativity. Energy.</p>
            <h1>Digital &amp; Energy<br />Solutions for a <span>Smarter Future.</span></h1>
            <p className="hero-description">We help businesses grow with modern websites, e-commerce platforms, custom applications and solar energy solutions. From startups and retail stores to growing enterprises and homeowners, AURZIVO brings your digital and energy goals together.</p>
            <div className="hero-actions">
              <Link className="button button-green" to="/digital">Explore Digital Services <ArrowRight size={17} /></Link>
              <Link className="button button-blue" to="/energy">Explore Solar Solutions <ArrowRight size={17} /></Link>
              <Link className="button button-outline" data-analytics-event="quote_click" to="/contact">Get a Free Consultation</Link>
            </div>
            <div className="hero-points">
              <span><AppWindow size={17} /> Websites &amp; e-commerce</span>
              <span><Store size={17} /> Applications for every industry</span>
              <span><Sun size={17} /> Solar enquiries</span>
            </div>
          </motion.div>
        </div>
        <div className="hero-stamp"><span>TECHNOLOGY</span><i /><span>CREATIVITY</span><i /><span>ENERGY</span></div>
      </section>

      <section className="section-wrap divisions-section" id="services">
        <div className="container">
          <div className="section-title">
            <div><p className="eyebrow eyebrow-dark"><span /> Two divisions. One vision.</p><h2>Solutions for a <span>changing world.</span></h2></div>
            <p>Your vision. Our solutions. Explore digital services and solar enquiries for homes and businesses.</p>
          </div>
          <div className="division-grid">
            {solutionCards.map(({title, tagline, description, image, imageAlt, icon: Icon, href, action, services}, index) => (
              <motion.article className="division-card" key={title} initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}} transition={{delay: index * 0.08}}>
                <img src={image} alt={imageAlt} loading="lazy" />
                <div className="division-shade" />
                <span className="division-icon"><Icon size={25} aria-hidden="true" /></span>
                <div className="division-copy">
                  <p>{tagline}</p><h3>{title}</h3><p className="division-description">{description}</p>
                  <ul className="division-services">
                    {services.map((service) => <li key={service}><Check size={14} aria-hidden="true" />{service}</li>)}
                  </ul>
                  <Link to={href}>{action} <ArrowRight size={16} aria-hidden="true" /></Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap industries-section">
        <div className="container">
          <div className="section-title">
            <div><p className="eyebrow eyebrow-dark"><span /> Industries we serve</p><h2>Solutions shaped around <span>your industry.</span></h2></div>
            <p>Flexible digital and energy solutions for businesses at every stage.</p>
          </div>
          <motion.div className="industries-grid" {...scrollRevealProps}>
            {industries.map(({name, description, icon: Icon}) => (
              <article className="industry-card" key={name}>
                <span><Icon size={21} aria-hidden="true" /></span>
                <h3>{name}</h3>
                <p>{description}</p>
              </article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-wrap service-overview-section">
        <div className="container">
          <div className="section-title">
            <div><p className="eyebrow eyebrow-dark"><span /> Digital &amp; solar solutions</p><h2>Built for <span>every business.</span></h2></div>
            <p>From real-estate platforms to gym, grocery and retail websites and apps—alongside solar enquiries for homes and businesses. <Link className="text-link" to="/digital">Explore digital services <ArrowRight size={16} /></Link></p>
          </div>
          <motion.div className="overview-grid" {...scrollRevealProps}>
            {[...digitalCategories.slice(0, 4), energyCategories[0]].map(({title, description, icon: Icon}, index) => (
              <Link className="overview-item" to={index === 4 ? '/energy' : '/digital'} key={title}>
                <span><Icon size={21} aria-hidden="true" /></span><div><h3>{title}</h3><p>{description}</p></div><ArrowRight size={17} aria-hidden="true" />
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-wrap why-section">
        <div className="container">
          <div className="section-title"><div><p className="eyebrow eyebrow-dark"><span /> Why AURZIVO</p><h2>Built around your <span>next step.</span></h2></div><p>We bring a broad set of services together while keeping scope and next steps clear.</p></div>
          <motion.div className="why-grid" {...scrollRevealProps}>
            {[
              ['One Brand, Multiple Solutions', 'Bring digital projects and solar enquiries together with AURZIVO.'],
              ['Modern & Reliable Technology', 'Build with current web and application technologies.'],
              ['Business-Focused Approach', 'Shape each project around your goals, customers and workflows.'],
              ['Dedicated Customer Support', 'Get clear communication from enquiry through project discussions.'],
            ].map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}
          </motion.div>
        </div>
      </section>

      <section className="section-wrap about-preview-section">
        <div className="container about-preview">
          <motion.div className="about-preview-image" {...scrollRevealProps}>
            <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80" alt="A bright collaborative workspace" loading="lazy" />
            <div className="image-note"><Workflow size={19} /> Your vision. Our solutions.</div>
          </motion.div>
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
          <motion.div className="process-grid" {...scrollRevealProps}>
            {[
              ['01', 'Understand', 'We listen to your requirements, goals and constraints.'],
              ['02', 'Shape the plan', 'We discuss a practical approach and clarify the scope.'],
              ['03', 'Deliver or coordinate', 'Digital work is scoped with you; solar enquiries proceed through consultation and site assessment.'],
            ].map(([number, title, text]) => <article className="process-card" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
          </motion.div>
        </div>
      </section>

      <section className="section-wrap portfolio-preview-section">
        <div className="container">
          <div className="section-title"><div><p className="eyebrow eyebrow-dark"><span /> Selected concepts</p><h2>Ideas in <span>progress.</span></h2></div><Link className="text-link" to="/work">Explore sample work <ArrowRight size={16} /></Link></div>
          <p className="demo-disclaimer">These are illustrative demo concepts, not completed customer projects.</p>
          <motion.div className="portfolio-preview-grid" {...scrollRevealProps}>
            {featuredSamples.map((sample) => <Link className="portfolio-preview-card" key={sample.title} to="/work"><img src={sample.image} alt="" loading="lazy" /><span>{sample.category}</span><h3>{sample.title}</h3></Link>)}
          </motion.div>
        </div>
      </section>

      <section className="section-wrap faq-section">
        <div className="container faq-layout">
          <div><p className="eyebrow"><span /> FAQs</p><h2>Good to <span>know.</span></h2><p>Clear answers to common questions about AURZIVO and how to get started.</p><a className="text-link" href={createWhatsAppUrl('Hi AURZIVO, I have a question about your services.')}>Ask us on WhatsApp <ArrowRight size={16} /></a></div>
          <div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={17} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section className="home-cta">
        <div className="container">
          <p className="eyebrow"><span /> YOUR VISION. OUR SOLUTIONS.</p>
          <h2>Let&apos;s Build Something <span>Better Together.</span></h2>
          <p>Have a digital project or solar requirement? Let&apos;s discuss how AURZIVO can help.</p>
          <div className="home-cta-actions">
            <Link className="button button-green" data-analytics-event="quote_click" to="/contact">Start Your Project <ArrowRight size={17} /></Link>
            <Link className="button button-outline" to="/digital">Explore Our Services</Link>
          </div>
        </div>
      </section>
    </>
  );
}
