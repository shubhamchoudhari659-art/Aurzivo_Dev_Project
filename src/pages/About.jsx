import {Check, Compass, Eye, Lightbulb} from 'lucide-react';
import {motion} from 'framer-motion';
import PageHero from '../components/PageHero.jsx';
import SEO from '../components/SEO.jsx';
import {SEO_PAGES} from '../data/seoPages.js';
import {scrollRevealProps} from '../data/scrollReveal.js';

const values = ['Innovation', 'Quality', 'Transparency', 'Customer Satisfaction', 'Reliability'];

export default function About() {
  return (
    <>
      <SEO {...SEO_PAGES.about} />
      <PageHero
        eyebrow="ABOUT AURZIVO"
        title="Your vision."
        highlight="Our solutions."
        description="A multi-service solutions brand bringing technology, creativity, digital marketing and renewable energy together."
        image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2000&q=85"
      />
      <main className="about-page">
        <section className="section-wrap who-section"><div className="container who-layout"><div><p className="eyebrow eyebrow-dark"><span /> Who we are</p><h2>Practical ideas for a <span>modern world.</span></h2></div><div><p>AURZIVO is a multi-service solutions brand focused on helping individuals, startups and businesses grow.</p><p>We bring together technology, creativity, digital marketing and renewable energy to deliver practical solutions for modern businesses.</p><p>Our goal is simple: make technology accessible, strengthen brands and support a smarter, sustainable future.</p></div></div></section>
        <section className="section-wrap mission-section"><div className="container"><motion.div className="mission-grid" {...scrollRevealProps}><article><span><Compass size={23} /></span><p>OUR MISSION</p><h2>To deliver innovative, reliable and affordable solutions that create real value for our customers.</h2></article><article><span><Eye size={23} /></span><p>OUR VISION</p><h2>To become a trusted partner for digital transformation and clean energy solutions.</h2></article></motion.div></div></section>
        <section className="section-wrap values-section"><div className="container"><div className="section-title"><div><p className="eyebrow eyebrow-dark"><span /> What guides us</p><h2>Values behind the <span>work.</span></h2></div></div><motion.div className="values-grid" {...scrollRevealProps}>{values.map((value) => <div key={value}><span><Check size={17} /></span><b>{value}</b></div>)}</motion.div></div></section>
        <section className="about-disclaimer"><div className="container"><span><Lightbulb size={20} /></span><p>We aim to communicate clearly about our services and scope. Solar enquiries are coordinated with an installation partner; assessments and installations are not performed directly by AURZIVO.</p></div></section>
      </main>
    </>
  );
}
