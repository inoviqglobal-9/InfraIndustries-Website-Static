import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import AnimatedSection from '../common/AnimatedSection';
import ImageWithFallback from '../common/ImageWithFallback';
import ServiceGallery from './ServiceGallery';
import { buildGeneralWhatsAppMessage, openWhatsAppWithMessage } from '../../utils/whatsapp';

export default function ServiceSection({ service, index = 0 }) {
  const isEven = index % 2 === 0;
  const isLight = !isEven;

  const handleWhatsApp = () => {
    const result = openWhatsAppWithMessage(buildGeneralWhatsAppMessage(service.title));
    if (!result.ok) {
      window.location.href = `/contact?service=${encodeURIComponent(service.title)}#enquiry-form`;
    }
  };

  return (
    <section
      id={service.slug}
      className={`relative scroll-mt-20 py-20 lg:py-24 ${
        isLight ? 'bg-[#F1F5F9] text-[#0B1424]' : 'bg-[#0B1424] text-white'
      }`}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${
          isLight ? 'bg-arch-grid-light opacity-70' : 'bg-arch-grid opacity-55'
        } bg-grid`}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top split banner */}
        <div
          className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-14 ${
            isEven ? '' : 'lg:[&>*:first-child]:order-2'
          }`}
        >
          {/* Banner Visual */}
          <AnimatedSection direction={isEven ? 'right' : 'left'} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-white/10 shadow-2xl">
              <div className="aspect-[16/10] w-full">
                <ImageWithFallback
                  src={service.bannerImage}
                  alt={service.title}
                  skeletonTone={isLight ? 'light' : 'dark'}
                  containerClassName="h-full w-full"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1424]/75 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F97316]">
                    Service {service.number}
                  </span>
                  <p className="font-heading text-xl font-bold text-white">{service.title}</p>
                </div>
                <span className="rounded bg-[#0B1424]/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-white/85 backdrop-blur-sm">
                  {service.gallery.length} Gallery Images
                </span>
              </div>
            </div>
          </AnimatedSection>

          {/* Details */}
          <AnimatedSection direction={isEven ? 'left' : 'right'} delay={0.08} className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#F97316]" />
              <span className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#F97316]">
                {service.number} — {service.title}
              </span>
            </div>

            <h2
              className={`heading-section mt-4 ${isLight ? 'text-[#0B1424]' : 'text-white'}`}
            >
              {service.headline}
            </h2>

            <p
              className={`mt-4 text-base leading-relaxed ${
                isLight ? 'text-[#475569]' : 'text-[#94A3B8]'
              }`}
            >
              {service.fullDescription}
            </p>

            {/* Capabilities & Applications */}
            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <div>
                <h3
                  className={`font-heading text-xs font-bold uppercase tracking-[0.2em] ${
                    isLight ? 'text-[#0B1424]' : 'text-white'
                  }`}
                >
                  Key Capabilities
                </h3>
                <ul className="mt-3 space-y-2">
                  {service.capabilities.slice(0, 4).map((cap) => (
                    <li
                      key={cap}
                      className={`flex items-start gap-2 text-xs leading-relaxed ${
                        isLight ? 'text-[#334155]' : 'text-[#CBD5E1]'
                      }`}
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F97316]" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3
                  className={`font-heading text-xs font-bold uppercase tracking-[0.2em] ${
                    isLight ? 'text-[#0B1424]' : 'text-white'
                  }`}
                >
                  Applications
                </h3>
                <ul className="mt-3 space-y-2">
                  {service.applications.slice(0, 4).map((app) => (
                    <li
                      key={app}
                      className={`flex items-start gap-2 text-xs leading-relaxed ${
                        isLight ? 'text-[#334155]' : 'text-[#CBD5E1]'
                      }`}
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={`/services/${service.slug}`}
                className="group inline-flex items-center gap-2 rounded-md bg-[#F97316] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#EA580C]"
              >
                <span>View Full Details</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <button
                type="button"
                onClick={handleWhatsApp}
                className={`inline-flex items-center gap-2 rounded-md border px-5 py-3 text-sm font-semibold transition ${
                  isLight
                    ? 'border-[#16A34A] text-[#15803D] hover:bg-[#16A34A] hover:text-white'
                    : 'border-[#22C55E]/50 bg-[#22C55E]/10 text-[#4ADE80] hover:bg-[#22C55E] hover:text-white'
                }`}
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </button>
            </div>
          </AnimatedSection>
        </div>

        {/* 12-Image Service Gallery */}
        <div className="mt-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3
                className={`font-heading text-lg font-bold ${
                  isLight ? 'text-[#0B1424]' : 'text-white'
                }`}
              >
                {service.title} Gallery
              </h3>
              <p className={`text-xs ${isLight ? 'text-[#64748B]' : 'text-[#94A3B8]'}`}>
                Illustrative demo photographs — click any image to open full-screen preview.
              </p>
            </div>
          </div>

          <ServiceGallery
            gallery={service.gallery}
            categoryLabel={service.title}
            tone={isLight ? 'light' : 'dark'}
          />
        </div>
      </div>
    </section>
  );
}
