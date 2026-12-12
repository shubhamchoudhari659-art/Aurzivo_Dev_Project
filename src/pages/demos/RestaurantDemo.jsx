import {useState} from 'react';
import {ArrowRight, CalendarDays, Clock3, MapPin, Menu, Minus, Plus, Users, X} from 'lucide-react';
import {Link} from 'react-router-dom';
import DemoPageScrollReveal from '../../components/DemoPageScrollReveal.jsx';

const menuItems = [
  ['Smoked Burrata', 'Heirloom tomato, basil oil, sourdough', '₹620', 'Small plates'],
  ['Crispy Artichokes', 'Preserved lemon, herbs, whipped feta', '₹540', 'Small plates'],
  ['Truffle Ravioli', 'Wild mushroom, pecorino, brown butter', '₹850', 'Mains'],
  ['Charred Sea Bass', 'Asparagus, lemon beurre blanc', '₹1,180', 'Mains'],
  ['Rosemary Lamb', 'Potato terrine, jus, seasonal greens', '₹1,420', 'Mains'],
  ['Dark Chocolate Torte', 'Sea salt, roasted pear, crème fraîche', '₹490', 'Desserts'],
  ['Ember Cheesecake', 'Vanilla bean, seasonal berries', '₹460', 'Desserts'],
  ['House Citrus Spritz', 'Blood orange, rosemary, sparkling water', '₹360', 'Drinks'],
];

export default function RestaurantDemo() {
  const [navOpen, setNavOpen] = useState(false);
  const [guests, setGuests] = useState(2);
  const [reserved, setReserved] = useState(false);
  const [menuCategory, setMenuCategory] = useState('All');
  const [occasion, setOccasion] = useState('Dinner');
  const visibleMenuItems = menuCategory === 'All' ? menuItems : menuItems.filter((item) => item[3] === menuCategory);

  return (
    <main className="restaurant-demo demo-page">
      <DemoPageScrollReveal>
      <nav className="restaurant-nav" aria-label="Restaurant demo navigation">
        <Link className="restaurant-brand" to="/demos/restaurant"><small>FINE DINING · PUNE</small><b>EMBER</b></Link>
        <button type="button" aria-label="Toggle menu" onClick={() => setNavOpen((open) => !open)}>{navOpen ? <X /> : <Menu />}</button>
        <div className={navOpen ? 'is-open' : ''}><a href="#restaurant-menu">Menu</a><a href="#restaurant-story">Our Story</a><a href="#restaurant-events">Private Events</a><a className="restaurant-nav-cta" href="#restaurant-reserve">Reserve a Table</a></div>
      </nav>
      <header className="restaurant-hero">
        <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=88" alt="Elegant restaurant dining room" fetchPriority="high" />
        <div className="restaurant-hero-shade" />
        <div className="restaurant-hero-copy"><p><span /> SEASONAL · LOCAL · UNFORGETTABLE</p><h1>Where every table<br />tells a <em>story.</em></h1><span className="restaurant-hero-description">A modern expression of Pune, where thoughtful ingredients and warm hospitality meet.</span><a href="#restaurant-reserve">Reserve Your Evening <ArrowRight /></a></div>
      </header>
      <section className="restaurant-intro" id="restaurant-story"><p>TUESDAY - SUNDAY · 7 PM - 12 AM</p><h2>Modern cuisine,<br /><em>timeless hospitality.</em></h2><span>Chef-led menus inspired by the season, prepared with considered ingredients and served in an atmosphere made for lingering.</span></section>
      <section className="restaurant-menu" id="restaurant-menu"><div className="restaurant-section-heading"><div><p>THE EMBER EXPERIENCE</p><h2>From the <em>kitchen</em></h2><span>A seasonal menu, thoughtfully sourced and made to be shared.</span></div><span className="restaurant-menu-season">Seasonal selection · 2026</span></div><div className="restaurant-menu-filters" role="group" aria-label="Filter menu"><div>{['All', 'Small plates', 'Mains', 'Desserts', 'Drinks'].map((item) => <button type="button" className={menuCategory === item ? 'is-active' : ''} aria-pressed={menuCategory === item} onClick={() => setMenuCategory(item)} key={item}>{item}</button>)}</div><span>{visibleMenuItems.length} seasonal dishes</span></div><div className="restaurant-menu-grid">{visibleMenuItems.map(([name, detail, price, category], index) => <article key={name}><span>0{index + 1}<small>{category}</small></span><div><h3>{name}</h3><p>{detail}</p></div><strong>{price}</strong></article>)}</div></section>
      <section className="restaurant-events" id="restaurant-events"><img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=84" alt="Chef presenting a restaurant course" loading="lazy" /><div><p>PRIVATE DINING</p><h2>Gather beautifully.</h2><span>Intimate celebrations, corporate dinners and occasions worth remembering, tailored by our culinary team.</span><a href="#restaurant-reserve">Plan an Event <ArrowRight /></a></div></section>
      <section className="restaurant-reserve" id="restaurant-reserve"><div><p>RESERVATIONS</p><h2>Your table awaits.</h2></div><div className="restaurant-reservation-card">{reserved ? <p className="restaurant-reserved" role="status">Your {occasion.toLowerCase()} request for {guests} {guests === 1 ? 'guest' : 'guests'} has been received. We’ll confirm your table shortly.</p> : <><label><CalendarDays /><span>Date</span><input type="date" defaultValue="2026-12-18" /></label><label><Clock3 /><span>Time</span><select defaultValue="19:30"><option>19:30</option><option>20:00</option><option>20:30</option><option>21:00</option></select></label><label className="restaurant-occasion"><span>Occasion</span><select value={occasion} onChange={(event) => setOccasion(event.target.value)}><option>Dinner</option><option>Birthday</option><option>Anniversary</option><option>Private dining</option></select></label><div className="restaurant-guests"><Users /><span>Guests</span><button type="button" aria-label="Remove guest" onClick={() => setGuests((value) => Math.max(1, value - 1))}><Minus /></button><b>{guests}</b><button type="button" aria-label="Add guest" onClick={() => setGuests((value) => Math.min(12, value + 1))}><Plus /></button></div><button type="button" onClick={() => setReserved(true)}>Find a Table <ArrowRight /></button></>} </div></section>
      <footer className="restaurant-address"><MapPin /><b>Ember Dining</b><span>Law College Road, Pune</span></footer>
      <Link className="demo-back-link" to="/#website-demos">← Back to AURZIVO demos</Link>
      </DemoPageScrollReveal>
    </main>
  );
}
