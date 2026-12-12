import {useState} from 'react';
import {ArrowRight, ArrowUpRight, Check, CreditCard, LayoutDashboard, Minus, Plus, Search, Smartphone, Users} from 'lucide-react';
import {Link, useParams} from 'react-router-dom';
import DemoPageScrollReveal from '../../components/DemoPageScrollReveal.jsx';

const demos = {
  'business-website': {
    brand: 'KINFIELD',
    category: 'BUSINESS WEBSITE',
    title: 'A better first impression starts here.',
    description: 'A polished, conversion-ready home for a modern independent business.',
    accent: '#a8ef67',
    features: ['Clear service discovery', 'Trust-building brand story', 'Direct enquiry journey'],
    kind: 'business',
  },
  'landing-page': {
    brand: 'DAYBREAK',
    category: 'CAMPAIGN LANDING PAGE',
    title: 'Make your next big launch count.',
    description: 'A focused campaign page built around one message and one clear next step.',
    accent: '#ffb35c',
    features: ['Single campaign message', 'Fast early-access signup', 'Built for launch conversion'],
    kind: 'landing',
  },
  'portfolio-website': {
    brand: 'MIRA / STUDIO',
    category: 'CREATIVE PORTFOLIO',
    title: 'Selected work. Thoughtfully told.',
    description: 'An editorial portfolio that puts the work first and makes every project easy to explore.',
    accent: '#d6ff5e',
    features: ['Curated project gallery', 'Simple discipline filters', 'A distinctive personal identity'],
    kind: 'portfolio',
  },
  'custom-software': {
    brand: 'NORTHSTAR OPS',
    category: 'CUSTOM SOFTWARE',
    title: 'Make complex work feel simple.',
    description: 'A tailored operations workspace that keeps teams, tasks and decisions in sync.',
    accent: '#66d5ff',
    features: ['Role-based team workspaces', 'Live task visibility', 'Reports shaped around your process'],
    kind: 'software',
  },
  crm: {
    brand: 'TANDEM',
    category: 'CUSTOMER RELATIONSHIP MANAGEMENT',
    title: 'Every relationship, moving forward.',
    description: 'A practical CRM concept for organizing enquiries and following every opportunity.',
    accent: '#8bf0bd',
    features: ['A clear lead pipeline', 'Follow-up ownership', 'Quick customer search'],
    kind: 'crm',
  },
  'billing-inventory': {
    brand: 'TALLY / STOCK',
    category: 'BILLING & INVENTORY',
    title: 'Know what sold. Know what is in stock.',
    description: 'A concise inventory and billing workspace designed for busy retail teams.',
    accent: '#ffc56d',
    features: ['Live stock overview', 'Simple quantity updates', 'Invoice-ready order totals'],
    kind: 'inventory',
  },
  'web-application': {
    brand: 'ORBIT WORKSPACE',
    category: 'WEB APPLICATION',
    title: 'Your whole workflow, one workspace.',
    description: 'A browser-based work hub that brings projects, calendars and team updates together.',
    accent: '#b7a4ff',
    features: ['Connected work views', 'Team-ready project boards', 'Useful progress signals'],
    kind: 'webapp',
  },
  'mobile-app': {
    brand: 'FIELDNOTE',
    category: 'MOBILE APP',
    title: 'A useful idea, right in your pocket.',
    description: 'A mobile-first companion app concept with a clear, thumb-friendly interface.',
    accent: '#ff8eb2',
    features: ['Purpose-built mobile screens', 'Simple in-app navigation', 'Designed around daily habits'],
    kind: 'mobile',
  },
};

const portfolioProjects = [
  {name: 'Quiet Form', type: 'Brand', color: 'sand'},
  {name: 'Field Notes', type: 'Digital', color: 'green'},
  {name: 'Open House', type: 'Campaign', color: 'blue'},
  {name: 'Sunday Objects', type: 'Brand', color: 'green'},
  {name: 'Morrow Journal', type: 'Digital', color: 'sand'},
  {name: 'Good Ground', type: 'Campaign', color: 'blue'},
];

const leads = [
  {name: 'Aarav Mehta', company: 'Pine & Co.', stage: 'New', value: '₹48,000'},
  {name: 'Isha Rao', company: 'Northline Studio', stage: 'Contacted', value: '₹72,000'},
  {name: 'Kabir Shah', company: 'Morrow Retail', stage: 'Proposal', value: '₹1,20,000'},
];

const stockItems = [
  {name: 'Cedar desk lamp', sku: 'LMP-204', price: 2490},
  {name: 'Everyday notebook', sku: 'NTE-118', price: 390},
  {name: 'Canvas carryall', sku: 'BAG-052', price: 1250},
];

function BusinessPreview({selectedService, setSelectedService}) {
  const serviceDetails = {
    Strategy: 'A clear plan shaped around your business goals.',
    Design: 'A distinctive visual identity your customers remember.',
    Development: 'A fast, accessible website built to grow with you.',
    Growth: 'Useful insights that help turn visits into enquiries.',
  };
  return (
    <div className="service-preview-site">
      <div className="service-preview-site-nav"><b>KINFIELD <i>STUDIO</i></b><span>About</span><span>Services</span><span>Our approach</span><Link to="/contact">Start a project <ArrowUpRight /></Link></div>
      <div className="service-preview-site-hero"><div><small>BUILT AROUND YOUR BUSINESS</small><strong>Good work<br />starts with<br /><em>a clear idea.</em></strong><p>A welcoming website for thoughtful businesses ready for their next chapter.</p><button type="button" onClick={() => setSelectedService('Development')}>Explore services <ArrowRight /></button></div><div className="service-preview-building"><span /><i /><b>01</b></div></div>
      <div className="service-preview-site-footer" role="group" aria-label="Explore business services">{Object.keys(serviceDetails).map((service) => <button type="button" className={selectedService === service ? 'is-active' : ''} aria-pressed={selectedService === service} onClick={() => setSelectedService(service)} key={service}>{service}</button>)}</div>
      <p className="business-preview-detail" role="status">{serviceDetails[selectedService]}</p>
    </div>
  );
}

function LandingPreview({joined, onJoin}) {
  const [ritual, setRitual] = useState('Calm');
  const ritualCopy = {
    Calm: ['Make space', 'for better days.', 'Thoughtful tools to help you start focused, calm and ready.'],
    Focus: ['Find your', 'clear moment.', 'A simple daily ritual for ideas, deep work and your next big thing.'],
    Restore: ['Come back', 'to yourself.', 'Small, considered prompts to make room for a slower start.'],
  };
  return (
    <div className="service-preview-landing">
      <div className="landing-preview-nav"><b>DAYBREAK<span>®</span></b><span>Made for your morning.</span><button type="button">Our story</button></div>
      <div className="landing-preview-content"><p>MEET YOUR NEW DAILY RITUAL</p><h3>{ritualCopy[ritual][0]}<br /><em>{ritualCopy[ritual][1]}</em></h3><span>{ritualCopy[ritual][2]}</span><div className="landing-preview-product"><span>DAYBREAK<br />01 / EVERYDAY</span><i>01</i></div></div>
      <div className="landing-preview-options" role="group" aria-label="Choose a daily ritual">{Object.keys(ritualCopy).map((item) => <button type="button" className={ritual === item ? 'is-active' : ''} aria-pressed={ritual === item} onClick={() => setRitual(item)} key={item}>{item}</button>)}</div>
      <form className="landing-preview-form" onSubmit={(event) => {event.preventDefault(); onJoin();}}><input aria-label="Early access email" type="email" placeholder="Your email address" required /><button type="submit">{joined ? 'You’re on the list' : 'Get early access'} <ArrowRight /></button></form>
    </div>
  );
}

function PortfolioPreview({filter, setFilter}) {
  const visibleProjects = portfolioProjects.filter((project) => filter === 'All' || project.type === filter);
  return (
    <div className="service-preview-portfolio">
      <div className="portfolio-preview-head"><b>MIRA / STUDIO</b><span>Independent designer & art director</span><Link to="/contact">Let’s talk <ArrowUpRight /></Link></div>
      <div className="portfolio-preview-intro"><small>SELECTED WORK — 2022 / 2025</small><strong>Making ideas<br />feel <em>inevitable.</em></strong></div>
      <div className="portfolio-preview-filters" role="group" aria-label="Filter portfolio projects">{['All', 'Brand', 'Digital', 'Campaign'].map((item) => <button type="button" className={filter === item ? 'is-active' : ''} aria-pressed={filter === item} onClick={() => setFilter(item)} key={item}>{item}</button>)}</div>
      <div className="portfolio-preview-grid">{visibleProjects.map((project) => <article className={`portfolio-art portfolio-art-${project.color}`} key={project.name}><i /><b>{project.name}</b><span>{project.type} / 2025</span></article>)}</div>
    </div>
  );
}

function SoftwarePreview({view, setView}) {
  const [creatingTask, setCreatingTask] = useState(false);
  const [taskName, setTaskName] = useState('');
  const [createdTasks, setCreatedTasks] = useState([]);
  const tasks = view === 'Overview'
    ? [['Website refresh', 'Design review', 'In progress'], ['Client onboarding', 'Operations', 'On track'], ['Quarterly report', 'Finance', 'Needs review']]
    : view === 'Tasks'
      ? [['Supplier portal', 'Product', 'In progress'], ['Mobile release', 'Engineering', 'On track'], ['Renewal workflow', 'Operations', 'Needs review']]
      : [['Delivery health', 'Operations', 'On track'], ['Team capacity', 'People', 'On track'], ['Open requests', 'Support', 'In progress']];
  const displayedTasks = [...createdTasks, ...tasks];
  return (
    <div className="service-preview-software">
      <aside><b>n.</b><button aria-label="Dashboard"><LayoutDashboard /></button><button aria-label="Team"><Users /></button><button aria-label="Reports"><CreditCard /></button><small>●</small></aside>
      <div className="software-preview-main"><header><span>NORTHSTAR OPS <i>/ Workspace</i></span><b>AM</b></header><div className="software-preview-title"><div><small>MONDAY, 12 MAY</small><h3>{view === 'Reports' ? 'Team pulse' : 'Good morning, Alex'}</h3></div><button type="button" aria-expanded={creatingTask} onClick={() => setCreatingTask((open) => !open)}>{creatingTask ? 'Cancel' : '+ Create task'}</button></div><div className="software-preview-metrics"><span><small>Open tasks</small><b>18 <i>+3 this week</i></b></span><span><small>On track</small><b>86%</b></span><span><small>Team capacity</small><b>7 / 9</b></span></div><div className="software-preview-tabs">{['Overview', 'Tasks', 'Reports'].map((item) => <button type="button" className={view === item ? 'is-active' : ''} onClick={() => setView(item)} key={item}>{item}</button>)}</div>{creatingTask && <form className="software-preview-task-form" onSubmit={(event) => {event.preventDefault(); if (!taskName.trim()) return; setCreatedTasks((current) => [[taskName.trim(), 'My team', 'New'], ...current]); setTaskName(''); setCreatingTask(false);}}><input aria-label="New task name" required value={taskName} onChange={(event) => setTaskName(event.target.value)} placeholder="Name this workstream" /><button type="submit">Add task</button></form>}<div className="software-preview-table"><div><span>WORKSTREAM</span><span>TEAM</span><span>STATUS</span></div>{displayedTasks.map(([task, team, status], index) => <div key={`${task}-${index}`}><b>{task}</b><span>{team}</span><em>{status}</em></div>)}</div></div>
    </div>
  );
}

function CrmPreview({stage, setStage, search, setSearch}) {
  const [leadList, setLeadList] = useState(leads);
  const [addingLead, setAddingLead] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadCompany, setLeadCompany] = useState('');
  const stageLeads = leadList.filter((lead) => (stage === 'All' || lead.stage === stage) && `${lead.name} ${lead.company}`.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="service-preview-crm">
      <header><b><span>t</span> tandem</b><div><button aria-label="Search"><Search /></button><b>JD</b></div></header>
      <div className="crm-preview-heading"><div><small>SALES / PIPELINE</small><h3>Opportunities</h3></div><button type="button" aria-expanded={addingLead} onClick={() => setAddingLead((open) => !open)}>{addingLead ? 'Cancel' : '+ New lead'}</button></div>
      <div className="crm-preview-summary"><span><small>Pipeline value</small><b>₹4,86,000</b></span><span><small>Open deals</small><b>24</b></span><span><small>Won this month</small><b>08</b></span></div>
      {addingLead && <form className="crm-preview-add-form" onSubmit={(event) => {event.preventDefault(); if (!leadName.trim() || !leadCompany.trim()) return; setLeadList((current) => [{name: leadName.trim(), company: leadCompany.trim(), stage: 'New', value: '—'}, ...current]); setLeadName(''); setLeadCompany(''); setStage('All'); setSearch(''); setAddingLead(false);}}><input aria-label="Lead name" required value={leadName} onChange={(event) => setLeadName(event.target.value)} placeholder="Contact name" /><input aria-label="Lead company" required value={leadCompany} onChange={(event) => setLeadCompany(event.target.value)} placeholder="Company" /><button type="submit">Save lead</button></form>}
      <div className="crm-preview-controls">{['All', 'New', 'Contacted', 'Proposal'].map((item) => <button type="button" className={stage === item ? 'is-active' : ''} onClick={() => setStage(item)} key={item}>{item}</button>)}<input aria-label="Search leads" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search leads" /></div>
      <div className="crm-preview-leads">{stageLeads.map((lead) => <article key={lead.name}><span>{lead.name.split(' ').map((word) => word[0]).join('')}</span><div><b>{lead.name}</b><small>{lead.company}</small></div><em>{lead.stage}</em><strong>{lead.value}</strong></article>)}</div>
    </div>
  );
}

function InventoryPreview({quantities, updateQuantity}) {
  const [showInvoice, setShowInvoice] = useState(false);
  const subtotal = stockItems.reduce((sum, item, index) => sum + item.price * quantities[index], 0);
  const gst = Math.round(subtotal * 0.18);
  const invoiceItems = stockItems.map((item, index) => ({...item, quantity: quantities[index]})).filter((item) => item.quantity > 0);
  const formatCurrency = (amount) => `₹${amount.toLocaleString('en-IN')}`;
  return (
    <div className="service-preview-inventory">
      <header><b><span>ledger</span> / STOCK</b><button type="button" aria-expanded={showInvoice} onClick={() => setShowInvoice((visible) => !visible)}>{showInvoice ? 'Hide sample' : 'Create invoice'} <ArrowRight /></button></header>
      <div className="inventory-preview-title"><div><small>MONDAY, 12 MAY 2025</small><h3>Inventory overview</h3></div><span><i /> All systems synced</span></div>
      <div className="inventory-preview-metrics"><span><small>Stock value</small><b>₹8,42,650</b></span><span><small>Items in stock</small><b>1,284</b></span><span><small>Needs attention</small><b>06</b></span></div>
      <div className="inventory-preview-table"><div><span>PRODUCT</span><span>SKU</span><span>PRICE</span><span>QTY</span></div>{stockItems.map((item, index) => <div key={item.sku}><b>{item.name}</b><span>{item.sku}</span><strong>₹{item.price.toLocaleString('en-IN')}</strong><span className="inventory-quantity"><button aria-label={`Remove one ${item.name}`} type="button" onClick={() => updateQuantity(index, -1)}><Minus /></button>{quantities[index]}<button aria-label={`Add one ${item.name}`} type="button" onClick={() => updateQuantity(index, 1)}><Plus /></button></span></div>)}</div>
      <footer><span>Selected items total</span><b>₹{subtotal.toLocaleString('en-IN')}</b></footer>
      {showInvoice && <section className="inventory-invoice-preview" aria-label="Sample invoice preview">
        <div className="inventory-invoice-heading"><div><small>SAMPLE INVOICE</small><h4>Sales invoice</h4></div><span>DEMO · NOT FOR PAYMENT</span></div>
        <div className="inventory-invoice-meta"><div><small>INVOICE NO.</small><b>INV-DEMO-014</b></div><div><small>ISSUED</small><b>12 May 2025</b></div><div><small>DUE DATE</small><b>19 May 2025</b></div></div>
        <div className="inventory-invoice-parties"><div><small>FROM</small><b>Ledger / Stock</b><span>Retail Operations · Pune</span></div><div><small>BILL TO</small><b>Aarav Mehta</b><span>Greenfield Studio · Pune</span></div></div>
        {invoiceItems.length > 0
          ? <table className="inventory-invoice-lines"><thead><tr><th>ITEM</th><th>QTY</th><th>RATE</th><th>AMOUNT</th></tr></thead><tbody>{invoiceItems.map((item) => <tr key={item.sku}><td>{item.name}</td><td>{item.quantity}</td><td>{formatCurrency(item.price)}</td><td>{formatCurrency(item.price * item.quantity)}</td></tr>)}</tbody></table>
          : <p className="inventory-invoice-empty">No items selected to invoice.</p>}
        <div className="inventory-invoice-totals"><div><span>Subtotal</span><b>{formatCurrency(subtotal)}</b></div><div><span>GST (18%)</span><b>{formatCurrency(gst)}</b></div><div className="inventory-invoice-grand-total"><span>Total due</span><b>{formatCurrency(subtotal + gst)}</b></div></div>
        <p className="inventory-invoice-note">Sample invoice for demonstration only. No payment is requested.</p>
      </section>}
    </div>
  );
}

function WebAppPreview({view, setView}) {
  const [projectCount, setProjectCount] = useState(0);
  const items = view === 'Projects'
    ? [['Website relaunch', 'Design', '68%'], ['Customer portal', 'Development', '42%'], ['Brand system', 'Research', '91%']]
    : view === 'Calendar'
      ? [['Team stand-up', 'Today · 10:30', '30 min'], ['Client review', 'Today · 14:00', '45 min'], ['Sprint planning', 'Tomorrow · 09:00', '60 min']]
      : [['Sprint 08', '6 team members', 'On track'], ['Sprint 09', '4 team members', 'Planning'], ['Website beta', '3 team members', 'Review']];
  const visibleItems = projectCount ? [[`New project ${projectCount}`, 'Workspace', 'Draft'], ...items] : items;
  return (
    <div className="service-preview-webapp">
      <aside><b>orbit</b>{['Overview', 'Projects', 'Calendar'].map((item) => <button type="button" className={view === item ? 'is-active' : ''} onClick={() => setView(item)} key={item}><span />{item}</button>)}<small>WORKSPACE</small><p>Acme Creative</p></aside>
      <div className="webapp-preview-main"><header><span>Workspace / {view}</span><b>JD</b></header><div className="webapp-preview-welcome"><div><small>YOUR WORKSPACE</small><h3>{view === 'Calendar' ? 'The week, in view.' : 'Make room for good work.'}</h3></div><button type="button" onClick={() => setProjectCount((count) => count + 1)}>+ New project</button></div>{projectCount > 0 && <p className="webapp-preview-notice" role="status">Project added to your workspace.</p>}<div className="webapp-preview-cards"><span><small>Active projects</small><b>{12 + projectCount}</b><i>↑ 2 this month</i></span><span><small>Team capacity</small><b>84%</b><i>Across 6 people</i></span><span><small>Next milestone</small><b>2 days</b><i>Website beta</i></span></div><h4>{view === 'Calendar' ? 'Upcoming' : 'In your workspace'}</h4><div className="webapp-preview-list">{visibleItems.map(([name, meta, status]) => <article key={name}><span className="webapp-list-icon">{name.slice(0, 1)}</span><b>{name}</b><small>{meta}</small><em>{status}</em></article>)}</div></div>
    </div>
  );
}

function MobilePreview({tab, setTab}) {
  const screens = {
    Today: ['Your day, in focus.', '3 things to get done', 'Design review', 'Prepare a project update', 'Take a proper break'],
    Notes: ['Ideas worth keeping.', 'Quick note', 'A simpler onboarding flow', 'Things to ask the team', 'Weekend reading list'],
    Profile: ['Small steps add up.', 'This week', '4 day streak', '12 notes saved', '3 goals in progress'],
  };
  return (
    <div className="service-preview-mobile-stage"><div className="mobile-demo-glow" /><div className="mobile-demo-device"><div className="mobile-demo-camera" /><header><span>9:41</span><span>● ● ▰</span></header><div className="mobile-demo-content"><small>FIELDNOTE / {tab.toUpperCase()}</small><h3>{screens[tab][0]}</h3><p>{screens[tab][1]}</p>{screens[tab].slice(2).map((item, index) => <article key={item}><span>{String(index + 1).padStart(2, '0')}</span><b>{item}</b><i>↗</i></article>)}</div><nav>{['Today', 'Notes', 'Profile'].map((item) => <button type="button" className={tab === item ? 'is-active' : ''} onClick={() => setTab(item)} key={item}><span>{item === 'Today' ? '◷' : item === 'Notes' ? '▤' : '◉'}</span>{item}</button>)}</nav></div><div className="mobile-demo-note"><Smartphone /><span>One thoughtful screen at a time.</span></div></div>
  );
}

export default function DigitalServiceDemo() {
  const {serviceId} = useParams();
  const demo = demos[serviceId];
  const [joined, setJoined] = useState(false);
  const [filter, setFilter] = useState('All');
  const [view, setView] = useState('Overview');
  const [stage, setStage] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedBusinessService, setSelectedBusinessService] = useState('Strategy');
  const [quantities, setQuantities] = useState([2, 4, 1]);
  const [mobileTab, setMobileTab] = useState('Today');

  if (!demo) {
    return <main className="digital-service-not-found"><h1>Demo not found</h1><Link to="/digital">Browse digital services <ArrowRight /></Link></main>;
  }

  const updateQuantity = (index, change) => setQuantities((current) => current.map((quantity, itemIndex) => itemIndex === index ? Math.max(0, quantity + change) : quantity));

  return (
    <main className={`digital-service-demo digital-service-demo-${demo.kind}`} style={{'--service-demo-accent': demo.accent}}>
      <DemoPageScrollReveal>
      <nav className="digital-demo-nav"><Link to="/digital" className="digital-demo-back">← Digital services</Link><span>{demo.brand}</span><Link to="/contact">Discuss a project <ArrowUpRight /></Link></nav>
      <header className="digital-demo-hero">
        <div className="digital-demo-copy"><p>{demo.category}</p><h1>{demo.title}</h1><span>{demo.description}</span><div><a className="digital-demo-primary" href="#service-demo-preview">Explore concept <ArrowRight /></a><Link to="/contact">Build something like this <ArrowUpRight /></Link></div><small>Concept demo · Every detail can be tailored to your business</small></div>
        <section className="digital-demo-preview" id="service-demo-preview" aria-label={`${demo.category} concept preview`}>
          {demo.kind === 'business' && <BusinessPreview selectedService={selectedBusinessService} setSelectedService={setSelectedBusinessService} />}
          {demo.kind === 'landing' && <LandingPreview joined={joined} onJoin={() => setJoined(true)} />}
          {demo.kind === 'portfolio' && <PortfolioPreview filter={filter} setFilter={setFilter} />}
          {demo.kind === 'software' && <SoftwarePreview view={view} setView={setView} />}
          {demo.kind === 'crm' && <CrmPreview stage={stage} setStage={setStage} search={search} setSearch={setSearch} />}
          {demo.kind === 'inventory' && <InventoryPreview quantities={quantities} updateQuantity={updateQuantity} />}
          {demo.kind === 'webapp' && <WebAppPreview view={view} setView={setView} />}
          {demo.kind === 'mobile' && <MobilePreview tab={mobileTab} setTab={setMobileTab} />}
        </section>
      </header>
      <section className="digital-demo-features" id="service-demo-features">
        <div><p>BUILT FOR THE WAY YOU WORK</p><h2>A considered experience,<br /><em>from first click to everyday use.</em></h2></div>
        <ul>{demo.features.map((feature) => <li key={feature}><Check />{feature}</li>)}</ul>
      </section>
      <section className="digital-demo-cta"><div><small>YOUR NEXT DIGITAL PROJECT</small><h2>Like this direction?</h2><p>Tell us what you’re building. We’ll shape the right solution around your goals.</p></div><Link to="/contact">Start a conversation <ArrowRight /></Link></section>
      </DemoPageScrollReveal>
    </main>
  );
}
