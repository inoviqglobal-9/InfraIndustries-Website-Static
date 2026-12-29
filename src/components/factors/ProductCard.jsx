import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import AnimatedSection from '../common/AnimatedSection';
import ImageWithFallback from '../common/ImageWithFallback';
import { buildProductWhatsAppMessage, openWhatsAppWithMessage } from '../../utils/whatsapp';

export default function ProductCard({ category, product, index = 0 }) {
  const navigate = useNavigate();
  const detailUrl = `/factors/${category.slug}/${product.slug}`;

  const handleEnquire = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const message = buildProductWhatsAppMessage(category.title, product.name);
    const result = openWhatsAppWithMessage(message);

    if (!result.ok) {
      navigate(
        `/contact?category=${encodeURIComponent(category.title)}&product=${encodeURIComponent(
          product.name
        )}#enquiry-form`
      );
    }
  };

  return (
    <AnimatedSection delay={(index % 3) * 0.06} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#132038] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-2xl">
        {/* Clickable product image */}
        <Link
          to={detailUrl}
          aria-label={`View details for ${product.name}`}
          className="relative block aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#0B1424]"
        >
          <ImageWithFallback
            src={product.image}
            alt={product.alt || product.name}
            skeletonTone="dark"
            containerClassName="h-full w-full"
            className="transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#132038]/80 via-transparent to-transparent"
          />

          <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
            <span className="rounded bg-[#0B1424]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F97316] backdrop-blur-sm">
              {category.title}
            </span>
            {product.isProposed && (
              <span className="rounded border border-amber-400/40 bg-[#0B1424]/85 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-amber-300 backdrop-blur-sm">
                Configurable
              </span>
            )}
          </div>
        </Link>

        {/* Body — full untruncated description */}
        <div className="flex flex-1 flex-col p-6">
          <Link to={detailUrl} className="block">
            <h3 className="font-heading text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#F97316]">
              {product.name}
            </h3>
          </Link>

          <p className="mt-3 flex-1 text-sm leading-relaxed text-[#CBD5E1]">
            {product.description}
          </p>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
            <Link
              to={detailUrl}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#F97316] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#EA580C]"
            >
              <span>View Details</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              onClick={handleEnquire}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-[#22C55E]/50 bg-[#22C55E]/10 px-4 py-2.5 text-sm font-semibold text-[#4ADE80] transition hover:bg-[#22C55E] hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Enquire Now</span>
            </button>
          </div>
        </div>
      </article>
    </AnimatedSection>
  );
}
