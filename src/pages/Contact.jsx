import {ArrowUpRight, Mail, MapPin, MessageCircle, PhoneCall} from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import SEO from '../components/SEO.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';
import {CONTACT_EMAIL, LOCATION, WHATSAPP_DISPLAY, createPhoneUrl, createWhatsAppUrl} from '../data/site.js';
import {SEO_PAGES} from '../data/seoPages.js';

export default function Contact() {
  return (
    <>
      <SEO {...SEO_PAGES.contact} />
      <PageHero eyebrow="CONTACT AURZIVO" title="Let’s build something" highlight="great together." description="Have a business idea, a creative project or plans to explore solar energy? Let’s discuss how AURZIVO can help." />
      <main className="contact-page section-wrap">
        <div className="container contact-layout">
          <div className="contact-copy">
            <p className="eyebrow"><span /> Start a conversation</p>
            <h2>Tell us what you’re <span>planning.</span></h2>
            <p>Share the details of your enquiry. We’ll follow up using the contact information you provide.</p>
            <a className="contact-method" href={`mailto:${CONTACT_EMAIL}`}><span><Mail size={19} /></span><span><small>Email</small><b>{CONTACT_EMAIL}</b></span><ArrowUpRight size={16} /></a>
            <a className="contact-method" href={createPhoneUrl()}><span><PhoneCall size={19} /></span><span><small>Call</small><b>{WHATSAPP_DISPLAY}</b></span><ArrowUpRight size={16} /></a>
            <a className="contact-method" href={createWhatsAppUrl()} target="_blank" rel="noreferrer"><span><MessageCircle size={19} /></span><span><small>WhatsApp</small><b>{WHATSAPP_DISPLAY}</b></span><ArrowUpRight size={16} /></a>
            <div className="contact-location"><MapPin size={19} /><span><b>Business location</b><small>{LOCATION}</small></span></div>
            <a className="contact-website" href="https://aurzivo.com" target="_blank" rel="noreferrer">aurzivo.com <ArrowUpRight size={14} /></a>
          </div>
          <EnquiryForm title="Tell us about your project" />
        </div>
      </main>
    </>
  );
}
