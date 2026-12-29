import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import AnimatedSection from '../common/AnimatedSection';
import ImageWithFallback from '../common/ImageWithFallback';
import FactorIcon from './FactorIcon';

export default function FactorCard({ factor, index = 0 }) {
  const productCount = factor.products.length;
  const countLabel = `${productCount} ${productCount === 1 ? 'Product' : 'Products'}`;

  return (
    <AnimatedSection delay={index * 0.06} className="h-full">
      <Link
        to={`/factors/${factor.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#132038] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-2xl"
      >
        {/* Cover image */}
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#0B1424]">
          <ImageWithFallback
            src={factor.coverImage}
            alt={factor.coverAlt || factor.title}
            skeletonTone="dark"
            containerClassName="h-full w-full"
            className="transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#132038] via-[#0B1424]/30 to-transparent"
          />

          {/* Top bar: Number + Product count */}
          <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 rounded-md border border-white/15 bg-[#0B1424]/80 px-2.5 py-1 backdrop-blur-sm">
              <span className="font-heading text-xs font-bold tracking-[0.18em] text-[#F97316]">
                {factor.number}
              </span>
              <span className="h-3 w-px bg-white/20" />
              <FactorIcon name={factor.icon} className="h-3.5 w-3.5 text-white" />
            </div>

            <span className="rounded-md border border-[#F97316]/40 bg-[#0B1424]/85 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F97316] backdrop-blur-sm">
              {countLabel}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-7">
          <h3 className="font-heading text-2xl font-bold text-white transition-colors group-hover:text-white">
            {factor.title}
          </h3>

          <p className="mt-3 flex-1 text-sm leading-relaxed text-[#CBD5E1]">
            {factor.description}
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#F97316]">
              <span>Explore Products</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </span>
            <span className="text-xs font-medium text-[#94A3B8]">{countLabel}</span>
          </div>
        </div>
      </Link>
    </AnimatedSection>
  );
}
