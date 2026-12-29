import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageBanner from '../components/layout/PageBanner';
import AnimatedSection from '../components/common/AnimatedSection';
import ServiceGallery from '../components/services/ServiceGallery';
import CTASection from '../components/home/CTASection';
import NotFound from './NotFound';
import { getServiceBySlug, servicesData } from '../data/services';
import { buildGeneralWhatsAppMessage, openWhatsAppWithMessage } from '../utils/whatsapp';

export default function ServiceDetails() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) {
    return <NotFound />;
  }

  const currentIdx = servicesData.findIndex((s) => s.slug === service.slug);
  const prevService = servicesData[(currentIdx - 1 + servicesData.length) % servicesData.length];
  const nextService = servicesData[(currentIdx + 1) % servicesData.length];

  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: service.title, path: `/services/${service.slug}` },
  ];

  const handleWhatsApp = () => {
    const result = openWhatsAppWithMessage(buildGeneralWhatsAppMessage(service.title));
    if (!result.ok) {
      window.location.href = `/contact?service=${encodeURIComponent(service.title)}#enquiry-form`;
    }
  };

  return (
    <>
      <SEO
        title={service.title}
        path={`/services/${service.slug}`}
        description={service.fullDescription}
        image={service.bannerImage}
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow={`Service ${service.number} — ${service.title}`}
        title={service.headline}
        description={service.shortDescription}
        image={service.bannerImage}
        breadcrumbs={breadcrumbs}
      />

      {/* Overview, Capabilities & Applications */}
      <section className="relative bg-white py-20 text-[#0B1424] lg:py-24">
        <div aria-hidden="true" className="bg-arch-grid-light bg-grid absolute inset-0 opacity-60" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <AnimatedSection className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#F97316]" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316]">
                  Service Overview
                </span>
              </div>
              <h2 className="heading-section mt-4 text-[#0B1424]">{service.title}</h2>
              <p className="mt-5 text-base leading-relaxed text-[#475569]">
                {service.fullDescription}
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}#enquiry-form`}
                  className="group inline-flex items-center gap-2 rounded-md bg-[#F97316] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#EA580C]"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="inline-flex items-center gap-2 rounded-md border border-[#16A34A] px-6 py-3.5 text-sm font-semibold text-[#15803D] transition hover:bg-[#16A34A] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire on WhatsApp</span>
                </button>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1} className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-6">
                <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#F97316]">
                  Key Capabilities
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {service.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-[#1E293B]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#CBD5E1] bg-[#0B1424] p-6 text-white">
                <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#F97316]">
                  Relevant Applications
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {service.applications.map((app) => (
                    <li key={app} className="flex items-start gap-2.5 text-sm text-[#CBD5E1]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Full 12-Image Gallery */}
      <section className="relative bg-[#0B1424] py-20 text-white lg:py-24">
        <div aria-hidden="true" className="bg-arch-grid bg-grid absolute inset-0 opacity-60" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#F97316]" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316]">
                  Complete Visual Gallery
                </span>
              </div>
              <h2 className="heading-section mt-3 text-white">
                {service.title} — All {service.gallery.length} Images
              </h2>
              <p className="mt-2 text-sm text-[#94A3B8]">
                Illustrative demo photographs. Select any image to view in full-screen lightbox
                with keyboard and swipe controls.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#CBD5E1] transition hover:text-[#F97316]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All Services</span>
            </Link>
          </AnimatedSection>

          <ServiceGallery
            gallery={service.gallery}
            categoryLabel={service.title}
            showAllByDefault
            tone="dark"
          />

          {/* Previous / Next Service Navigation */}
          <div className="mt-16 grid gap-4 border-t border-white/10 pt-10 sm:grid-cols-2">
            <Link
              to={`/services/${prevService.slug}`}
              className="group flex items-center gap-4 rounded-xl border border-white/10 bg-[#132038] p-6 transition hover:border-[#F97316]/60"
            >
              <ArrowLeft className="h-5 w-5 shrink-0 text-[#F97316] transition-transform group-hover:-translate-x-1" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#94A3B8]">
                  Previous Service
                </p>
                <p className="mt-1 font-heading text-base font-bold text-white">
                  {prevService.number} — {prevService.title}
                </p>
              </div>
            </Link>

            <Link
              to={`/services/${nextService.slug}`}
              className="group flex items-center justify-end gap-4 rounded-xl border border-white/10 bg-[#132038] p-6 text-right transition hover:border-[#F97316]/60"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#94A3B8]">
                  Next Service
                </p>
                <p className="mt-1 font-heading text-base font-bold text-white">
                  {nextService.number} — {nextService.title}
                </p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#F97316] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
