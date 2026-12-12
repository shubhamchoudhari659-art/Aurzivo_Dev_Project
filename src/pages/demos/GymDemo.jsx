import {useEffect, useRef, useState} from 'react';
import {ArrowRight, CalendarDays, Check, Clock3, MapPin, Menu, Play, X} from 'lucide-react';
import {Link} from 'react-router-dom';
import DemoPageScrollReveal from '../../components/DemoPageScrollReveal.jsx';

const classes = [
  {
    name: 'Strength',
    category: 'Strength',
    day: 'MON',
    time: '06:30 AM',
    duration: '45 min',
    level: 'All levels',
    description: 'Build lasting power with expert-led progressive lifting.',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=82',
  },
  {
    name: 'HIIT Burn',
    category: 'Conditioning',
    day: 'TUE',
    time: '08:00 AM',
    duration: '40 min',
    level: 'High energy',
    description: 'Fast-paced intervals that leave you stronger every round.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=82',
  },
  {
    name: 'Mobility',
    category: 'Recovery',
    day: 'WED',
    time: '06:00 PM',
    duration: '50 min',
    level: 'All levels',
    description: 'Move freely with guided mobility and recovery work.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=82',
  },
  {
    name: 'Boxing Circuit',
    category: 'Conditioning',
    day: 'THU',
    time: '07:00 PM',
    duration: '45 min',
    level: 'All levels',
    description: 'Build stamina and confidence with coached combinations.',
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=900&q=82',
  },
  {
    name: 'Yoga Flow',
    category: 'Recovery',
    day: 'SAT',
    time: '09:00 AM',
    duration: '55 min',
    level: 'All levels',
    description: 'Reset your body with breath-led strength and mobility.',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=82',
  },
];

const gymStats = [
  {value: 12, suffix: '+', label: 'Expert coaches'},
  {value: 40, suffix: '', label: 'Weekly classes'},
  {value: 4.9, suffix: '', label: 'Member rating', decimal: true},
];

function AnimatedStat({value, suffix, label, decimal, active}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(value);
      return undefined;
    }

    const duration = 1400;
    const startedAt = performance.now();
    let frame;
    function update(now) {
      const progress = Math.min((now - startedAt) / duration, 1);
      setCount(value * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) frame = requestAnimationFrame(update);
    }
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [active, value]);

  const displayedValue = decimal ? count.toFixed(1) : Math.floor(count);
  return <div><b aria-label={`${label}: ${value}${suffix}`}>{displayedValue}{suffix}</b><span>{label}</span></div>;
}

function GymStats() {
  const [active, setActive] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    if (!statsRef.current) return undefined;
    if (!('IntersectionObserver' in window)) {
      setActive(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setActive(true);
      observer.disconnect();
    }, {threshold: 0.25});
    observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="gym-demo-stats" ref={statsRef}>
      {gymStats.map((stat) => <AnimatedStat key={stat.label} {...stat} active={active} />)}
    </div>
  );
}

export default function GymDemo() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState('');
  const [classCategory, setClassCategory] = useState('All');
  const [membershipPlan, setMembershipPlan] = useState('Monthly');
  const visibleClasses = classCategory === 'All' ? classes : classes.filter((item) => item.category === classCategory);
  const membershipPrice = membershipPlan === 'Annual' ? '1,999' : '2,499';

  return (
    <main className="gym-demo demo-page">
      <DemoPageScrollReveal>
      <nav className="gym-demo-nav" aria-label="Gym demo navigation">
        <Link className="gym-demo-brand" to="/demos/gym"><span>V</span><b>VOLT</b></Link>
        <button type="button" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <div className={menuOpen ? 'is-open' : ''}>
          <a href="#gym-classes">Classes</a><a href="#gym-coaches">Coaches</a><a href="#gym-membership">Membership</a>
          <a className="gym-demo-nav-cta" href="#gym-membership">Join Now</a>
        </div>
      </nav>
      <header className="gym-demo-hero">
        <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1800&q=88" alt="Athlete training in a premium gym" fetchPriority="high" />
        <div className="gym-demo-hero-shade" />
        <div className="gym-demo-hero-copy">
          <p><span /> Built for your next level</p>
          <h1>STRONGER<br /><em>EVERY</em> DAY.</h1>
          <div><a className="gym-primary" href="#gym-membership">Start Your 7-Day Trial <ArrowRight /></a><button type="button" onClick={() => document.querySelector('#gym-classes')?.scrollIntoView({behavior: 'smooth'})}><Play fill="currentColor" /> View Classes</button></div>
        </div>
        <GymStats />
      </header>
      <section className="gym-demo-section gym-demo-about" id="gym-coaches">
        <div><p className="gym-kicker">THE VOLT METHOD</p><h2>Training with purpose.<br />Results that <em>last.</em></h2></div>
        <p>From progressive strength coaching to high-energy conditioning, every session is designed around real goals, expert guidance and a community that keeps you moving.</p>
      </section>
      <section className="gym-demo-section gym-demo-classes" id="gym-classes">
        <div className="gym-demo-section-heading"><div><p className="gym-kicker">THIS WEEK</p><h2>Choose Your <em>Session.</em></h2></div></div>
        <div className="gym-class-filters" role="group" aria-label="Filter classes">
          {['All', 'Strength', 'Conditioning', 'Recovery'].map((item) => <button type="button" className={classCategory === item ? 'is-active' : ''} aria-pressed={classCategory === item} onClick={() => setClassCategory(item)} key={item}>{item}</button>)}
          <span>{visibleClasses.length} sessions this week</span>
        </div>
        <div className="gym-class-grid">
          {visibleClasses.map(({name, day, time, duration, level, description, image}, index) => (
            <article key={name} className={selectedClass === name ? 'is-selected' : ''} style={{'--class-image': `url("${image}")`}}>
              <span className="gym-class-number">0{index + 1} <i /> {day} · VOLT TRAINING</span>
              <span className="gym-class-level">{level}</span>
              <div className="gym-class-details">
                <h3>{name}</h3>
                <p className="gym-class-description">{description}</p>
                <p className="gym-class-time"><Clock3 /> {time} <i /> {duration}</p>
              </div>
              <button type="button" onClick={() => setSelectedClass(name)}>{selectedClass === name ? <><Check /> Class Selected</> : <>Reserve Your Spot <ArrowRight /></>}</button>
            </article>
          ))}
        </div>
        {selectedClass && <p className="gym-selection-status" role="status"><Check /> {selectedClass} reserved for your trial consultation.</p>}
      </section>
      <section className="gym-demo-membership" id="gym-membership">
        <div><p className="gym-kicker">MEMBERSHIP</p><h2>Make this<br /><em>your year.</em></h2></div>
        <div className="gym-membership-card"><small>MOST POPULAR</small><b>Unlimited</b><div className="gym-plan-options" role="group" aria-label="Membership billing period">{['Monthly', 'Annual'].map((item) => <button type="button" className={membershipPlan === item ? 'is-active' : ''} aria-pressed={membershipPlan === item} onClick={() => setMembershipPlan(item)} key={item}>{item}{item === 'Annual' && <span> SAVE 20%</span>}</button>)}</div><strong><sup>₹</sup>{membershipPrice} <span>/ month</span></strong><ul><li><Check /> All group classes</li><li><Check /> 2 coach sessions</li><li><Check /> Performance tracking</li></ul><button type="button" onClick={() => setSelectedClass(`${membershipPlan} unlimited membership`)}>Claim 7-Day Trial <ArrowRight /></button></div>
      </section>
      <div className="gym-demo-address"><MapPin /> <b>VOLT Studio</b><span>Central Pune</span><CalendarDays /> <span>Open daily, 6 AM - 10 PM</span></div>
      <Link className="demo-back-link" to="/#website-demos">← Back to AURZIVO demos</Link>
      </DemoPageScrollReveal>
    </main>
  );
}
