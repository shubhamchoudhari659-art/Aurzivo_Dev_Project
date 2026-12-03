import {createWhatsAppUrl} from '../data/site.js';
import WhatsAppIcon from './WhatsAppIcon.jsx';

export default function WhatsAppButton() {
  return (
    <a className="whatsapp-float" href={createWhatsAppUrl()} target="_blank" rel="noreferrer" aria-label="Contact AURZIVO on WhatsApp">
      <WhatsAppIcon size={20} /><span>Chat with us</span>
    </a>
  );
}
