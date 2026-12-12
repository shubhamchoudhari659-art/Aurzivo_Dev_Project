import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {createWhatsAppUrl} from '../data/site.js';

export default function ServiceCard({service, category, division, demoTo}) {
  const [title, description, ServiceIcon] = service;
  const message = `Hi AURZIVO, I’m interested in ${title}${category ? ` (${category})` : ''} from AURZIVO ${division}. Please share more details.`;

  return (
    <article className="service-card">
      <span className="service-card-icon"><ServiceIcon size={20} aria-hidden="true" /></span>
      <div>
        <p className="service-card-kicker">{category}</p>
        <h3>{title}</h3>
        <p className="service-card-description">{description}</p>
      </div>
      <div className="service-card-actions">
        {demoTo && <Link className="service-card-demo" to={demoTo}>View demo <ArrowRight size={14} aria-hidden="true" /></Link>}
        <a className="service-card-link" href={createWhatsAppUrl(message)} target="_blank" rel="noreferrer">
          Enquire on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
