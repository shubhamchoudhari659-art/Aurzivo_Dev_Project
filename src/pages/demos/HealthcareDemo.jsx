import {useState} from 'react';
import {ArrowRight, CalendarDays, HeartPulse, Menu, Phone, ShieldCheck, Stethoscope, X} from 'lucide-react';
import {Link} from 'react-router-dom';
import DemoPageScrollReveal from '../../components/DemoPageScrollReveal.jsx';

const specialists = [
  ['General Medicine', 'Everyday care for the whole family', '12 doctors'],
  ['Cardiology', 'Advanced heart health and diagnosis', '8 specialists'],
  ['Orthopaedics', 'Movement, joints and rehabilitation', '6 specialists'],
  ['Paediatrics', 'Thoughtful care for growing families', '7 specialists'],
  ['Dermatology', 'Skin health, from consultation to care', '5 specialists'],
  ['Women’s Health', 'Personalised support through every stage', '9 specialists'],
];

export default function HealthcareDemo() {
  const [navOpen, setNavOpen] = useState(false);
  const [selectedSpeciality, setSelectedSpeciality] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');
  const [visitType, setVisitType] = useState('In clinic');
  const [requested, setRequested] = useState(false);

  return (
    <main className="health-demo demo-page">
      <DemoPageScrollReveal>
      <nav className="health-nav" aria-label="Healthcare demo navigation">
        <Link className="health-brand" to="/demos/healthcare"><span><HeartPulse /></span><div><b>ARC</b><small>MEDICAL CENTRE</small></div></Link>
        <button type="button" aria-label="Toggle menu" onClick={() => setNavOpen((open) => !open)}>{navOpen ? <X /> : <Menu />}</button>
        <div className={navOpen ? 'is-open' : ''}><a href="#health-specialities">Specialities</a><a href="#health-doctors">Our Doctors</a><a href="#health-care">Patient Care</a><a className="health-nav-cta" href="#health-appointment">Book Appointment</a></div>
      </nav>
      <header className="health-hero"><img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1800&q=88" alt="Modern healthcare clinic" fetchPriority="high" /><div className="health-hero-shade" /><div className="health-hero-copy"><p><span /> CARE WITH CLARITY</p><h1>Care that sees<br />the <em>whole you.</em></h1><span>Thoughtful specialists, modern diagnostics and a care team that stays beside you.</span><div><a href="#health-appointment">Book an Appointment <ArrowRight /></a><a href="tel:+910000000000"><Phone /> +91 00000 00000</a></div></div></header>
      <section className="health-trust"><div><ShieldCheck /><span><b>Trusted expertise</b><small>Accredited clinical team</small></span></div><div><Stethoscope /><span><b>Complete care</b><small>Diagnosis to recovery</small></span></div><div><CalendarDays /><span><b>Easy scheduling</b><small>Appointments within 24 hours</small></span></div></section>
      <section className="health-specialities" id="health-specialities"><div className="health-section-heading"><div><p>OUR SPECIALITIES</p><h2>Expert care, <em>connected.</em></h2></div><span>Choose a department to begin</span></div><div className="health-speciality-grid">{specialists.map(([name, detail, count]) => <button type="button" className={selectedSpeciality === name ? 'is-selected' : ''} aria-pressed={selectedSpeciality === name} onClick={() => {setSelectedSpeciality(name); setAppointmentTime('');}} key={name}><span><Stethoscope /></span><b>{name}</b><p>{detail}</p><small>{count}</small><ArrowRight /></button>)}</div>{selectedSpeciality && <div className="health-slot-picker"><div><small>AVAILABLE WITH {selectedSpeciality.toUpperCase()}</small><b>Choose a convenient time</b></div>{['Today · 4:30 PM', 'Tomorrow · 9:15 AM', 'Tomorrow · 11:00 AM'].map((time) => <button type="button" className={appointmentTime === time ? 'is-active' : ''} aria-pressed={appointmentTime === time} onClick={() => setAppointmentTime(time)} key={time}>{time}</button>)}</div>}</section>
      <section className="health-doctors" id="health-doctors"><div className="health-doctors-image"><img src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=1000&q=84" alt="Experienced medical doctor" loading="lazy" /></div><div><p>YOUR CARE TEAM</p><h2>Specialists who listen.</h2><span>Our doctors combine clinical depth with clear, compassionate communication, so you always understand the next step.</span><ul><li><ShieldCheck /> Evidence-led treatment</li><li><HeartPulse /> Personalised care plans</li><li><CalendarDays /> Coordinated follow-ups</li></ul></div></section>
      <section className="health-appointment" id="health-appointment"><div><p>REQUEST AN APPOINTMENT</p><h2>{requested ? 'Request received.' : 'Let us find the right care.'}</h2></div>{requested ? <p className="health-requested" role="status">Your {visitType.toLowerCase()} request for {selectedSpeciality} {appointmentTime ? `at ${appointmentTime}` : ''} is with our care coordinator. We’ll be in touch to confirm.</p> : <form onSubmit={(event) => {event.preventDefault(); setRequested(true);}}><label>Full name<input name="name" required placeholder="Enter your name" /></label><label>Phone number<input name="phone" type="tel" required placeholder="+91" /></label><label>Speciality<select value={selectedSpeciality} onChange={(event) => {setSelectedSpeciality(event.target.value); setAppointmentTime('');}} required><option value="">Select speciality</option>{specialists.map(([name]) => <option key={name}>{name}</option>)}</select></label><label>Visit type<select value={visitType} onChange={(event) => setVisitType(event.target.value)}><option>In clinic</option><option>Video consultation</option></select></label><button type="submit">Request Appointment <ArrowRight /></button></form>}</section>
      <div className="health-id" id="health-care"><b>ARC Medical Centre</b><span>Baner, Pune · Open 24 hours</span></div>
      <Link className="demo-back-link" to="/#website-demos">← Back to AURZIVO demos</Link>
      </DemoPageScrollReveal>
    </main>
  );
}
