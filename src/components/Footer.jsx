import {ArrowUpRight, Leaf} from 'lucide-react';
import {Link} from 'react-router-dom';
import {CONTACT_EMAIL, LOCATION, WHATSAPP_DISPLAY, createWhatsAppUrl} from '../data/site.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-cta">
        <div>
          <p>YOUR VISION. OUR SOLUTIONS.</p>
          <h2>Let’s build something great together.</h2>
        </div>
        <Link className="button button-green" data-analytics-event="quote_click" to="/contact">Start a conversation <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
      <div className="container footer-grid">
        <div className="footer-brand-block">
          <Link className="brand footer-brand" to="/">
            <span className="brand-mark"><span>A</span><Leaf size={15} fill="currentColor" aria-hidden="true" /></span>
            <span className="brand-copy"><b>AURZIVO</b><small>TECHNOLOGY. CREATIVITY. ENERGY.</small></span>
          </Link>
          <p>Digital solutions, creative services and solar enquiry coordination for individuals and businesses.</p>
          <span className="footer-location">{LOCATION}</span>
        </div>
        <div className="footer-column">
          <h3>Quick links</h3>
          <Link to="/">Home</Link><Link to="/about">About Us</Link><Link to="/digital">Services</Link><Link to="/work">Our Work</Link><Link to="/insights">Insights</Link><Link to="/contact">Contact Us</Link>
        </div>
        <div className="footer-column">
          <h3>Our divisions</h3>
          <Link to="/digital">AURZIVO DIGITAL</Link><Link to="/energy">AURZIVO ENERGY</Link>
          <span>Website Development</span><span>AI Automation</span><span>Photography</span><span>Video Editing</span><span>Digital Marketing</span><span>Solar Solutions</span><span>IT Testing</span>
        </div>
        <div className="footer-column">
          <h3>Get in touch</h3>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <a href={createWhatsAppUrl()} target="_blank" rel="noreferrer">{WHATSAPP_DISPLAY}</a>
          <span className="footer-social-note">Instagram · Facebook · LinkedIn (coming soon)</span>
        </div>
      </div>
      <div className="container footer-legal"><span>© {new Date().getFullYear()} AURZIVO. All Rights Reserved.</span><span>Technology. Creativity. Energy.</span></div>
    </footer>
  );
}
