import {
  Compass,
  ShieldCheck,
  HardHat,
  Lightbulb,
  ClipboardList,
  Handshake,
} from 'lucide-react';
import AnimatedSection from '../common/AnimatedSection';

const reasons = [
  {
    icon: Compass,
    title: 'Engineering Excellence',
    description:
      'Disciplined civil and structural methodologies aligned with applicable engineering codes and site realities.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assurance',
    description:
      'Multi-stage inspection checklists covering material selection, compaction, concrete strength, and finishing.',
  },
  {
    icon: HardHat,
    title: 'Safety Commitment',
    description:
      'Proactive hazard prevention, site protocols, and workforce safety culture prioritized on every assignment.',
  },
  {
    icon: Lightbulb,
    title: 'Innovative Solutions',
    description:
      'Practical adoption of modern construction techniques and equipment to solve complex terrain challenges.',
  },
  {
    icon: ClipboardList,
    title: 'Project Planning',
    description:
      'Structured scheduling, resource coordination, and milestone tracking designed to maintain momentum.',
  },
  {
    icon: Handshake,
    title: 'Customer Satisfaction',
    description:
      'Clear communication, transparent documentation, and responsive collaboration throughout project delivery.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative bg-[#F1F5F9] py-20 text-[#0B1424] lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 bg-[#F97316]" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316]">
              Why Choose Us
            </span>
            <span className="h-[2px] w-10 bg-[#F97316]" />
          </div>
          <h2 className="heading-section mt-4 text-[#0B1424]">
            Built on Discipline, Safety & Technical Rigor
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569]">
            Core execution principles guiding every consultation, design coordination, and
            construction milestone.
          </p>
        </AnimatedSection>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <AnimatedSection
                key={item.title}
                delay={idx * 0.06}
                className="group relative overflow-hidden rounded-xl border border-[#CBD5E1]/70 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#0B1424] text-[#F97316] transition-colors duration-300 group-hover:bg-[#F97316] group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 font-heading text-lg font-bold text-[#0B1424]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#F97316] transition-all duration-300 group-hover:w-full"
                />
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
