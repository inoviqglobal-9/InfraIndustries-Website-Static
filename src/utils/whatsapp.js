import { companyConfig } from '../config/company';

/**
 * Strips non-digit characters and checks if a real international number is configured.
 */
export function getCleanWhatsAppNumber() {
  const raw = companyConfig.whatsappNumber || '';
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 8 ? digits : '';
}

export function isWhatsAppConfigured() {
  return Boolean(getCleanWhatsAppNumber());
}

export function buildEnquiryMessage(data) {
  return `Hello, I would like to enquire about your infrastructure services.

Name: ${data.fullName}
Mobile: ${data.mobile}
Email: ${data.email || 'Not provided'}
Company: ${data.companyName || 'Not provided'}
Required Service: ${data.service}
Project Location: ${data.location || 'Not provided'}
Project Details: ${data.message}

Please contact me regarding my enquiry.

Thank you.`;
}

export function buildGeneralWhatsAppMessage(context = '') {
  if (context) {
    return `Hello ${companyConfig.name}, I would like to enquire about ${context}. Please share more details.`;
  }
  return `Hello ${companyConfig.name}, I would like to enquire about your infrastructure and construction products. Please contact me.`;
}

export function buildProductWhatsAppMessage(categoryName, productName) {
  return `Hello Kirti Industries,

I am interested in the following product:

Category: ${categoryName}
Product: ${productName}

Please provide product specifications, availability, pricing, and quotation details.

Thank you.`;
}

export function buildWhatsAppURL(message) {
  const cleanNumber = getCleanWhatsAppNumber();
  if (!cleanNumber) return null;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Opens WhatsApp Web / app with a pre-filled message when configured.
 * Returns { ok: boolean, message: string, url: string | null }
 */
export function openWhatsAppWithMessage(message) {
  const url = buildWhatsAppURL(message);
  if (!url) {
    return {
      ok: false,
      message,
      url: null,
    };
  }

  window.open(url, '_blank', 'noopener,noreferrer');
  return {
    ok: true,
    message,
    url,
  };
}
