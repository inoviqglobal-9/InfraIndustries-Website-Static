import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  MessageCircle,
  FileText,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import PageBanner from '../components/layout/PageBanner';
import AnimatedSection from '../components/common/AnimatedSection';
import ImageWithFallback from '../components/common/ImageWithFallback';
import ProductCard from '../components/factors/ProductCard';
import CTASection from '../components/home/CTASection';
import NotFound from './NotFound';
import {
  getProductBySlugs,
  SPECIFICATION_NOTICE,
} from '../data/factors';
import {
  buildProductWhatsAppMessage,
  openWhatsAppWithMessage,
} from '../utils/whatsapp';

export default function FactorProductDetail() {
  const { categorySlug, productSlug } = useParams();
  const navigate = useNavigate();
  const { category, product } = getProductBySlugs(categorySlug, productSlug);

  if (!category || !product) {
    return <NotFound />;
  }

  const relatedProducts = category.products.filter((p) => p.slug !== product.slug);

  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Factors', path: '/factors' },
    { label: category.title, path: `/factors/${category.slug}` },
    { label: product.name, path: `/factors/${category.slug}/${product.slug}` },
  ];

  const handleWhatsAppEnquiry = () => {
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
    <>
      <SEO
        title={`${product.name} — ${category.title}`}
        path={`/factors/${category.slug}/${product.slug}`}
        description={product.description}
        image={product.image}
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow={`${category.number} — ${category.title}`}
        title={product.name}
        description={`Explore overview, applications, and enquiry options for ${product.name}.`}
        image={category.coverImage}
        breadcrumbs={breadcrumbs}
      />

      {/* Main Product Showcase */}
      <section className="relative bg-[#0B1424] py-16 text-white lg:py-24">
        <div aria-hidden="true" className="bg-arch-grid bg-grid absolute inset-0 opacity-55" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Large Product Image */}
            <AnimatedSection direction="right" className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#132038] shadow-2xl">
                <div className="aspect-[4/3] w-full">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.alt || product.name}
                    skeletonTone="dark"
                    containerClassName="h-full w-full"
                    priority
                  />
                </div>
              </div>
              <p className="mt-3 text-center text-[11px] text-[#94A3B8]">
                Representative product image for illustrative catalogue purposes. Replaceable
                in <code className="text-[#CBD5E1]">{category.slug}/</code>.
              </p>
            </AnimatedSection>

            {/* Product Details */}
            <AnimatedSection direction="left" delay={0.08} className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-block rounded-md border border-[#F97316]/40 bg-[#F97316]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#F97316]">
                  {category.title}
                </span>
                {product.isProposed && (
                  <span className="inline-block rounded-md border border-amber-400/40 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-200">
                    Proposed Entry — Configurable
                  </span>
                )}
              </div>

              <h2 className="heading-section mt-5 text-white">{product.name}</h2>

              <p className="mt-5 text-base leading-relaxed text-[#CBD5E1]">
                {product.description}
              </p>

              {/* Specification availability notice */}
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-white/10 bg-[#132038] p-4">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#F97316]" />
                <p className="text-sm leading-relaxed text-[#CBD5E1]">
                  {SPECIFICATION_NOTICE}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={handleWhatsAppEnquiry}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#22C55E] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#16A34A] sm:flex-none"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire on WhatsApp</span>
                </button>

                <Link
                  to={`/contact?category=${encodeURIComponent(
                    category.title
                  )}&product=${encodeURIComponent(product.name)}#enquiry-form`}
                  className="group inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#F97316] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#EA580C] sm:flex-none"
                >
                  <FileText className="h-4 w-4" />
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="mt-6">
                <Link
                  to={`/factors/${category.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#94A3B8] transition hover:text-[#F97316]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to {category.title}</span>
                </Link>
              </div>
            </AnimatedSection>
          </div>

          {/* Applications & General Product Features */}
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            <AnimatedSection className="rounded-2xl border border-white/10 bg-[#132038] p-8">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#F97316]" />
                <h3 className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#F97316]">
                  Relevant Applications
                </h3>
              </div>
              <ul className="mt-6 space-y-3.5">
                {product.applications.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#CBD5E1]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>

            <AnimatedSection delay={0.08} className="rounded-2xl border border-white/10 bg-[#132038] p-8">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#F97316]" />
                <h3 className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#F97316]">
                  General Product Features
                </h3>
              </div>
              <ul className="mt-6 space-y-3.5">
                {product.features.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#CBD5E1]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Related Products from Same Category */}
      {relatedProducts.length > 0 && (
        <section className="relative border-t border-white/10 bg-[#070E1A] py-20 text-white lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-10 bg-[#F97316]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316]">
                    Related Products
                  </span>
                </div>
                <h2 className="heading-section mt-3 text-white">
                  More in {category.title}
                </h2>
              </div>

              <Link
                to={`/factors/${category.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F97316] hover:underline"
              >
                <span>View All {category.title}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((rel, idx) => (
                <ProductCard
                  key={rel.id}
                  category={category}
                  product={rel}
                  index={idx}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  );
}
