import SEO from '../components/common/SEO';
import PageBanner from '../components/layout/PageBanner';
import ServiceSection from '../components/services/ServiceSection';
import CTASection from '../components/home/CTASection';
import { servicesData, totalGalleryImages } from '../data/services';

export default function Services() {
  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
  ];

  return (
    <>
      <SEO
        title="Our Services"
        path="/services"
        description={`Explore five core infrastructure services — Bridges & Flyovers, Tunnels, Buildings, Dams, and Roads & Highways — featuring ${totalGalleryImages} illustrative gallery entries.`}
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow="Infrastructure Capabilities"
        title="Five Core Engineering & Construction Services"
        description={`Browse detailed capabilities, applications, and ${totalGalleryImages} illustrative gallery photographs across bridges, tunnels, buildings, dams, and highways.`}
        image="/images/services/bridges/01.webp"
        breadcrumbs={breadcrumbs}
      />

      {/* Quick Anchor Jump Bar */}
      <div className="sticky top-20 z-30 border-b border-white/10 bg-[#0B1424]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          <span className="mr-2 hidden shrink-0 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#94A3B8] md:inline">
            Jump To:
          </span>
          {servicesData.map((service) => (
            <a
              key={service.id}
              href={`#${service.slug}`}
              className="shrink-0 rounded-md border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/90 transition hover:border-[#F97316] hover:bg-[#F97316] hover:text-white"
            >
              <span className="mr-1.5 text-[#F97316]">{service.number}</span>
              {service.title}
            </a>
          ))}
        </div>
      </div>

      {/* All Five Detailed Service Sections */}
      {servicesData.map((service, index) => (
        <ServiceSection key={service.id} service={service} index={index} />
      ))}

      <CTASection />
    </>
  );
}
