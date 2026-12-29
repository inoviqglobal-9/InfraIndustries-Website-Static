import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageBanner from '../components/layout/PageBanner';
import AnimatedSection from '../components/common/AnimatedSection';
import FactorCard from '../components/factors/FactorCard';
import CTASection from '../components/home/CTASection';
import {
  factorsData,
  totalFactorCategories,
  totalFactorProducts,
} from '../data/factors';

export default function Factors() {
  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Factors', path: '/factors' },
  ];

  return (
    <>
      <SEO
        title="Factors & Product Catalogue"
        path="/factors"
        description={`Explore ${totalFactorCategories} core infrastructure factor categories — Bridges, Roads & Highways, Buildings, Tunnels, and Industrial — featuring ${totalFactorProducts} specialized engineering products.`}
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow="Product Catalogue"
        title="Our Factors"
        description={`Browse ${totalFactorCategories} specialized infrastructure factor categories encompassing ${totalFactorProducts} engineered rubber and civil infrastructure products.`}
        image="/images/factors/bridges/cover.webp"
        breadcrumbs={breadcrumbs}
      />

      {/* Five Factor Categories Grid */}
      <section className="relative bg-[#0B1424] py-20 text-white lg:py-28">
        <div aria-hidden="true" className="bg-arch-grid bg-grid absolute inset-0 opacity-60" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <AnimatedSection className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#F97316]" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316]">
                  Factor Categories
                </span>
              </div>
              <h2 className="heading-section mt-4 text-white">
                Five Core Infrastructure Sectors
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
                Select a factor category below to view its complete product range, detailed
                descriptions, applications, and enquiry options.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="inline-flex items-center gap-3 rounded-lg border border-white/10 bg-[#132038] px-4 py-3 text-sm">
                <span className="font-heading text-lg font-bold text-[#F97316]">
                  {totalFactorCategories}
                </span>
                <span className="text-[#CBD5E1]">Categories</span>
                <span className="h-4 w-px bg-white/15" />
                <span className="font-heading text-lg font-bold text-[#F97316]">
                  {totalFactorProducts}
                </span>
                <span className="text-[#CBD5E1]">Products</span>
              </div>
            </AnimatedSection>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {factorsData.map((factor, idx) => (
              <FactorCard key={factor.id} factor={factor} index={idx} />
            ))}

            {/* Balanced 6th enquiry tile for clean 3×2 desktop grid */}
            <AnimatedSection
              delay={0.3}
              className="flex h-full flex-col justify-between rounded-xl border border-[#F97316]/35 bg-[#132038] p-8 shadow-lg"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-8 bg-[#F97316]" />
                  <span className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#F97316]">
                    Custom Requirements
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-2xl font-bold leading-snug text-white">
                  Need a Customized Specification?
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
                  Technical specifications and customized dimensions are available upon enquiry.
                  Share your drawing or project requirements directly with our team for a tailored
                  quotation.
                </p>
              </div>

              <Link
                to="/contact#enquiry-form"
                className="group mt-8 inline-flex w-fit items-center gap-2 rounded-md bg-[#F97316] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#EA580C]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
