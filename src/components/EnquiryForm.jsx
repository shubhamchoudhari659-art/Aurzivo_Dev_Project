import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {trackAnalyticsEvent} from '../data/analytics.js';
import {digitalServiceOptions, energyServiceOptions} from '../data/services.js';

function initialForm(variant) {
  const division = variant === 'solar' ? 'Energy' : 'Digital';
  const options = division === 'Energy' ? energyServiceOptions : digitalServiceOptions;
  return {
    name: '',
    email: '',
    phone: '',
    division,
    service: options[0].name,
    city: '',
    propertyType: '',
    capacity: '',
    message: '',
    faxNumber: '',
  };
}

export default function EnquiryForm({variant = 'general', title, eyebrow = 'START A CONVERSATION'}) {
  const [form, setForm] = useState(() => initialForm(variant));
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const solar = variant === 'solar';
  const options = form.division === 'Energy' ? energyServiceOptions : digitalServiceOptions;
  const groupedOptions = form.division === 'Energy'
    ? [{title: 'Energy services', names: energyServiceOptions.map(({name}) => name)}]
    : undefined;

  function updateField(event) {
    const {name, value} = event.target;
    if (name === 'division') {
      const nextOptions = value === 'Energy' ? energyServiceOptions : digitalServiceOptions;
      setForm((current) => ({...current, division: value, service: nextOptions[0].name}));
      return;
    }
    setForm((current) => ({...current, [name]: value}));
  }

  async function submitEnquiry(event) {
    event.preventDefault();
    setSubmitting(true);
    setStatus({type: 'pending', message: 'Sending your enquiry…'});

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'We could not send your enquiry.');
      trackAnalyticsEvent('generate_lead', {
        form_name: variant,
        division: form.division,
        service: form.service,
      });
      setForm(initialForm(variant));
      setStatus({
        type: result.confirmationSent === false && form.email ? 'warning' : 'success',
        message: result.message,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : '';
      setStatus({
        type: 'error',
        message: message === 'Failed to fetch'
          ? 'Cannot reach the enquiry service. Please try again or contact us on WhatsApp.'
          : message || 'We could not send your enquiry. Please try again or contact us on WhatsApp.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="enquiry-form" onSubmit={submitEnquiry}>
      <div className="form-heading">
        <span>{eyebrow}</span>
        <h3>{title || (solar ? 'Request a solar assessment' : 'Tell us about your project')}</h3>
      </div>
      <label>
        Full name
        <input name="name" value={form.name} onChange={updateField} maxLength="100" autoComplete="name" placeholder="Enter your name" required />
      </label>
      {!solar && (
        <div className="form-row">
          <label>
            Email address
            <input type="email" name="email" value={form.email} onChange={updateField} maxLength="254" autoComplete="email" placeholder="you@example.com" required />
          </label>
          <label>
            Phone number <span className="optional">(optional)</span>
            <input type="tel" name="phone" value={form.phone} onChange={updateField} maxLength="40" autoComplete="tel" placeholder="+91" />
          </label>
        </div>
      )}
      {solar ? (
        <>
          <div className="form-row">
            <label>
              Phone number
              <input type="tel" name="phone" value={form.phone} onChange={updateField} maxLength="40" autoComplete="tel" placeholder="+91" required />
            </label>
            <label>
              City
              <input name="city" value={form.city} onChange={updateField} maxLength="100" autoComplete="address-level2" placeholder="Your city" required />
            </label>
          </div>
          <label>
            Email address <span className="optional">(optional, for confirmation)</span>
            <input type="email" name="email" value={form.email} onChange={updateField} maxLength="254" autoComplete="email" placeholder="you@example.com" />
          </label>
          <div className="form-row">
            <label>
              Property type
              <select name="propertyType" value={form.propertyType} onChange={updateField} required>
                <option value="">Select property type</option>
                <option>Home / Residential</option>
                <option>Commercial</option>
                <option>Industrial</option>
                <option>Other</option>
              </select>
            </label>
            <label>
              Required solar capacity
              <select name="capacity" value={form.capacity} onChange={updateField} required>
                <option value="">Select capacity</option>
                <option>1kW</option><option>2kW</option><option>3kW</option>
                <option>5kW</option><option>10kW</option><option>Not sure yet</option>
              </select>
            </label>
          </div>
        </>
      ) : (
        <>
          <div className="form-row">
            <label>
              Interested division
              <select name="division" value={form.division} onChange={updateField}>
                <option>Digital</option>
                <option>Energy</option>
              </select>
            </label>
            <label>
              Service required
              <select name="service" value={form.service} onChange={updateField} required>
                {groupedOptions?.map((group) => (
                  <optgroup key={group.title} label={group.title}>
                    {group.names.map((name) => <option key={name}>{name}</option>)}
                  </optgroup>
                ))}
                {!groupedOptions && options.map(({name}) => <option key={name}>{name}</option>)}
              </select>
            </label>
          </div>
        </>
      )}
      {solar && (
        <label>
          Solar enquiry type
          <select name="service" value={form.service} onChange={updateField} required>
            {energyServiceOptions.map(({name}) => <option key={name}>{name}</option>)}
          </select>
        </label>
      )}
      <label>
        {solar ? 'Message' : 'Project details'}
        <textarea name="message" value={form.message} onChange={updateField} maxLength="4000" rows="4" placeholder={solar ? 'Tell us about the property and your solar requirements.' : 'Tell us a little about your goals and requirements.'} required />
      </label>
      <label className="honeypot" aria-hidden="true">
        Leave this field blank
        <input name="faxNumber" value={form.faxNumber} onChange={updateField} tabIndex="-1" autoComplete="off" />
      </label>
      <button className="button button-green submit-button" type="submit" disabled={submitting}>
        {submitting ? 'Sending…' : solar ? 'Get Solar Quote' : 'Send Enquiry'} <ArrowUpRight size={17} aria-hidden="true" />
      </button>
      {status && <p className={`form-status status-${status.type}`} role="status">{status.message}</p>}
      <p className="form-privacy">
        {solar
          ? 'Add your email to receive an enquiry confirmation. Final pricing, eligibility and installation details depend on site assessment, applicable schemes and approved partners.'
          : 'We will email you a confirmation and contact you soon. Your details are not displayed publicly.'}
      </p>
    </form>
  );
}
