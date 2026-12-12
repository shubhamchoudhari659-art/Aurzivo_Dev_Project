import {
  AppWindow,
  ArrowRight,
  ChartNoAxesCombined,
  Cloud,
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  Code2,
  Dumbbell,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  Leaf,
  Monitor,
  Rocket,
  ShoppingCart,
  Smartphone,
  Sun,
  Store,
  Utensils,
  Workflow,
} from 'lucide-react';
import {useEffect, useRef} from 'react';
import {Link} from 'react-router-dom';
import {motion} from 'framer-motion';
import SEO from '../components/SEO.jsx';
import {digitalCategories, energyCategories} from '../data/services.js';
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

const websiteDemos = [
  {
    title: 'Gym & Fitness',
    description: 'High-energy membership websites built to inspire action.',
    category: 'Fitness',
    to: '/demos/gym',
    accent: '#c8ff2e',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'Real Estate',
    description: 'Premium property experiences with listings and viewing enquiries.',
    category: 'Property',
    to: '/demos/real-estate',
    accent: '#79a7ff',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'E-commerce',
    description: 'Conversion-focused storefronts with a refined shopping journey.',
    category: 'Retail',
    to: '/demos/ecommerce',
    accent: '#ff9f62',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'Restaurant',
    description: 'Appetite-first digital experiences for menus and reservations.',
    category: 'Hospitality',
    to: '/demos/restaurant',
    accent: '#ffcf70',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'Healthcare / Clinic',
    description: 'Calm, credible websites designed around patient trust.',
    category: 'Healthcare',
    to: '/demos/healthcare',
    accent: '#70d8ce',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'Education',
    description: 'Modern learning platforms that make discovery feel effortless.',
    category: 'Education',
    to: '/demos/education',
    accent: '#a99cff',
    image: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=1100',
  },
];

const faqs = [
  ['What does AURZIVO do?', 'AURZIVO builds websites, e-commerce platforms and custom applications, and coordinates solar enquiries and consultations for homes and businesses.'],
  ['Does AURZIVO install solar systems?', 'AURZIVO coordinates solar enquiries and consultations but does not perform installations. Suitability, pricing and installation details require a site assessment.'],
  ['How can I request a quote?', 'Use the enquiry form on the relevant service page or send us a WhatsApp message with a short description of what you need.'],
  ['Do you work only in Pune?', 'Solar enquiries currently focus on Pune and PCMC. Digital service enquiries are welcome remotely from across India and international markets.'],
];

export default function Home() {
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    const pauseAnimationsWhenHidden = () => {
      hero.classList.toggle('is-tab-hidden', document.hidden);
    };

    document.addEventListener('visibilitychange', pauseAnimationsWhenHidden);
    pauseAnimationsWhenHidden();

    return () => {
      document.removeEventListener('visibilitychange', pauseAnimationsWhenHidden);
      hero.classList.remove('is-tab-hidden');
    };
  }, []);

  return (
    <>
      <SEO {...SEO_PAGES.home} />
      <section className="hero" id="home" ref={heroRef}>
        <img className="hero-image" src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=80" alt="" fetchPriority="high" />
        <div className="hero-overlay" />
        <div className="hero-grid" />
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />
        <div className="hero-atmosphere" aria-hidden="true">
          <div className="hero-solar-glow" />
          <svg className="hero-network" viewBox="0 0 780 520" preserveAspectRatio="none">
            <g className="hero-network-lines">
              <path d="M12 252 96 186 190 220 278 148 382 190 477 120 574 166 680 90 770 120" />
              <path d="M96 186 120 82 235 58 278 148M190 220 200 330 360 350 382 190M382 190 490 280 574 166M490 280 655 310 680 90M200 330 155 450 360 350 540 450 655 310" />
              <path className="hero-network-accent" d="M574 166 655 310 540 450" />
            </g>
            <g className="hero-network-flow">
              <path d="M12 252 96 186 190 220 278 148 382 190 477 120 574 166 680 90 770 120" />
              <path d="M96 186 120 82 235 58 278 148M190 220 200 330 360 350 382 190" />
              <path d="M382 190 490 280 574 166M490 280 655 310 680 90M200 330 155 450 360 350 540 450 655 310" />
            </g>
            <g className="hero-network-nodes">
              <circle cx="12" cy="252" r="2.5" />
              <circle cx="96" cy="186" r="3" />
              <circle cx="120" cy="82" r="2.5" />
              <circle cx="190" cy="220" r="2.5" />
              <circle cx="200" cy="330" r="3" />
              <circle cx="235" cy="58" r="2.5" />
              <circle cx="278" cy="148" r="3" />
              <circle cx="360" cy="350" r="2.5" />
              <circle cx="382" cy="190" r="3" />
              <circle cx="477" cy="120" r="2.5" />
              <circle cx="490" cy="280" r="3" />
              <circle cx="540" cy="450" r="2.5" />
              <circle cx="574" cy="166" r="3" />
              <circle cx="655" cy="310" r="2.5" />
              <circle cx="680" cy="90" r="3" />
              <circle cx="770" cy="120" r="2.5" />
            </g>
          </svg>
          <div className="hero-particles">
            {Array.from({length: 9}, (_, index) => <span key={index} />)}
          </div>
          <div className="hero-tech-icons">
            <span className="hero-tech-icon"><Cloud size={18} /></span>
            <span className="hero-tech-icon"><Code2 size={18} /></span>
            <span className="hero-tech-icon"><ChartNoAxesCombined size={18} /></span>
            <span className="hero-tech-icon"><Sun size={18} /></span>
            <span className="hero-tech-icon"><Leaf size={18} /></span>
          </div>
          <div className="hero-energy-waves"><span /><span /><span /></div>
        </div>
        <div className="container hero-content">
          <motion.div className="hero-copy" initial={{opacity: 0, y: 22}} animate={{opacity: 1, y: 0}} transition={{duration: 0.6}}>
            <p className="eyebrow"><span /> Explore our website demos</p>
            <h1>Imagine Your Business.<br />We Build Its <span>Digital Identity.</span></h1>
            <p className="hero-description">Explore stunning website experiences crafted for different industries. See what your brand could look like online.</p>
            <div className="hero-actions">
              <a className="button button-green" href="#website-demos">Explore Demos <ArrowRight size={17} /></a>
              <Link className="button button-outline" data-analytics-event="quote_click" to="/contact">Get a Free Consultation</Link>
            </div>
            <div className="hero-points">
              <span><AppWindow size={17} /> Websites &amp; e-commerce</span>
              <span><Store size={17} /> Built for every industry</span>
              <span><Monitor size={17} /> Desktop &amp; mobile ready</span>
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

      <section className="section-wrap website-demos-section" id="website-demos">
        <div className="container">
          <div className="section-title demo-section-title">
            <div><p className="eyebrow eyebrow-dark"><span /> Premium concept showcase</p><h2>Explore Our <span>Website Demos.</span></h2></div>
            <p>Preview category-ready websites designed to inspire your next launch. Concept demos, not actual client projects.</p>
          </div>
          <motion.div className="demo-showcase-grid" {...scrollRevealProps}>
            {websiteDemos.map((demo, index) => (
              <article className={`demo-showcase-card${demo.to ? ' is-live' : ''}`} key={demo.title} style={{'--demo-accent': demo.accent}}>
                <div className="demo-preview-shell">
                  <div className="demo-desktop-frame">
                    <div className="demo-browser-bar"><i /><i /><i /><span>{demo.category.toLowerCase()}-demo</span></div>
                    <div className="demo-screen">
                      <img src={demo.image} alt={`${demo.title} website preview`} loading={index > 1 ? 'lazy' : 'eager'} />
                      <div className="demo-screen-overlay" />
                      <div className="demo-screen-nav"><b>{demo.category.slice(0, 2).toUpperCase()}</b><span /><span /><span /></div>
                      <div className="demo-screen-copy">
                        <small>PREMIUM EXPERIENCE</small>
                        <strong>{demo.title}</strong>
                        <i />
                      </div>
                    </div>
                  </div>
                  <div className="demo-mobile-frame" aria-hidden="true">
                    <div className="demo-mobile-speaker" />
                    <img src={demo.image} alt="" />
                    <div className="demo-mobile-copy"><small>MENU</small><strong>{demo.category}</strong></div>
                  </div>
                  {!demo.to && <span className="demo-coming-soon">Concept preview</span>}
                </div>
                <div className="demo-card-copy">
                  <div><small>{demo.category}</small><h3>{demo.title}</h3><p>{demo.description}</p></div>
                  {demo.to ? (
                    <Link className="demo-live-button" to={demo.to}>Explore Live Demo <ExternalLink size={15} /></Link>
                  ) : (
                    <span className="demo-not-live"><Monitor size={14} /> <Smartphone size={14} /> Responsive</span>
                  )}
                </div>
              </article>
            ))}
          </motion.div>
          <div className="demo-conversion-cta">
            <div><p>Love This Design?</p><h3>Let&apos;s Build Yours!</h3></div>
            <Link className="button button-green" data-analytics-event="quote_click" to="/contact">Get Your Website <ArrowRight size={17} /></Link>
          </div>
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
