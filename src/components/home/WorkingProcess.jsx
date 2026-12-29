import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedSection from '../common/AnimatedSection';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'Consultation',
    description:
      'Understanding project objectives, site location, functional requirements, and preliminary scope.',
  },
  {
    number: '02',
    title: 'Planning & Design',
    description:
      'Coordinating engineering drawings, resource scheduling, safety methodologies, and milestone plans.',
  },
  {
    number: '03',
    title: 'Project Execution',
    description:
      'Disciplined civil and structural construction powered by skilled teams and appropriate machinery.',
  },
  {
    number: '04',
    title: 'Quality Inspection',
    description:
      'Systematic verification, material compliance checks, and safety audits across every construction stage.',
  },
  {
    number: '05',
    title: 'Project Delivery',
    description:
      'Final commissioning checks, complete handover documentation, and responsive post-delivery support.',
  },
];

export default function WorkingProcess() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.process-line-fill',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            end: 'center 55%',
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0B1424] py-20 text-white lg:py-28"
    >
      <div aria-hidden="true" className="bg-arch-grid bg-grid absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 bg-[#F97316]" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316]">
              Our Working Process
            </span>
            <span className="h-[2px] w-10 bg-[#F97316]" />
          </div>
          <h2 className="heading-section mt-4 text-white">
            Structured Delivery From Concept to Handover
          </h2>
        </AnimatedSection>

        {/* Desktop horizontal timeline */}
        <div className="relative mt-16 hidden lg:block">
          {/* Connecting baseline */}
          <div
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-7 h-[2px] bg-white/10"
          >
            <div className="process-line-fill h-full w-full origin-left bg-[#F97316]" />
          </div>

          <div className="grid grid-cols-5 gap-6">
            {steps.map((step, idx) => (
              <AnimatedSection
                key={step.number}
                delay={idx * 0.08}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#F97316] bg-[#0B1424] font-heading text-sm font-bold text-white shadow-lg shadow-black/40">
                  {step.number}
                </div>
                <h3 className="mt-6 font-heading text-base font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {step.description}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet vertical timeline */}
        <div className="relative mt-12 space-y-8 pl-12 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-5 top-2 w-[2px] bg-white/15"
          />
          {steps.map((step, idx) => (
            <AnimatedSection key={step.number} delay={idx * 0.05} className="relative">
              <div className="absolute -left-12 top-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#F97316] bg-[#0B1424] font-heading text-xs font-bold text-white">
                {step.number}
              </div>
              <div className="rounded-lg border border-white/10 bg-[#132038]/80 p-5">
                <h3 className="font-heading text-base font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {step.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
