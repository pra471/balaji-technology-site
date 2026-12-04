/**
 * Build a WhatsApp `wa.me` URL from a configured phone number, normalizing
 * bare 10-digit Indian mobile numbers to include the `91` country code.
 */
export function formatWhatsappHref(whatsapp: string): string {
  const digits = whatsapp.replace(/\D/g, '');
  const normalized = digits.length === 10 && /^[6-9]/.test(digits) ? `91${digits}` : digits;
  return `https://wa.me/${normalized}`;
}

/** Build a clean `tel:` link preserving an optional leading `+`. */
export function formatTelHref(phone: string): string {
  const normalized = phone.trim().replace(/(?!^\+)[^\d]/g, '');
  return `tel:${normalized}`;
}
