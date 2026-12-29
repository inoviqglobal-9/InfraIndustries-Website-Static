import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import AnimatedSection from '../common/AnimatedSection';
import ImageWithFallback from '../common/ImageWithFallback';

export default function ServiceCard({ service, index = 0 }) {
  return (
    <AnimatedSection delay={index * 0.06} className="h-full">
      <Link
        to={`/services/${service.slug}`}
        className="group relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-xl border border-white/10 bg-[#132038] shadow-lg transition-colors duration-300 hover:border-[#F97316]/60"
      >
        {/* Full-bleed background photograph */}
        <div className="absolute inset-0 overflow-hidden">
          <ImageWithFallback
            src={service.bannerImage}
            alt={service.title}
            skeletonTone="dark"
            containerClassName="h-full w-full"
            className="transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B1424] via-[#0B1424]/70 to-[#0B1424]/25 transition-opacity duration-300 group-hover:opacity-95"
          />
        </div>

        {/* Service number top-left */}
        <div className="absolute left-6 top-6 flex items-center gap-2">
          <span className="font-heading text-xs font-bold tracking-[0.2em] text-[#F97316]">
            {service.number}
          </span>
          <span className="h-[1px] w-6 bg-[#F97316]/70" />
        </div>

        {/* Content bottom */}
        <div className="relative p-7">
          <h3 className="font-heading text-2xl font-bold text-white transition-colors group-hover:text-white">
            {service.title}
          </h3>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#CBD5E1]">
            {service.shortDescription}
          </p>

          <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#F97316]">
            <span>Explore Service</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </div>
        </div>
      </Link>
    </AnimatedSection>
  );
}
