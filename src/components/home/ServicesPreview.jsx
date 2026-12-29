import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import AnimatedSection from '../common/AnimatedSection';
import FactorCard from '../factors/FactorCard';
import { factorsData, totalFactorProducts } from '../../data/factors';

export default function ServicesPreview() {
  return (
    <section className="relative bg-[#0B1424] py-20 text-white lg:py-28">
      <div aria-hidden="true" className="bg-arch-grid bg-grid absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <AnimatedSection className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#F97316]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316]">
                Our Factors
              </span>
            </div>
            <h2 className="heading-section mt-4 text-white">
              Specialized Infrastructure Factor Categories
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
              Explore five focused categories spanning {totalFactorProducts} engineered rubber and
              infrastructure products built for demanding civil and industrial applications.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <Link
              to="/factors"
              className="group inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#F97316] hover:bg-[#F97316]"
            >
              <span>All Factors Overview</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </AnimatedSection>
        </div>

        {/* 5 Factor Category Cards Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {factorsData.map((factor, idx) => (
            <FactorCard key={factor.id} factor={factor} index={idx} />
          ))}

          {/* Sixth balanced CTA tile for clean 3x2 grid on desktop */}
          <AnimatedSection
            delay={0.28}
            className="flex h-full flex-col justify-between rounded-xl border border-[#F97316]/30 bg-[#132038] p-8"
          >
            <div>
              <span className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#F97316]">
                Custom Scope
              </span>
              <h3 className="mt-4 font-heading text-2xl font-bold leading-snug text-white">
                Planning an Infrastructure Project?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                Technical specifications and customized dimensions are available upon enquiry.
                Share your requirements directly with our team to begin a consultation.
              </p>
            </div>

            <Link
              to="/contact#enquiry-form"
              className="group mt-8 inline-flex w-fit items-center gap-2 rounded-md bg-[#F97316] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#EA580C]"
            >
              <span>Explore Factors &amp; Quote</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
