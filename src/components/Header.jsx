import {useEffect, useState} from 'react';
import {Link, NavLink, useLocation} from 'react-router-dom';
import {ArrowUpRight, ChevronDown, Leaf, Menu, X} from 'lucide-react';
import {createWhatsAppUrl} from '../data/site.js';
import WhatsAppIcon from './WhatsAppIcon.jsx';

const navigation = [
  {label: 'Home', to: '/'},
  {label: 'About Us', to: '/about'},
  {label: 'Our Work', to: '/work'},
  {label: 'Contact', to: '/contact'},
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setServicesOpen(false);
      }
    }
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="AURZIVO home">
          <span className="brand-mark"><span>A</span><Leaf size={16} fill="currentColor" aria-hidden="true" /></span>
          <span className="brand-copy"><b>AURZIVO</b><small>TECHNOLOGY. CREATIVITY. ENERGY.</small></span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav id="primary-navigation" className={`primary-navigation${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <div className={`nav-services${servicesOpen ? ' is-open' : ''}`}>
            <button type="button" aria-expanded={servicesOpen} aria-controls="services-menu" onClick={() => setServicesOpen((open) => !open)}>
              Services <ChevronDown size={14} aria-hidden="true" />
            </button>
            {servicesOpen && (
              <div id="services-menu" className="services-dropdown">
                <Link to="/digital"><b>AURZIVO DIGITAL</b><span>Digital solutions, creative media & technology</span></Link>
                <Link to="/energy"><b>AURZIVO ENERGY</b><span>Solar consultation & partner coordination</span></Link>
              </div>
            )}
          </div>
          {navigation.slice(1).map(({label, to}) => <NavLink key={to} to={to}>{label}</NavLink>)}
          <Link className="nav-cta" data-analytics-event="quote_click" to="/contact">Get a Quote <ArrowUpRight size={15} aria-hidden="true" /></Link>
          <a className="nav-whatsapp" href={createWhatsAppUrl()} target="_blank" rel="noreferrer"><WhatsAppIcon size={16} /> WhatsApp <ArrowUpRight size={14} aria-hidden="true" /></a>
        </nav>
      </div>
    </header>
  );
}
