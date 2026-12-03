import {ArrowRight, Check, Sun} from 'lucide-react';
import {motion} from 'framer-motion';
import {Link} from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import SEO from '../components/SEO.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';
import {energyCategories} from '../data/services.js';
import {SEO_PAGES} from '../data/seoPages.js';
import {scrollRevealProps} from '../data/scrollReveal.js';

export default function Energy() {
  return (
    <>
      <SEO {...SEO_PAGES.energy} />
      <PageHero
        eyebrow="AURZIVO ENERGY"
        title="Powering a"
        highlight="sustainable future."
        description="Explore solar options for homes and businesses in Pune and PCMC. Enquiries are coordinated with an installation partner; site assessment confirms suitability and next steps."
        image="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2000&q=85"
      >
        <div className="page-hero-actions"><a className="button button-green" href="#solar-enquiry">Get Solar Quote <ArrowRight size={16} /></a><span><Sun size={17} /> Pune &amp; PCMC solar enquiries</span></div>
      </PageHero>
      <section className="energy-disclaimer"><div className="container"><span><Check size={17} aria-hidden="true" /></span><p><b>Please note:</b> AURZIVO does not install solar systems. We coordinate enquiries with an installation partner. Final pricing, eligibility and installation depend on site assessment, applicable schemes and approved partners; no savings or installation timelines are guaranteed.</p></div></section>
      <main className="catalog-page">
        {energyCategories.map((category, index) => {
          const Icon = category.icon;
          return (
            <section className={`service-category${index % 2 ? ' category-muted' : ''}`} key={category.title}>
              <div className="container">
                <motion.div className="category-banner" {...scrollRevealProps}>
                  <img className="category-banner-image" src={category.image} alt="" loading="lazy" />
                  <div className="category-banner-shade" />
                  <div className="category-heading"><span className="category-icon"><Icon size={22} aria-hidden="true" /></span><div><p>0{index + 1} / ENERGY</p><h2>{category.title}</h2><span>{category.description}</span></div></div>
                </motion.div>
                <motion.div className="service-grid" {...scrollRevealProps}>{category.services.map((service) => <ServiceCard key={service[0]} service={[...service, category.icon]} category={category.title} division="ENERGY" />)}</motion.div>
              </div>
            </section>
          );
        })}
      </main>
      <section className="solar-enquiry-section" id="solar-enquiry">
        <div className="container solar-enquiry-layout">
          <div className="solar-enquiry-copy"><p className="eyebrow"><span /> Start a solar enquiry</p><h2>Let’s explore what could work for <span>your property.</span></h2><p>Share a few details so the installation partner can understand your enquiry and coordinate the next steps.</p><ul className="check-list"><li><Check size={17} /> Residential and commercial enquiries</li><li><Check size={17} /> Site assessment coordination</li><li><Check size={17} /> Clear follow-up on next steps</li></ul><p className="solar-fineprint">Any assessment, system proposal or installation is subject to partner availability, site conditions and applicable requirements.</p><Link className="text-link" to="/contact">General contact options <ArrowRight size={16} /></Link></div>
          <EnquiryForm variant="solar" title="Request a solar assessment" eyebrow="SOLAR ENQUIRY" />
        </div>
      </section>
    </>
  );
}
