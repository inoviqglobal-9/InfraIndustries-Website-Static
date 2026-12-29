/**
 * Centralized Company Configuration
 * Kirti Industries
 */

export const companyConfig = {
  // Core brand identity
  name: 'Kirti Industries',
  shortName: 'Kirti Industries',
  logo: '/images/logo/company-logo.jpeg',
  tagline: 'Building Infrastructure. Shaping Tomorrow.',
  description:
    'A modern civil engineering and infrastructure construction company delivering reliable solutions across bridges, flyovers, tunnels, buildings, dams, and roads & highways.',

  // ======================================
  // CONTACT DETAILS
  // ======================================

  // Calling Number
  phone: '+918218424250',
  phoneDisplay: '8218424250',

  // WhatsApp Number
  whatsappNumber: '+917618359846',
  whatsappDisplay: '7618359846',

  // Primary Email Address
  email: 'Kirtiindustries0721@gmail.com',
  emailDisplay: 'Kirtiindustries0721@gmail.com',

  // Secondary Email Address
  secondaryEmail: 'kirtiindustries.enquiry@gmail.com',
  secondaryEmailDisplay: 'kirtiindustries.enquiry@gmail.com',

  // Office Address
  address:
    'Plot No.2 Gali No.1 Gopalbagh Shergarh Road Kosi Kalan Opp. Petrol Pump Kosi Kalan Mathura.',

  addressDisplay:
    'Plot No.2 Gali No.1 Gopalbagh Shergarh Road Kosi Kalan Opp. Petrol Pump Kosi Kalan Mathura.',

  businessHours: '24 * 7 Services',

  // Map embed URL
  googleMapsEmbedUrl: '',

  // Production website URL
  websiteUrl: 'https://example.com',

  // ======================================
  // SOCIAL MEDIA LINKS
  // ======================================

  socialLinks: {
    linkedin: '',
    instagram: '',
    facebook: '',
    youtube: '',
    x: '',
  },

  // ======================================
  // CONFIGURABLE COMPANY STATISTICS
  // ======================================

  showStatistics: false,

  statistics: [
    {
      label: 'Verified Projects Delivered',
      value: 0,
      suffix: '+',
    },
    {
      label: 'Years of Engineering Experience',
      value: 0,
      suffix: '+',
    },
    {
      label: 'Active Infrastructure Regions',
      value: 0,
      suffix: '',
    },
    {
      label: 'Qualified Team Members',
      value: 0,
      suffix: '+',
    },
  ],

  // ======================================
  // HERO SLIDER IMAGE PATHS
  // ======================================

  heroSlides: [
    {
      id: 1,
      image: '/images/hero/hero-01.webp',
      eyebrow: 'Infrastructure & Civil Engineering',
      heading: 'Building Infrastructure. Shaping Tomorrow.',
      description:
        'Delivering innovative infrastructure solutions with precision, quality, and engineering excellence.',
      alt: 'Modern cable-stayed bridge infrastructure illuminated at twilight',
    },
    {
      id: 2,
      image: '/images/hero/hero-02.webp',
      eyebrow: 'Transportation & Connectivity',
      heading: 'Engineering Strength. Connecting Possibilities.',
      description:
        'Explore reliable infrastructure solutions for bridges, tunnels, and modern transportation networks.',
      alt: 'Multi-level highway interchange and elevated flyover network',
    },
    {
      id: 3,
      image: '/images/hero/hero-03.webp',
      eyebrow: 'Sustainable Development',
      heading: 'Constructing Today for a Stronger Future.',
      description:
        'Discover our commitment to quality, durability, and sustainable infrastructure development.',
      alt: 'Large-scale civil construction site with tower cranes and structural steel',
    },
  ],

  // Default fallback image path
  fallbackImage: '/images/fallback/placeholder.webp',
};

// ======================================
// VALIDATE CONFIGURED VALUES
// ======================================

export function isValidConfiguredValue(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

// ======================================
// GET CONFIGURED SOCIAL MEDIA LINKS
// ======================================

export function getConfiguredSocials() {
  return Object.entries(companyConfig.socialLinks)
    .filter(
      ([, url]) =>
        isValidConfiguredValue(url) && url.startsWith('http')
    )
    .map(([platform, url]) => ({ platform, url }));
}

// ======================================
// GET CONFIGURED EMAIL ADDRESSES
// ======================================

export function getConfiguredEmails() {
  return [
    {
      label: 'Primary Email',
      email: companyConfig.email,
      display: companyConfig.emailDisplay,
    },
    {
      label: 'Secondary Email',
      email: companyConfig.secondaryEmail,
      display: companyConfig.secondaryEmailDisplay,
    },
  ].filter(({ email }) => isValidConfiguredValue(email));
}

// ======================================
// GENERATE WHATSAPP URL
// ======================================

export function getWhatsAppUrl(message = '') {
  const phoneNumber = companyConfig.whatsappNumber.replace(/\D/g, '');

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

// ======================================
// SEND WEBSITE ENQUIRY TO WHATSAPP
// ======================================

export function sendEnquiryToWhatsApp(formData) {
  const message = [
    '*NEW WEBSITE ENQUIRY*',
    '',
    'Hello Kirti Industries,',
    '',
    'I would like to enquire about your products and services.',
    '',
    `*Name:* ${formData.fullName || formData.name || 'Not provided'}`,
    `*Phone:* ${formData.mobile || formData.phone || 'Not provided'}`,
    `*Email:* ${formData.email || 'Not provided'}`,
    `*Company:* ${formData.companyName || formData.company || 'Not provided'}`,
    `*Product / Service:* ${formData.product || formData.service || 'General Enquiry'}`,
    `*Project Location:* ${formData.location || 'Not provided'}`,
    `*Subject:* ${formData.subject || 'Website Enquiry'}`,
    '',
    '*Message:*',
    formData.message || 'Please contact me.',
    '',
    'Thank you!',
    '',
    'Enquiry submitted through Kirti Industries Website.',
  ].join('\n');

  const whatsappUrl = getWhatsAppUrl(message);

  window.location.href = whatsappUrl;
}