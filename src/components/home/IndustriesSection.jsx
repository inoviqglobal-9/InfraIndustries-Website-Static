import {
  Train,
  Building2,
  Home,
  Factory,
  Droplets,
  Landmark,
} from 'lucide-react';
import AnimatedSection from '../common/AnimatedSection';

const industries = [
  {
    icon: Train,
    title: 'Transportation',
    description: 'Highways, expressways, bridges, flyovers, rail overbridges, and transit tunnels.',
  },
  {
    icon: Building2,
    title: 'Commercial Infrastructure',
    description: 'Corporate offices, business campuses, mixed-use developments, and high-rise structures.',
  },
  {
    icon: Home,
    title: 'Residential Infrastructure',
    description: 'Multi-storey housing, structural foundations, and supporting neighborhood utilities.',
  },
  {
    icon: Factory,
    title: 'Industrial Development',
    description: 'Manufacturing plants, wide-span warehouses, industrial roads, and heavy foundations.',
  },
  {
    icon: Droplets,
    title: 'Water Infrastructure',
    description: 'Gravity and earthfill dams, spillways, reservoirs, canals, and flow control works.',
  },
  {
    icon: Landmark,
    title: 'Public Infrastructure',
    description: 'Civil buildings, institutional campuses, pedestrian underpasses, and regional corridors.',
  },
];

export default function IndustriesSection() {
  return (
    <section className="relative bg-[#F1F5F9] py-20 text-[#0B1424] lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <AnimatedSection className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#F97316]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316]">
                Sectors
              </span>
            </div>
            <h2 className="heading-section mt-4 text-[#0B1424]">
              Industries We Serve
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Adaptable engineering and construction capabilities supporting public, private, and
              industrial infrastructure stakeholders.
            </p>
          </AnimatedSection>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {industries.map((item, idx) => {
              const Icon = item.icon;
              return (
                <AnimatedSection
                  key={item.title}
                  delay={idx * 0.05}
                  className="flex items-start gap-4 rounded-lg border border-[#CBD5E1]/70 bg-white p-6 transition hover:border-[#F97316]/60 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#F97316]/10 text-[#F97316]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#0B1424]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                      {item.description}
                    </p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
