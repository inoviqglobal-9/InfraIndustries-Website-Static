import SEO from '../components/common/SEO';
import PageBanner from '../components/layout/PageBanner';
import ContactInformation from '../components/contact/ContactInformation';
import ContactForm from '../components/contact/ContactForm';
import AnimatedSection from '../components/common/AnimatedSection';
import { companyConfig, isValidConfiguredValue } from '../config/company';

export default function Contact() {
  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Contact Us', path: '/contact' },
  ];

  const hasValidMap =
    isValidConfiguredValue(companyConfig.googleMapsEmbedUrl) &&
    companyConfig.googleMapsEmbedUrl.startsWith('https://');

  return (
    <>
      <SEO
        title="Contact Us"
        path="/contact"
        description={`Contact ${companyConfig.name} for infrastructure project enquiries, consultations, and quotes across bridges, tunnels, buildings, dams, and roads & highways.`}
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow="Contact & Enquiries"
        title="Start Your Infrastructure Discussion"
        description="Submit your project requirements using our enquiry form to generate a ready-to-send WhatsApp message directly to our team."
        image="/images/hero/hero-01.webp"
        breadcrumbs={breadcrumbs}
      />

      <section className="relative bg-[#F1F5F9] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <AnimatedSection direction="right" className="lg:col-span-5">
              <ContactInformation />
            </AnimatedSection>
            <AnimatedSection direction="left" delay={0.08} className="lg:col-span-7">
              <ContactForm />
            </AnimatedSection>
          </div>

          {/* Google Maps — rendered only when a valid embed URL is configured */}
          {hasValidMap && (
            <AnimatedSection className="mt-12 overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white shadow-lg">
              <iframe
                title={`${companyConfig.name} Office Location`}
                src={companyConfig.googleMapsEmbedUrl}
                className="h-[380px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </AnimatedSection>
          )}
        </div>
      </section>
    </>
  );
}
