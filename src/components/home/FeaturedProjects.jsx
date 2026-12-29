import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import AnimatedSection from '../common/AnimatedSection';
import ImageWithFallback from '../common/ImageWithFallback';
import { projectsData } from '../../data/projects';

export default function FeaturedProjects() {
  const featured = projectsData.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="relative bg-[#FFFFFF] py-20 text-[#0B1424] lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <AnimatedSection className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#F97316]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316]">
                Featured Gallery
              </span>
            </div>
            <h2 className="heading-section mt-4 text-[#0B1424]">
              Infrastructure Showcase
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Illustrative demo photographs representing our five core engineering disciplines.
              These visuals are illustrative and not actual completed company projects.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 rounded-md bg-[#0B1424] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#F97316]"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </AnimatedSection>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, idx) => (
            <AnimatedSection key={project.id} delay={idx * 0.06}>
              <Link
                to="/projects"
                className="group relative block overflow-hidden rounded-xl bg-[#0B1424] shadow-md"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.alt}
                    skeletonTone="dark"
                    containerClassName="h-full w-full"
                    className="transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1424] via-[#0B1424]/30 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-95"
                />
                <div className="absolute left-4 top-4">
                  <span className="inline-block rounded bg-[#0B1424]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F97316] backdrop-blur-sm">
                    {project.categoryLabel}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <h3 className="font-heading text-lg font-bold text-white">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#94A3B8]">Illustrative Demo Image</p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition group-hover:border-[#F97316] group-hover:bg-[#F97316]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
