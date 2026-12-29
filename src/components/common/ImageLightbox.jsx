import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { companyConfig } from '../../config/company';

export default function ImageLightbox({
  items = [],
  currentIndex = null,
  onClose,
  onNavigate,
  categoryLabel = '',
}) {
  const touchStartX = useRef(null);
  const isOpen = currentIndex !== null && items[currentIndex];
  const current = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % items.length);
      if (e.key === 'ArrowLeft')
        onNavigate((currentIndex - 1 + items.length) % items.length);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || items.length < 2) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 48) {
      if (diff > 0) {
        onNavigate((currentIndex + 1) % items.length);
      } else {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
    }
    touchStartX.current = null;
  };

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#070E1A]/95 p-4 backdrop-blur-sm md:p-8"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0B1424]/80 text-white transition hover:border-[#F97316] hover:bg-[#F97316] md:right-6 md:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Image counter */}
          <div className="absolute left-4 top-5 z-20 flex items-center gap-3 md:left-6 md:top-6">
            <span className="rounded-full border border-white/15 bg-[#0B1424]/80 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-white">
              {String(currentIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            {categoryLabel && (
              <span className="hidden text-xs font-medium uppercase tracking-widest text-[#F97316] sm:inline">
                {categoryLabel}
              </span>
            )}
          </div>

          {/* Prev button */}
          {items.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((currentIndex - 1 + items.length) % items.length);
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0B1424]/80 text-white transition hover:border-[#F97316] hover:bg-[#F97316] md:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          {/* Next button */}
          {items.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((currentIndex + 1) % items.length);
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0B1424]/80 text-white transition hover:border-[#F97316] hover:bg-[#F97316] md:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}

          {/* Content container */}
          <motion.div
            key={current.id || currentIndex}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0B1424] shadow-2xl"
          >
            <div className="relative flex max-h-[68vh] min-h-[260px] w-full items-center justify-center bg-[#070E1A]">
              <img
                src={current.image}
                alt={current.alt || current.title}
                onError={(e) => {
                  e.currentTarget.src = companyConfig.fallbackImage;
                }}
                className="max-h-[68vh] w-full object-contain"
              />
            </div>

            <div className="border-t border-white/10 bg-[#0B1424] px-6 py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-heading text-lg font-semibold text-white md:text-xl">
                  {current.title}
                </h3>
                <span className="text-[11px] font-medium uppercase tracking-widest text-[#94A3B8]">
                  Illustrative Demo Photograph
                </span>
              </div>
              {current.description && (
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#94A3B8]">
                  {current.description}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
