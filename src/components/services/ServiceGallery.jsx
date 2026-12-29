import { useState } from 'react';
import { motion } from 'framer-motion';
import { Expand, ChevronDown, ChevronUp } from 'lucide-react';
import ImageWithFallback from '../common/ImageWithFallback';
import ImageLightbox from '../common/ImageLightbox';

export default function ServiceGallery({
  gallery = [],
  categoryLabel = '',
  showAllByDefault = false,
  tone = 'dark',
}) {
  const [expanded, setExpanded] = useState(showAllByDefault);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleItems = expanded ? gallery : gallery.slice(0, 6);
  const hasMore = gallery.length > 6;
  const isLight = tone === 'light';

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
            onClick={() => setLightboxIndex(idx)}
            aria-label={`View full size: ${item.title}`}
            className={`group relative flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl ${
              isLight
                ? 'border-[#CBD5E1] bg-white hover:border-[#F97316]'
                : 'border-white/10 bg-[#132038] hover:border-[#F97316]/70'
            }`}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <ImageWithFallback
                src={item.image}
                alt={item.alt || item.title}
                skeletonTone={isLight ? 'light' : 'dark'}
                containerClassName="h-full w-full"
                className="transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Hover overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center bg-[#0B1424]/0 transition-colors duration-300 group-hover:bg-[#0B1424]/45"
              >
                <span className="flex h-11 w-11 scale-75 items-center justify-center rounded-full border border-white/40 bg-[#0B1424]/80 text-white opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              <span className="absolute left-3 top-3 rounded bg-[#0B1424]/80 px-2 py-0.5 font-heading text-[10px] font-bold tracking-wider text-[#F97316] backdrop-blur-sm">
                {String(idx + 1).padStart(2, '0')}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-4">
              <h4
                className={`font-heading text-sm font-bold ${
                  isLight ? 'text-[#0B1424]' : 'text-white'
                }`}
              >
                {item.title}
              </h4>
              <p
                className={`mt-1.5 line-clamp-2 text-xs leading-relaxed ${
                  isLight ? 'text-[#475569]' : 'text-[#94A3B8]'
                }`}
              >
                {item.description}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {hasMore && !showAllByDefault && (
        <div className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-md border px-6 py-3 text-sm font-semibold transition ${
              isLight
                ? 'border-[#0B1424] bg-transparent text-[#0B1424] hover:bg-[#0B1424] hover:text-white'
                : 'border-white/20 bg-white/5 text-white hover:border-[#F97316] hover:bg-[#F97316]'
            }`}
          >
            {expanded ? (
              <>
                <span>Show Less</span>
                <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                <span>View More ({gallery.length - 6} More Images)</span>
                <ChevronDown className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      )}

      <ImageLightbox
        items={gallery}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
        categoryLabel={categoryLabel}
      />
    </div>
  );
}
