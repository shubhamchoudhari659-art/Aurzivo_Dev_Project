import {MessageCircle} from 'lucide-react';
import {createWhatsAppUrl} from '../data/site.js';

export default function WhatsAppButton() {
  return (
    <a className="whatsapp-float" href={createWhatsAppUrl()} target="_blank" rel="noreferrer" aria-label="Contact AURZIVO on WhatsApp">
      <MessageCircle size={23} aria-hidden="true" /><span>Chat with us</span>
    </a>
  );
}
