import { SITE_CONFIG } from '@/content/site';

export interface WhatsAppBookingPayload {
  serviceType: string;
  propertyType: string;
  city: string;
  preferredTime: string;
  note?: string;
  contextItem?: string;
}

export function buildWhatsAppMessage(payload: WhatsAppBookingPayload): string {
  const lines = [
    `Hello Fire Guard team, I would like to book a fire safety consultation.`,
    '',
    `Service Type: ${payload.serviceType}`,
    `Property Type: ${payload.propertyType}`,
    `City: ${payload.city.trim()}`,
    `Preferred Time: ${payload.preferredTime}`,
  ];

  if (payload.contextItem) {
    lines.push(`Item / Reference: ${payload.contextItem}`);
  }
  if (payload.note && payload.note.trim()) {
    lines.push(`Notes: ${payload.note.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(payload: WhatsAppBookingPayload): string {
  const text = encodeURIComponent(buildWhatsAppMessage(payload));
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}
