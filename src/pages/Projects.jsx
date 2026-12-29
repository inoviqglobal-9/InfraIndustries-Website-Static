import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Expand, MessageCircle, CheckCircle2, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';
import PageBanner from '../components/layout/PageBanner';
import ImageWithFallback from '../components/common/ImageWithFallback';
import CTASection from '../components/home/CTASection';
import { projectCategories, projectsData } from '../data/projects';
import { buildGeneralWhatsAppMessage, openWhatsAppWithMessage } from '../utils/whatsapp';
import { companyConfig } from '../config/company';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeCategory === 'all'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedProject]);

  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Projects', path: '/projects' },
  ];

  const handleWhatsApp = (projectTitle, categoryLabel) => {
    const result = openWhatsAppWithMessage(
      buildGeneralWhatsAppMessage(`${categoryLabel} — similar to "${projectTitle}"`)
    );
    if (!result.ok) {
      window.location.href = `/contact?service=${encodeURIComponent(categoryLabel)}#enquiry-form`;
    }
  };

  return (
    <>
      <SEO
        title="Projects Showcase"
        path="/projects"
        description="Browse illustrative infrastructure demo projects across bridges & flyovers, tunnels, buildings, dams, and roads & highways."
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow="Illustrative Portfolio"
        title="Infrastructure Projects Showcase"
        description="Filter through our five core infrastructure sectors. All entries currently displayed use illustrative demo photographs until verified client project data is provided."
        image="/images/hero/hero-03.webp"
        breadcrumbs={breadcrumbs}
      />

      <section className="relative bg-[#F1F5F9] py-16 text-[#0B1424] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Demo notice */}
          <div className="mb-10 flex items-start gap-3 rounded-xl border border-[#CBD5E1] bg-white p-4 text-sm text-[#475569] shadow-sm">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#F97316]" />
            <p>
  <strong className="text-[#0B1424]">
    Engineering Excellence & Infrastructure Solutions:
  </strong>{' '}
  Kirti Industries is committed to delivering high-quality rubber
  products and innovative engineering solutions for bridges,
  tunnels, buildings, roads, highways, and industrial applications.
  The infrastructure showcased below illustrates the diverse
  applications of our products, reflecting our commitment to
  quality, precision, durability, and reliable performance.
</p>
          </div>

          {/* Animated Category Filter Tabs */}
          <div className="mb-12 flex flex-wrap items-center gap-2.5">
            {projectCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  aria-pressed={isActive}
                  className={`relative rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-[#0B1424] text-white shadow-md'
                      : 'border border-[#CBD5E1] bg-white text-[#334155] hover:border-[#F97316] hover:text-[#0B1424]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-lg bg-[#0B1424]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Masonry-inspired Responsive Grid */}
          <motion.div
            layout
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, idx) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={`group flex flex-col overflow-hidden rounded-xl border border-[#CBD5E1]/80 bg-white shadow-sm transition hover:border-[#F97316]/70 hover:shadow-xl ${
                    idx % 5 === 0 && activeCategory === 'all' ? 'sm:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect project: ${project.title}`}
                    className="relative aspect-[4/3] w-full overflow-hidden text-left"
                  >
                    <ImageWithFallback
                      src={project.image}
                      alt={project.alt}
                      skeletonTone="light"
                      containerClassName="h-full w-full"
                      className="transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center bg-[#0B1424]/0 transition-colors duration-300 group-hover:bg-[#0B1424]/45"
                    >
                      <span className="flex h-11 w-11 scale-75 items-center justify-center rounded-full border border-white/40 bg-[#0B1424]/80 text-white opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                        <Expand className="h-4 w-4" />
                      </span>
                    </div>
                    <span className="absolute left-3.5 top-3.5 rounded bg-[#0B1424]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F97316] backdrop-blur-sm">
                      {project.categoryLabel}
                    </span>
                    <span className="absolute bottom-3 right-3 rounded bg-black/65 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/90">
                      Demo
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="font-heading text-lg font-bold text-[#0B1424]">
                      {project.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">
                      {project.description}
                    </p>
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-xs font-bold uppercase tracking-wider text-[#0B1424] transition hover:text-[#F97316]"
                      >
                        View Details
                      </button>
                      <button
                        type="button"
                        onClick={() => handleWhatsApp(project.title, project.categoryLabel)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] transition hover:text-[#16A34A]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Enquire</span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#070E1A]/90 p-4 backdrop-blur-sm md:p-8"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/10 bg-[#0B1424] text-white shadow-2xl md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0B1424]/85 text-white transition hover:border-[#F97316] hover:bg-[#F97316]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="bg-[#070E1A] md:col-span-7">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.alt}
                  onError={(e) => {
                    e.currentTarget.src = companyConfig.fallbackImage;
                  }}
                  className="h-64 w-full object-cover md:h-full"
                />
              </div>

              <div className="flex flex-col justify-between p-7 md:col-span-5">
                <div>
                  <span className="inline-block rounded bg-[#F97316]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
                    {selectedProject.categoryLabel}
                  </span>
                  <h3 className="mt-4 font-heading text-2xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-[11px] font-medium uppercase tracking-widest text-[#94A3B8]">
                    Illustrative Demo Photograph
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
                    {selectedProject.description}
                  </p>

                  {selectedProject.scope?.length > 0 && (
                    <div className="mt-6">
                      <h4 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#F97316]">
                        Illustrative Scope
                      </h4>
                      <ul className="mt-3 space-y-2">
                        {selectedProject.scope.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs text-[#CBD5E1]"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F97316]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-8 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      handleWhatsApp(selectedProject.title, selectedProject.categoryLabel)
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#22C55E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#16A34A]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Enquire on WhatsApp</span>
                  </button>
                  <Link
                    to={`/contact?service=${encodeURIComponent(selectedProject.categoryLabel)}#enquiry-form`}
                    className="inline-flex w-full items-center justify-center rounded-md border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#F97316] hover:text-[#F97316]"
                  >
                    Open Enquiry Form
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CTASection />
    </>
  );
}
