import {useMemo, useState} from 'react';
import {ArrowRight, Heart, Minus, Plus, Search, ShoppingBag, Trash2, X} from 'lucide-react';
import {Link} from 'react-router-dom';
import DemoPageScrollReveal from '../../components/DemoPageScrollReveal.jsx';

const products = [
  {name: 'Sculpt Leather Bag', category: 'Bags', price: 4290, featured: true, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=84'},
  {name: 'Linen Ease Shirt', category: 'Apparel', price: 2490, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=84'},
  {name: 'Form Sunglasses', category: 'Accessories', price: 1890, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=84'},
  {name: 'Studio Sneaker', category: 'Footwear', price: 5590, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=84'},
  {name: 'Everyday Leather Wallet', category: 'Accessories', price: 1590, image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=84'},
  {name: 'Weekend Carryall', category: 'Bags', price: 3790, image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=84'},
  {name: 'Soft Form Knit', category: 'Apparel', price: 3290, image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=84'},
];

export default function EcommerceDemo() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [liked, setLiked] = useState([]);
  const [category, setCategory] = useState('All');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('featured');
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  const filtered = useMemo(() => products
    .filter((product) => (category === 'All' || product.category === category) && `${product.name} ${product.category}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => sortOrder === 'price-low' ? a.price - b.price : sortOrder === 'price-high' ? b.price - a.price : Number(Boolean(b.featured)) - Number(Boolean(a.featured))), [category, query, sortOrder]);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item.name === product.name);
      return existing ? current.map((item) => item.name === product.name ? {...item, quantity: item.quantity + 1} : item) : [...current, {...product, quantity: 1}];
    });
  }

  function changeQuantity(name, delta) {
    setCart((current) => current.map((item) => item.name === name ? {...item, quantity: item.quantity + delta} : item).filter((item) => item.quantity > 0));
  }

  return (
    <main className="shop-demo demo-page">
      <DemoPageScrollReveal>
      <nav className="shop-demo-nav" aria-label="E-commerce demo navigation"><Link className="shop-demo-brand" to="/demos/ecommerce">NŌVA</Link><div><a href="#shop-new">New</a><a href="#shop-products">Women</a><a href="#shop-products">Men</a><a href="#shop-products">Objects</a></div><div className="shop-demo-actions"><button type="button" aria-label={searchOpen ? 'Close product search' : 'Search products'} aria-expanded={searchOpen} onClick={() => setSearchOpen((open) => !open)}><Search /></button><button type="button" aria-label="Shopping bag" onClick={() => setCartOpen(true)}><ShoppingBag /><b>{cart.reduce((sum, item) => sum + item.quantity, 0)}</b></button></div></nav>
      <header className="shop-demo-hero" id="shop-new"><div className="shop-demo-hero-copy"><p>THE NEW FORM <span /> SPRING / 2026</p><h1>Quiet luxury.<br /><em>Bold character.</em></h1><span>Considered essentials, designed to be worn and loved for years.</span><a href="#shop-products">Discover the collection <ArrowRight /></a><small>Complimentary delivery on orders over ₹3,000</small></div><div className="shop-demo-hero-image"><img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=88" alt="Premium modern fashion store" fetchPriority="high" /><span>01 / 04</span><b>OBJECTS FOR<br />EVERYDAY LIVING</b></div></header>
      {searchOpen && <form className="shop-search-bar" onSubmit={(event) => {event.preventDefault(); document.querySelector('#shop-products')?.scrollIntoView({behavior: 'smooth'});}}><Search aria-hidden="true" /><input autoFocus aria-label="Search products" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the collection" /><button type="button" onClick={() => {setQuery(''); setSearchOpen(false);}}>Close</button></form>}
      <section className="shop-demo-products" id="shop-products"><div className="shop-demo-heading"><div><p>CURATED ESSENTIALS</p><h2>New arrivals</h2><span>Thoughtful design, made for your everyday.</span></div><div className="shop-category-tabs" aria-label="Filter products">{['All', 'Bags', 'Apparel', 'Accessories', 'Footwear'].map((item) => <button type="button" className={category === item ? 'is-active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div></div><div className="shop-results-toolbar"><span>{filtered.length} pieces to explore</span><label>Sort by <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label></div><div className="shop-product-grid">{filtered.map((product) => <article key={product.name}><div className="shop-product-image"><img src={product.image} alt={product.name} loading="lazy" /><span className="shop-product-tag">{product.featured ? 'BESTSELLER' : 'NŌVA EDITION'}</span><button type="button" aria-label={`Like ${product.name}`} aria-pressed={liked.includes(product.name)} className={liked.includes(product.name) ? 'is-liked' : ''} onClick={() => setLiked((current) => current.includes(product.name) ? current.filter((name) => name !== product.name) : [...current, product.name])}><Heart fill={liked.includes(product.name) ? 'currentColor' : 'none'} /></button></div><div className="shop-product-copy"><div><p>{product.category}</p><h3>{product.name}</h3></div><strong>₹{product.price.toLocaleString('en-IN')}</strong></div><button className="shop-add-button" type="button" onClick={() => addToCart(product)}>Add to bag <Plus /></button></article>)}</div>{filtered.length === 0 && <p className="shop-no-results">No pieces match that search. Try another style or category.</p>}</section>
      <section className="shop-demo-benefits"><div><b>01</b><span><strong>Complimentary delivery</strong><small>On orders over ₹3,000</small></span></div><div><b>02</b><span><strong>Easy returns</strong><small>Within 14 days</small></span></div><div><b>03</b><span><strong>Personal assistance</strong><small>Our style team is here</small></span></div></section>
      <Link className="demo-back-link shop-back" to="/#website-demos">← Back to AURZIVO demos</Link>
      {cartOpen && <div className="shop-cart-overlay" role="presentation" onMouseDown={() => setCartOpen(false)}><aside className="shop-cart" role="dialog" aria-modal="true" aria-label="Shopping bag" onMouseDown={(event) => event.stopPropagation()}><div className="shop-cart-heading"><h2>Your bag <span>{cart.length}</span></h2><button type="button" aria-label="Close bag" onClick={() => setCartOpen(false)}><X /></button></div>{cart.length === 0 ? <p className="shop-cart-empty">Your bag is waiting.</p> : <div className="shop-cart-items">{cart.map((item) => <article key={item.name}><img src={item.image} alt="" /><div><h3>{item.name}</h3><strong>₹{item.price.toLocaleString('en-IN')}</strong><div><button type="button" aria-label="Decrease quantity" onClick={() => changeQuantity(item.name, -1)}><Minus /></button><span>{item.quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => changeQuantity(item.name, 1)}><Plus /></button><button type="button" aria-label="Remove item" onClick={() => setCart((current) => current.filter((cartItem) => cartItem.name !== item.name))}><Trash2 /></button></div></div></article>)}</div>}<div className="shop-cart-total"><span>Subtotal</span><strong>₹{total.toLocaleString('en-IN')}</strong></div>{checkoutNotice && <p className="shop-checkout-notice" role="status">Demo checkout only — no payment will be taken.</p>}<button className="shop-checkout" type="button" onClick={() => setCheckoutNotice(true)}>Continue to checkout <ArrowRight /></button></aside></div>}
      </DemoPageScrollReveal>
    </main>
  );
}
