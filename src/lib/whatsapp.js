// Client-safe WhatsApp helper (no server-only imports).
export const WHATSAPP_NUMBER = '34689507099';

export function whatsappLink(message) {
  return message ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}` : `https://wa.me/${WHATSAPP_NUMBER}`;
}
