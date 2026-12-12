import {useState} from 'react';
import {ArrowRight, Bath, BedDouble, Building2, Heart, MapPin, Menu, Ruler, X} from 'lucide-react';
import {Link} from 'react-router-dom';
import DemoPageScrollReveal from '../../components/DemoPageScrollReveal.jsx';

const properties = [
  {name: 'Azure Residence', location: 'Baner, Pune', type: 'Contemporary apartment', category: 'Apartment', listing: 'Buy', priceValue: 28500000, price: '₹2.85 Cr', beds: 3, baths: 3, area: '1,920 sq ft', description: 'A light-filled home with considered details and quiet city views.', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=84'},
  {name: 'The Forest House', location: 'Koregaon Park', type: 'Garden residence', category: 'Villa', listing: 'Buy', priceValue: 42000000, price: '₹4.20 Cr', beds: 4, baths: 4, area: '2,740 sq ft', description: 'A warm, private retreat framed by mature trees and natural light.', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=84'},
  {name: 'Skyline Penthouse', location: 'Viman Nagar', type: 'Private penthouse', category: 'Penthouse', listing: 'Buy', priceValue: 56000000, price: '₹5.60 Cr', beds: 4, baths: 5, area: '3,450 sq ft', description: 'Elevated city living with generous entertaining and sunset views.', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=84'},
  {name: 'The Linden Apartment', location: 'Kalyani Nagar', type: 'Furnished city apartment', category: 'Apartment', listing: 'Rent', priceValue: 95000, price: '₹95,000 / month', beds: 2, baths: 2, area: '1,280 sq ft', description: 'A calm, move-in-ready home close to the city’s best cafés.', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=84'},
  {name: 'Garden Court Villa', location: 'Bavdhan', type: 'Private garden villa', category: 'Villa', listing: 'Rent', priceValue: 185000, price: '₹1,85,000 / month', beds: 4, baths: 4, area: '2,500 sq ft', description: 'Room to unwind, with a private garden and a generous terrace.', image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=84'},
];

export default function RealEstateDemo() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [type, setType] = useState('Buy');
  const [locationFilter, setLocationFilter] = useState('All locations');
  const [propertyFilter, setPropertyFilter] = useState('All homes');
  const [budgetFilter, setBudgetFilter] = useState('Any budget');
  const [sortOrder, setSortOrder] = useState('featured');
  const [selectedProperty, setSelectedProperty] = useState('');
  const [savedProperties, setSavedProperties] = useState([]);
  const [requestSent, setRequestSent] = useState(false);
  const budgetOptions = type === 'Rent' ? ['Any budget', 'Under ₹1 lakh', '₹1–2 lakh', '₹2 lakh+'] : ['Any budget', 'Under ₹3 Cr', '₹3–5 Cr', '₹5 Cr+'];
  const filteredProperties = properties.filter((property) => {
    if (type === 'Sell' || property.listing !== type) return false;
    if (locationFilter !== 'All locations' && property.location !== locationFilter) return false;
    if (propertyFilter !== 'All homes' && property.category !== propertyFilter) return false;
    if (budgetFilter === 'Under ₹3 Cr' && property.priceValue >= 30000000) return false;
    if (budgetFilter === '₹3–5 Cr' && (property.priceValue < 30000000 || property.priceValue > 50000000)) return false;
    if (budgetFilter === '₹5 Cr+' && property.priceValue < 50000000) return false;
    if (budgetFilter === 'Under ₹1 lakh' && property.priceValue >= 100000) return false;
    if (budgetFilter === '₹1–2 lakh' && (property.priceValue < 100000 || property.priceValue > 200000)) return false;
    if (budgetFilter === '₹2 lakh+' && property.priceValue < 200000) return false;
    return true;
  }).sort((a, b) => sortOrder === 'price-low' ? a.priceValue - b.priceValue : sortOrder === 'price-high' ? b.priceValue - a.priceValue : properties.indexOf(a) - properties.indexOf(b));
  const locations = ['All locations', ...new Set(properties.filter((property) => type === 'Sell' || property.listing === type).map((property) => property.location))];

  return (
    <main className="estate-demo demo-page">
      <DemoPageScrollReveal>
      <nav className="estate-demo-nav" aria-label="Real estate demo navigation">
        <Link className="estate-demo-brand" to="/demos/real-estate"><span>A</span><b>ATELIER ESTATE</b></Link>
        <button type="button" aria-label="Toggle menu" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X /> : <Menu />}</button>
        <div className={menuOpen ? 'is-open' : ''}><a href="#estate-properties">Properties</a><a href="#estate-about">About</a><a href="#estate-contact">Enquire</a><a className="estate-demo-nav-cta" href="#estate-contact">Private Consultation</a></div>
      </nav>
      <header className="estate-demo-hero">
        <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=88" alt="Luxury contemporary residence" fetchPriority="high" />
        <div className="estate-demo-hero-shade" />
        <div className="estate-demo-hero-copy"><p><span /> CURATED HOMES · PUNE</p><h1>Find your place<br />to <em>belong.</em></h1><span className="estate-hero-description">A thoughtful collection of distinctive homes in Pune&apos;s most sought-after neighbourhoods.</span><a href="#estate-properties">Explore the collection <ArrowRight /></a></div>
        <form className="estate-search" onSubmit={(event) => event.preventDefault()}>
          <div className="estate-search-tabs">{['Buy', 'Rent', 'Sell'].map((item) => <button type="button" className={type === item ? 'is-active' : ''} onClick={() => {setType(item); setLocationFilter('All locations'); setPropertyFilter('All homes'); setBudgetFilter('Any budget');}} key={item}>{item}</button>)}</div>
          <div className="estate-search-fields"><label><span>Location</span><select value={locationFilter} onChange={(event) => setLocationFilter(event.target.value)}>{locations.map((item) => <option key={item}>{item}</option>)}</select></label><label><span>Property type</span><select value={propertyFilter} onChange={(event) => setPropertyFilter(event.target.value)}><option>All homes</option><option>Apartment</option><option>Villa</option><option>Penthouse</option></select></label><label><span>{type === 'Rent' ? 'Monthly budget' : 'Price range'}</span><select value={budgetFilter} onChange={(event) => setBudgetFilter(event.target.value)}>{budgetOptions.map((item) => <option key={item}>{item}</option>)}</select></label><button type="submit">Search <ArrowRight /></button></div>
        </form>
      </header>
      <section className="estate-demo-section" id="estate-properties">
        <div className="estate-demo-heading"><div><p>THE ATELIER COLLECTION</p><h2>Homes of <em>distinction.</em></h2></div><span><MapPin /> {type === 'Sell' ? 'A private selling service' : `${filteredProperties.length} curated ${type.toLowerCase()} homes`}</span></div>
        {type === 'Sell' ? <div className="estate-seller-panel"><div><p>SELL WITH ATELIER</p><h3>A considered sale, from first viewing to final signature.</h3><span>Request a private valuation and a local advisor will help you plan the next step.</span></div><button type="button" onClick={() => {setSelectedProperty('a private property valuation'); document.querySelector('#estate-contact')?.scrollIntoView({behavior: 'smooth'});}}>Request a valuation <ArrowRight /></button></div> : <><div className="estate-results-toolbar"><span>{filteredProperties.length} homes match your search</span><label>Sort by <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label></div><div className="estate-property-grid">
          {filteredProperties.map((property, index) => (
            <article key={property.name}>
              <div className="estate-property-image"><img src={property.image} alt={property.name} loading="lazy" /><span>{property.listing === 'Rent' ? 'For rent' : 'For sale'}</span><b>ATELIER NO. 0{index + 1}</b><button type="button" className={`estate-property-save${savedProperties.includes(property.name) ? ' is-saved' : ''}`} aria-label={`${savedProperties.includes(property.name) ? 'Remove' : 'Save'} ${property.name}`} aria-pressed={savedProperties.includes(property.name)} onClick={() => setSavedProperties((current) => current.includes(property.name) ? current.filter((name) => name !== property.name) : [...current, property.name])}><Heart fill={savedProperties.includes(property.name) ? 'currentColor' : 'none'} /></button></div>
              <div className="estate-property-copy"><p><MapPin /> {property.location}</p><h3>{property.name}</h3><small>{property.type}</small><p className="estate-property-description">{property.description}</p><strong>{property.price}</strong><div><span><BedDouble /> {property.beds} beds</span><span><Bath /> {property.baths} baths</span><span><Ruler /> {property.area}</span></div><button type="button" onClick={() => {setSelectedProperty(property.name); document.querySelector('#estate-contact')?.scrollIntoView({behavior: 'smooth'});}}>Discover this home <ArrowRight /></button></div>
            </article>
          ))}
        </div>{filteredProperties.length === 0 && <p className="estate-no-results">No homes match these filters. Try a different area or budget.</p>}</>}
      </section>
      <section className="estate-demo-about" id="estate-about"><div><p>THE ATELIER APPROACH</p><h2>Property is personal.</h2></div><p>We combine local intelligence, thoughtful curation and discreet advisory to help you find a home that feels entirely your own.</p></section>
      <section className="estate-demo-contact" id="estate-contact"><Building2 /><div><p>PRIVATE VIEWING</p><h2>{requestSent ? 'Your request is noted.' : selectedProperty ? `Enquire about ${selectedProperty}` : 'Find something exceptional?'}</h2>{requestSent && <small role="status">A property advisor will follow up to discuss the next step.</small>}</div><button type="button" onClick={() => setRequestSent(true)}>{requestSent ? 'Request received' : 'Request a Call'} <ArrowRight /></button></section>
      <Link className="demo-back-link estate-back" to="/#website-demos">← Back to AURZIVO demos</Link>
      </DemoPageScrollReveal>
    </main>
  );
}
