import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { companyConfig } from '../../config/company';

export default function PageBanner({
  eyebrow,
  title,
  description,
  image,
  breadcrumbs = [],
}) {
  return (
    <section className="relative overflow-hidden bg-[#0B1424] pb-16 pt-36 sm:pb-20 sm:pt-44">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={image}
          alt={title}
          onError={(e) => {
            e.currentTarget.src = companyConfig.fallbackImage;
          }}
          className="h-full w-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B1424] via-[#0B1424]/85 to-[#0B1424]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1424] via-transparent to-[#0B1424]/60"
        />
        <div aria-hidden="true" className="bg-arch-grid bg-grid absolute inset-0 opacity-60" />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <div key={crumb.path} className="flex items-center gap-2">
                  {isLast ? (
                    <span className="font-medium text-[#F97316]">{crumb.label}</span>
                  ) : (
                    <Link
                      to={crumb.path}
                      className="text-[#94A3B8] transition hover:text-white"
                    >
                      {crumb.label}
                    </Link>
                  )}
                  {!isLast && <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]/60" />}
                </div>
              );
            })}
          </nav>
        )}

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {eyebrow && (
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#F97316]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316]">
                {eyebrow}
              </span>
            </div>
          )}
          <h1 className="heading-banner text-white">{title}</h1>
          {description && (
            <p className="body-lead mt-5 max-w-2xl text-[#94A3B8]">{description}</p>
          )}
        </motion.div>
      </div>

      {/* Accent bottom hairline */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-[#F97316]/60 via-white/10 to-transparent" />
    </section>
  );
}
