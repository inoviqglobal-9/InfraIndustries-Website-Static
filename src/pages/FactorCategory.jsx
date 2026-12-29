import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Info } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageBanner from '../components/layout/PageBanner';
import AnimatedSection from '../components/common/AnimatedSection';
import ImageWithFallback from '../components/common/ImageWithFallback';
import ProductCard from '../components/factors/ProductCard';
import FactorIcon from '../components/factors/FactorIcon';
import CTASection from '../components/home/CTASection';
import NotFound from './NotFound';
import { factorsData, getFactorBySlug } from '../data/factors';

export default function FactorCategory() {
  const { categorySlug } = useParams();
  const category = getFactorBySlug(categorySlug);

  if (!category) {
    return <NotFound />;
  }

  const currentIdx = factorsData.findIndex((c) => c.slug === category.slug);
  const relatedCategories = factorsData.filter((c) => c.slug !== category.slug);
  const prevCategory = factorsData[(currentIdx - 1 + factorsData.length) % factorsData.length];
  const nextCategory = factorsData[(currentIdx + 1) % factorsData.length];

  const productCount = category.products.length;
  const countLabel = `${productCount} ${productCount === 1 ? 'Product' : 'Products'}`;

  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Factors', path: '/factors' },
    { label: category.title, path: `/factors/${category.slug}` },
  ];

  return (
    <>
      <SEO
        title={`${category.title} — Factors`}
        path={`/factors/${category.slug}`}
        description={category.description}
        image={category.coverImage}
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow={`Factor ${category.number} — ${countLabel}`}
        title={category.title}
        description={`Explore ${countLabel.toLowerCase()} engineered for ${category.title.toLowerCase()} infrastructure applications.`}
        image={category.coverImage}
        breadcrumbs={breadcrumbs}
      />

      {/* Category Overview Strip */}
      <section className="relative border-b border-white/10 bg-[#0B1424] py-16 text-white lg:py-20">
        <div aria-hidden="true" className="bg-arch-grid bg-grid absolute inset-0 opacity-50" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <AnimatedSection direction="right" className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#132038] shadow-2xl">
                <div className="aspect-[16/10] w-full">
                  <ImageWithFallback
                    src={category.coverImage}
                    alt={category.coverAlt || category.title}
                    skeletonTone="dark"
                    containerClassName="h-full w-full"
                    priority
                  />
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="left" delay={0.08} className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-md border border-[#F97316]/40 bg-[#F97316]/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#F97316]">
                  <FactorIcon name={category.icon} className="h-4 w-4" />
                  <span>Category {category.number}</span>
                </span>
                <span className="rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
                  {countLabel}
                </span>
              </div>

              <h2 className="heading-section mt-5 text-white">{category.title}</h2>
              <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
                {category.description}
              </p>

              {category.isProposedCategory && category.proposedNotice && (
                <div className="mt-6 flex items-start gap-3 rounded-lg border border-amber-400/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-100">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <p>{category.proposedNotice}</p>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 rounded-md bg-[#F97316] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#EA580C]"
                >
                  <span>Browse {countLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  to="/factors"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#CBD5E1] transition hover:text-[#F97316]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>All Factors</span>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Product Catalogue Grid */}
      <section
        id="products"
        className="relative scroll-mt-24 bg-[#070E1A] py-20 text-white lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#F97316]" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316]">
                  Product Catalogue
                </span>
              </div>
              <h2 className="heading-section mt-3 text-white">
                {category.title} Products ({productCount})
              </h2>
            </div>
            <p className="max-w-md text-xs text-[#94A3B8]">
              Technical specifications and customized dimensions are available upon enquiry.
            </p>
          </AnimatedSection>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {category.products.map((product, idx) => (
              <ProductCard
                key={product.id}
                category={category}
                product={product}
                index={idx}
              />
            ))}
          </div>

          {/* Previous / Next Category Navigation */}
          <div className="mt-16 grid gap-4 border-t border-white/10 pt-10 sm:grid-cols-2">
            <Link
              to={`/factors/${prevCategory.slug}`}
              className="group flex items-center gap-4 rounded-xl border border-white/10 bg-[#132038] p-6 transition hover:border-[#F97316]/60"
            >
              <ArrowLeft className="h-5 w-5 shrink-0 text-[#F97316] transition-transform group-hover:-translate-x-1" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#94A3B8]">
                  Previous Factor
                </p>
                <p className="mt-1 font-heading text-base font-bold text-white">
                  {prevCategory.number} — {prevCategory.title}
                </p>
              </div>
            </Link>

            <Link
              to={`/factors/${nextCategory.slug}`}
              className="group flex items-center justify-end gap-4 rounded-xl border border-white/10 bg-[#132038] p-6 text-right transition hover:border-[#F97316]/60"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#94A3B8]">
                  Next Factor
                </p>
                <p className="mt-1 font-heading text-base font-bold text-white">
                  {nextCategory.number} — {nextCategory.title}
                </p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#F97316] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Related Factor Categories */}
      <section className="relative bg-[#0B1424] py-16 text-white lg:py-20">
        <div aria-hidden="true" className="bg-arch-grid bg-grid absolute inset-0 opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between gap-4">
            <h3 className="font-heading text-xl font-bold text-white sm:text-2xl">
              Explore Other Factors
            </h3>
            <Link
              to="/factors"
              className="text-xs font-semibold uppercase tracking-widest text-[#F97316] hover:underline"
            >
              View All Factors
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedCategories.map((rel) => (
              <Link
                key={rel.id}
                to={`/factors/${rel.slug}`}
                className="group flex items-center gap-4 rounded-xl border border-white/10 bg-[#132038] p-4 transition hover:border-[#F97316]/60"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0B1424] text-[#F97316] transition group-hover:bg-[#F97316] group-hover:text-white">
                  <FactorIcon name={rel.icon} className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-heading text-[11px] font-bold text-[#F97316]">{rel.number}</p>
                  <p className="truncate font-heading text-sm font-bold text-white">
                    {rel.title}
                  </p>
                  <p className="text-[11px] text-[#94A3B8]">
                    {rel.products.length} {rel.products.length === 1 ? 'Product' : 'Products'}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
