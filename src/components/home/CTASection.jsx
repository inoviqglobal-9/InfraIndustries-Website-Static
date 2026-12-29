import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import AnimatedSection from '../common/AnimatedSection';
import { companyConfig } from '../../config/company';
import {
  buildGeneralWhatsAppMessage,
  openWhatsAppWithMessage,
} from '../../utils/whatsapp';

export default function CTASection() {
  const handleWhatsApp = () => {
    const result = openWhatsAppWithMessage(
      buildGeneralWhatsAppMessage()
    );

    if (!result.ok) {
      window.location.href = '/contact#enquiry-form';
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#0B1424] py-24 lg:py-32">

      {/* Full-width background image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero/Infra%20bg%20image.webp"
          alt="Kirti Industries Infrastructure Background"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = companyConfig.fallbackImage;
          }}
          className="h-full w-full object-cover"
        />

        {/* Dark Background Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0B1424]/82"
        />

        {/* Architectural Grid Overlay */}
        <div
          aria-hidden="true"
          className="bg-arch-grid bg-grid absolute inset-0 opacity-45"
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <AnimatedSection>

          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 bg-[#F97316]" />

            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316]">
              Start a Conversation
            </span>

            <span className="h-[2px] w-10 bg-[#F97316]" />
          </div>

          <h2 className="heading-section mt-5 text-white">
            Let&apos;s Build Something Extraordinary Together.
          </h2>

          <p className="body-lead mx-auto mt-5 max-w-2xl text-[#CBD5E1]">
            Reach out to discuss bridges, flyovers, tunnels,
            buildings, dams, or road &amp; highway infrastructure
            requirements with our team.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">

            {/* Contact Button */}
            <Link
              to="/contact#enquiry-form"
              className="group inline-flex items-center gap-2.5 rounded-md bg-[#F97316] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#EA580C]"
            >
              <span>Contact Our Team</span>

              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            {/* WhatsApp Button */}
            <button
              type="button"
              onClick={handleWhatsApp}
              className="inline-flex items-center gap-2.5 rounded-md border border-[#22C55E]/60 bg-[#22C55E]/15 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-[#22C55E]"
            >
              <MessageCircle className="h-4 w-4" />

              <span>Enquire on WhatsApp</span>
            </button>

          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}