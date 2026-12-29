
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageBanner from '../components/layout/PageBanner';
import { companyConfig } from '../config/company';

const privacySections = [
  {
    id: 'website-information',
    title: 'Website Information',
    description:
      'Kirti Industries provides this website to showcase its industrial rubber products, infrastructure solutions, and business services. This website operates as a frontend application without a dedicated backend database for storing customer enquiry form submissions.',
  },
  {
    id: 'information-collection',
    title: 'Information We Collect',
    description:
      'When you voluntarily contact Kirti Industries, you may provide personal and business information to help us understand your requirements.',
    points: [
      'Full name and mobile number.',
      'Email address and company name.',
      'Product and service requirements.',
      'Customer enquiries and business communication.',
      'Other information voluntarily provided by customers.',
    ],
  },
  {
    id: 'information-usage',
    title: 'How We Use Your Information',
    description:
      'Information voluntarily provided by customers may be used for legitimate business communication and responding to customer requirements.',
    points: [
      'Responding to customer enquiries.',
      'Providing product information and quotations.',
      'Understanding customer requirements.',
      'Communicating regarding products and services.',
      'Maintaining relevant business communication records.',
      'Complying with applicable legal obligations.',
    ],
  },
  {
    id: 'whatsapp-enquiries',
    title: 'WhatsApp Enquiries',
    description:
      'Our website provides a WhatsApp-based enquiry system that allows customers to communicate directly with Kirti Industries. Information entered into the enquiry form is formatted into a pre-filled WhatsApp message.',
    points: [
      'The enquiry form prepares your message locally in your browser.',
      'Your enquiry details are transferred to WhatsApp when the generated link is opened.',
      'You can review the message before sending it.',
      'You must manually press Send in WhatsApp.',
      'The website does not automatically send messages on your behalf.',
      'Messages received through WhatsApp may be retained for business communication.',
      'Please avoid sharing passwords, banking credentials, or sensitive personal information.',
    ],
  },
  {
    id: 'data-security',
    title: 'Data Storage and Security',
    description:
      'This website does not operate a dedicated server-side database for storing enquiry form submissions. Information received through WhatsApp or email may be retained for legitimate business communication. Website hosting providers may maintain technical access and security logs. No method of internet transmission can guarantee absolute security.',
  },
  {
    id: 'cookies',
    title: 'Cookies and Website Technologies',
    description:
      'Our website and associated third-party services may use cookies or similar technologies where applicable to support website functionality, security, and performance. Visitors can manage cookie preferences through their browser settings.',
  },
  {
    id: 'third-party-services',
    title: 'Third-Party Services',
    description:
      'Our website may provide access to external services and platforms. These services operate independently under their respective privacy policies and terms of use.',
    points: [
      'WhatsApp for customer enquiries.',
      'Google Maps for business location information, where configured.',
      'Website hosting and infrastructure providers.',
      'Social media platforms, where configured.',
      'Other external websites linked from our website.',
    ],
  },
  {
    id: 'data-retention',
    title: 'Data Retention',
    description:
      'Customer information received through business communication channels may be retained for as long as reasonably necessary to respond to enquiries, maintain business records, fulfil contractual requirements, and comply with applicable legal obligations.',
  },
  {
    id: 'privacy-rights',
    title: 'Your Privacy Rights',
    description:
      'Subject to applicable privacy and data protection laws, customers may contact Kirti Industries regarding the personal information they have voluntarily provided.',
    points: [
      'Request access to relevant personal information.',
      'Request correction of inaccurate information.',
      'Request deletion where legally applicable.',
      'Withdraw consent where applicable.',
      'Raise concerns regarding personal information handling.',
    ],
  },
  {
    id: 'policy-updates',
    title: 'Changes to This Privacy Policy',
    description:
      'Kirti Industries may update this Privacy Policy from time to time to reflect changes in website functionality, business practices, communication channels, or applicable legal requirements. Updated versions will be published on this page.',
  },
];

export default function PrivacyPolicy() {
  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Privacy Policy', path: '/privacy-policy' },
  ];

  const phone =
    companyConfig.phone || companyConfig.phoneDisplay;

  const email =
    companyConfig.email || companyConfig.emailDisplay;

  const address =
    companyConfig.address || companyConfig.addressDisplay;

  const whatsappNumber = (
    companyConfig.whatsappNumber || ''
  ).replace(/\D/g, '');

  const whatsappMessage = encodeURIComponent(
    'Hello Kirti Industries, I have a question regarding your Privacy Policy.'
  );

  return (
    <>
      <SEO
        title="Privacy Policy"
        path="/privacy-policy"
        description="Privacy Policy of Kirti Industries covering customer information, WhatsApp enquiries, website usage, and data protection."
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow="Legal Information"
        title="Privacy Policy"
        description="Learn how Kirti Industries handles customer information, website enquiries, and business communication."
        image="/images/services/buildings/01.webp"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-[#F8FAFC] py-16 text-[#0B1424] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Introduction */}
          <div className="relative mb-10 overflow-hidden rounded-2xl bg-[#0B1424] p-6 text-white sm:p-10">

            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#F97316]/10 blur-3xl" />

            <div className="relative">

              <span className="inline-block rounded-full border border-[#F97316]/30 bg-[#F97316]/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#F97316]">
                Privacy & Data Protection
              </span>

              <h2 className="mt-5 font-heading text-3xl font-bold sm:text-4xl">
                Your Privacy.
                <span className="text-[#F97316]">
                  {' '}Our Responsibility.
                </span>
              </h2>

              <p className="mt-5 max-w-4xl text-sm leading-8 text-[#CBD5E1] sm:text-base">
                At Kirti Industries, we recognize the importance
                of protecting personal and business information.
                This Privacy Policy explains how information
                provided through our website, customer enquiries,
                and communication channels may be collected,
                used, and handled.
              </p>

            </div>

          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12">

            {/* Table of Contents */}
            <aside className="lg:col-span-3">

              <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-sm lg:sticky lg:top-28">

                <h2 className="mb-5 border-b border-[#E2E8F0] pb-4 font-heading text-sm font-bold uppercase tracking-wider text-[#F97316]">
                  Table of Contents
                </h2>

                <nav
                  aria-label="Privacy Policy contents"
                  className="space-y-1"
                >

                  {privacySections.map((section, index) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="block rounded-md px-3 py-3 text-sm leading-relaxed text-[#475569] transition hover:bg-[#FFF7ED] hover:text-[#F97316]"
                    >
                      {index + 1}. {section.title}
                    </a>
                  ))}

                  <a
                    href="#contact-information"
                    className="block rounded-md px-3 py-3 text-sm text-[#475569] transition hover:bg-[#FFF7ED] hover:text-[#F97316]"
                  >
                    11. Contact Information
                  </a>

                </nav>

              </div>

            </aside>

            {/* Main Content */}
            <div className="space-y-6 lg:col-span-9">

              {privacySections.map((section, index) => (

                <article
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-32 rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition hover:border-[#F97316]/40 sm:p-8"
                >

                  <div className="mb-5 flex items-center gap-4">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#FFF7ED] font-heading text-lg font-bold text-[#F97316]">
                      {String(index + 1).padStart(2, '0')}
                    </div>

                    <h2 className="font-heading text-lg font-bold leading-snug text-[#0B1424] sm:text-xl">
                      {section.title}
                    </h2>

                  </div>

                  <p className="text-sm leading-8 text-[#475569] sm:text-base">
                    {section.description}
                  </p>

                  {section.points && (

                    <ul className="mt-5 space-y-3">

                      {section.points.map((point) => (

                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm leading-7 text-[#475569]"
                        >

                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" />

                          <span>{point}</span>

                        </li>

                      ))}

                    </ul>

                  )}

                  {section.id === 'whatsapp-enquiries' && (

                    <a
                      href="https://www.whatsapp.com/legal/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-block text-sm font-semibold text-[#F97316] hover:underline"
                    >
                      Read WhatsApp Privacy Policy
                    </a>

                  )}

                </article>

              ))}

              {/* Contact Information */}
              <article
                id="contact-information"
                className="scroll-mt-32 rounded-xl border border-[#F97316]/30 bg-white p-6 shadow-sm sm:p-8"
              >

                <div className="mb-5 flex items-center gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#FFF7ED] font-heading text-lg font-bold text-[#F97316]">
                    11
                  </div>

                  <h2 className="font-heading text-xl font-bold">
                    Contact Information
                  </h2>

                </div>

                <p className="text-sm leading-8 text-[#475569] sm:text-base">
                  If you have any questions, concerns, or requests
                  regarding this Privacy Policy or the handling of
                  your personal information, please contact us.
                </p>

                <div className="mt-7 rounded-xl bg-[#0B1424] p-6 text-white sm:p-8">

                  <h3 className="font-heading text-2xl font-bold">
                    Kirti Industries
                  </h3>

                  <p className="mt-2 text-sm text-[#94A3B8]">
                    Customer Support & Privacy Enquiries
                  </p>

                  <div className="mt-7 space-y-5">

                    {phone && (
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#F97316]">
                          Phone Number
                        </p>

                        <a
                          href={`tel:${phone.replace(/\s+/g, '')}`}
                          className="mt-2 block text-sm text-white hover:text-[#F97316]"
                        >
                          {phone}
                        </a>
                      </div>
                    )}

                    {email && (
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#F97316]">
                          Email Address
                        </p>

                        <a
                          href={`mailto:${email}`}
                          className="mt-2 block break-all text-sm text-white hover:text-[#F97316]"
                        >
                          {email}
                        </a>
                      </div>
                    )}

                    {address && (
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#F97316]">
                          Office Address
                        </p>

                        <p className="mt-2 text-sm leading-7 text-white">
                          {address}
                        </p>
                      </div>
                    )}

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#F97316]">
                        Business Hours
                      </p>

                      <p className="mt-2 text-sm text-white">
                        {companyConfig.businessHours}
                      </p>
                    </div>

                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">

                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center rounded-md bg-[#F97316] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#EA580C]"
                    >
                      Contact Us
                    </Link>

                    {whatsappNumber && (
                      <a
                        href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-md border border-[#22C55E]/40 bg-[#22C55E]/10 px-6 py-3 text-sm font-semibold text-[#4ADE80] transition hover:bg-[#22C55E] hover:text-white"
                      >
                        WhatsApp Us
                      </a>
                    )}

                  </div>

                </div>

              </article>

              {/* Bottom Navigation */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-8">

                <Link
                  to="/"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1424] transition hover:text-[#F97316]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Return to Homepage
                </Link>

                <Link
                  to="/contact"
                  className="text-sm font-semibold text-[#F97316] hover:underline"
                >
                  Need Assistance?
                </Link>

              </div>

            </div>

          </div>

        </div>
      </section>
    </>
  );
}
