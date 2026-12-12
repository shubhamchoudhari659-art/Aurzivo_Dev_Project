import {ArrowRight, ChevronDown, Code2} from 'lucide-react';
import {motion} from 'framer-motion';
import {Link} from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import SEO from '../components/SEO.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import {digitalCategories, digitalServiceIcons} from '../data/services.js';
import {SEO_PAGES} from '../data/seoPages.js';
import {scrollRevealProps} from '../data/scrollReveal.js';

const digitalFaqs = [
  ['What digital services can I enquire about?', <>AURZIVO discusses websites, e-commerce, applications, automation, creative media, marketing and software testing. <Link to="#digital-1">Browse the service categories</Link>.</>],
  ['Can I enquire from outside India?', 'Yes. Digital project enquiries are welcome from across India and international markets; scope and delivery are discussed for each project.'],
  ['How do I get a project estimate?', <>Share your goals, requirements and preferred timeline through the <Link to="/contact">project enquiry form</Link>. An estimate depends on the agreed scope.</>],
];

const digitalServiceDemos = {
  'Business Website Development': '/demos/digital/business-website',
  'Real Estate Website Development': '/demos/real-estate',
  'E-commerce Website Development': '/demos/ecommerce',
  'Landing Page Development': '/demos/digital/landing-page',
  'Portfolio Website': '/demos/digital/portfolio-website',
  'Custom Software Development': '/demos/digital/custom-software',
  'CRM Development': '/demos/digital/crm',
  'Billing & Inventory Systems': '/demos/digital/billing-inventory',
  'Web Application Development': '/demos/digital/web-application',
  'Mobile App Development': '/demos/digital/mobile-app',
};

export default function Digital() {
  return (
    <>
      <SEO {...SEO_PAGES.digital} />
      <PageHero
        eyebrow="AURZIVO DIGITAL"
        title="Ideas into"
        highlight="digital reality."
        description="From websites and AI automation to creative media, marketing and IT solutions — we welcome remote project enquiries from businesses across India and internationally."
        image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=2000&q=85"
      >
        <div className="page-hero-actions"><Link className="button button-green" data-analytics-event="quote_click" to="/contact">Discuss a project <ArrowRight size={16} /></Link><span><Code2 size={17} /> Remote projects across India &amp; internationally</span></div>
      </PageHero>
      <main className="catalog-page">
        <div className="container catalog-intro"><p className="eyebrow eyebrow-dark"><span /> Digital services</p><h2>Choose what you need.<br /><span>We’ll help with the next step.</span></h2><p>Browse our service areas and send an enquiry directly on WhatsApp. Remote project enquiries are welcome from across India and international markets; each project is scoped around its requirements.</p></div>
        {digitalCategories.map((category, index) => {
          const Icon = category.icon;
          return (
            <section className={`service-category${index % 2 ? ' category-muted' : ''}`} key={category.title} id={`digital-${index + 1}`}>
              <div className="container">
                <motion.div className="category-banner" {...scrollRevealProps}>
                  <img className="category-banner-image" src={category.image} alt="" loading="lazy" />
                  <div className="category-banner-shade" />
                  <div className="category-heading"><span className="category-icon"><Icon size={22} aria-hidden="true" /></span><div><p>0{index + 1} / DIGITAL</p><h2>{category.title}</h2><span>{category.description}</span></div></div>
                </motion.div>
                <motion.div className="service-grid" {...scrollRevealProps}>{category.services.map((service) => <ServiceCard key={service[0]} service={[...service, digitalServiceIcons[service[0]]]} category={category.title} division="DIGITAL" demoTo={digitalServiceDemos[service[0]]} />)}</motion.div>
              </div>
            </section>
          );
        })}
      </main>
      <section className="section-wrap faq-section">
        <div className="container faq-layout">
          <div><p className="eyebrow"><span /> DIGITAL FAQs</p><h2>Planning your <span>next project?</span></h2><p>Find a starting point for service scope, remote projects and enquiries.</p></div>
          <div className="faq-list">{digitalFaqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={17} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>
      <section className="page-bottom-cta"><div className="container"><h2>Have a digital project in mind?</h2><p>Tell us about your goals and we’ll discuss a practical way forward.</p><Link className="button button-green" data-analytics-event="quote_click" to="/contact">Get a project quote <ArrowRight size={16} /></Link></div></section>
    </>
  );
}
