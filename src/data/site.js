export const SITE_URL = 'https://aurzivo.com';
export const CONTACT_EMAIL = 'shubhamchoudhari0703@gmail.com';
export const WHATSAPP_NUMBER = '918329806085';
export const WHATSAPP_DISPLAY = '+91 83298 06085';
export const LOCATION = 'Pune, Maharashtra, India';

export function createWhatsAppUrl(message = 'Hi AURZIVO, I would like to know more about your services.') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
