import { Link } from 'react-router-dom';
import {
  Target,
  Eye,
  ShieldCheck,
  Compass,
  HardHat,
  Users,
  CheckCircle2,
  ArrowRight,
  Layers,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import PageBanner from '../components/layout/PageBanner';
import AnimatedSection from '../components/common/AnimatedSection';
import ImageWithFallback from '../components/common/ImageWithFallback';
import CTASection from '../components/home/CTASection';

const coreValues = [
  {
    icon: ShieldCheck,
    title: 'Integrity & Transparency',
    description:
      'Straightforward communication, ethical project conduct, and clear documentation across every phase.',
  },
  {
    icon: Compass,
    title: 'Engineering Precision',
    description:
      'Methodical structural design coordination, surveying accuracy, and disciplined construction tolerances.',
  },
  {
    icon: HardHat,
    title: 'Safety First',
    description:
      'Zero-compromise focus on worker protection, site hazard mitigation, and safe public traffic management.',
  },
  {
    icon: Users,
    title: 'Collaborative Execution',
    description:
      'Working closely with owners, consultants, engineers, and local stakeholders to achieve shared goals.',
  },
];

const capabilities = [
  'Bridges, viaducts, highway flyovers, and railway overbridges',
  'Road, rail, metro, and mountain tunnel civil works',
  'Commercial, residential, institutional, and industrial buildings',
  'Gravity & earthfill dams, spillways, and irrigation infrastructure',
  'National highways, expressways, interchanges, and drainage systems',
  'Geotechnical foundation works, earthmoving, and site safety controls',
];

const methodology = [
  {
    step: '01',
    title: 'Assessment & Scope Alignment',
    description:
      'Evaluating site topography, geotechnical context, functional goals, and regulatory requirements.',
  },
  {
    step: '02',
    title: 'Technical Planning & Scheduling',
    description:
      'Developing phased construction sequences, material logistics, quality checklists, and risk controls.',
  },
  {
    step: '03',
    title: 'Controlled Site Execution',
    description:
      'Mobilizing skilled personnel and appropriate equipment with continuous supervision and safety briefings.',
  },
  {
    step: '04',
    title: 'Inspection & Handover',
    description:
      'Completing stage-wise compliance checks, snag resolution, and structured project closeout documentation.',
  },
];

export default function About() {
  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
  ];

  return (
    <>
      <SEO
        title="About Us"
        path="/about"
        description="Learn about Kirti Industries, a manufacturer and supplier of high-quality rubber profiles with microwave online curing technology."
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow="About Our Company"
        title="About Kirti Industries"
        description="Leading Manufacturer and Supplier of High-Quality Rubber Profiles with Advanced Microwave Online Curing Technology."
        image="/images/about/about-banner.webp"
        breadcrumbs={breadcrumbs}
      />

      {/* Who We Are — split layout */}
      <section className="relative bg-white py-20 text-[#0B1424] lg:py-28">
        <div aria-hidden="true" className="bg-arch-grid-light bg-grid absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <AnimatedSection direction="right" className="lg:col-span-6">
              <div className="relative">
                <div className="aspect-[4/3] overflow-hidden rounded-xl shadow-xl">
                  <ImageWithFallback
                    src="/images/about/about-main.webp"
                    alt="Engineering team planning structural infrastructure works"
                    skeletonTone="light"
                    containerClassName="h-full w-full"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute -bottom-4 -left-4 -z-10 h-28 w-28 rounded-bl-xl border-b-4 border-l-4 border-[#F97316]"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection direction="left" delay={0.1} className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#F97316]" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316]">
                  Who We Are
                </span>
              </div>
              <h2 className="heading-section mt-4 text-[#0B1424]">
                About Kirti Industries
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#475569]">
                Kirti Industries is a leading manufacturer and supplier of high-quality Rubber Profiles with microwave online curing machine, committed to excellence and innovation. Established with a vision to deliver durable and reliable solutions, our company has consistently prioritized customer satisfaction and industry-leading standards. With years of experience in the rubber industry, we specialize in providing customized products that cater to various sectors, including Bridges, Underground Tunnels, Dam, Building, industrial, construction, and more.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                At Kirti Industries we believe in the power of technology and skilled craftsmanship. Our state-of-the-art manufacturing facility, equipped with advanced machinery, ensures precision and efficiency in every product we create. Our team of experienced professionals works diligently to deliver innovative solutions that meet the evolving needs of our clients. We take pride in our ability to offer a wide range of rubber profiles, designed to withstand extreme conditions and deliver unmatched performance.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Quality and sustainability are at the core of Kirti Industries operations. We adhere to stringent quality control processes to ensure that Our Product meet international standards and exceed customer expectations. Additionally, we are committed to environmentally responsible practices, utilizing eco-friendly materials and processes to minimize our environmental impact.
              </p>

              <div className="mt-8">
                <Link
                  to="/factors"
                  className="group inline-flex items-center gap-2 rounded-md bg-[#0B1424] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#F97316]"
                >
                  <span>Explore Factors</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="relative bg-[#0B1424] py-20 text-white lg:py-24">
        <div aria-hidden="true" className="bg-arch-grid bg-grid absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <AnimatedSection className="rounded-2xl border border-white/10 bg-[#132038] p-8 lg:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F97316]/15 text-[#F97316]">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="mt-6 font-heading text-2xl font-bold text-white">Our Mission</h2>
              <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                To plan and construct safe, durable, and dependable civil infrastructure that
                improves connectivity, supports economic activity, and serves communities with
                enduring engineering value.
              </p>
            </AnimatedSection>

            <AnimatedSection
              delay={0.1}
              className="rounded-2xl border border-white/10 bg-[#132038] p-8 lg:p-10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F97316]/15 text-[#F97316]">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="mt-6 font-heading text-2xl font-bold text-white">Our Vision</h2>
              <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                To be recognized as a trusted, forward-thinking infrastructure construction
                organization defined by engineering integrity, modern execution practices,
                workplace safety, and lasting client partnerships.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#F1F5F9] py-20 text-[#0B1424] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mx-auto max-w-2xl text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-[2px] w-10 bg-[#F97316]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316]">
                Core Values
              </span>
              <span className="h-[2px] w-10 bg-[#F97316]" />
            </div>
            <h2 className="heading-section mt-4 text-[#0B1424]">
              Principles That Guide Our Work
            </h2>
          </AnimatedSection>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value, idx) => {
              const Icon = value.icon;
              return (
                <AnimatedSection
                  key={value.title}
                  delay={idx * 0.06}
                  className="rounded-xl border border-[#CBD5E1]/70 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0B1424] text-[#F97316]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-[#0B1424]">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {value.description}
                  </p>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capabilities & Quality/Safety (alternating split) */}
      <section className="bg-white py-20 text-[#0B1424] lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <AnimatedSection direction="right" className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#F97316]" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316]">
                  Capabilities & Safety
                </span>
              </div>
              <h2 className="heading-section mt-4 text-[#0B1424]">
                Quality, Safety & Multi-Sector Expertise
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Every site phase integrates quality verification checkpoints alongside proactive
                safety supervision. Our capabilities span heavy civil transport infrastructure,
                building superstructures, and water management works.
              </p>

              <ul className="mt-7 space-y-3">
                {capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-3 text-sm text-[#1E293B]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>

            <AnimatedSection direction="left" delay={0.1} className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-xl shadow-xl">
                <ImageWithFallback
                  src="/images/about/about-safety.webp"
                  alt="Construction engineers inspecting structural work with safety helmets"
                  skeletonTone="light"
                  containerClassName="h-full w-full"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Working Methodology */}
      <section className="relative bg-[#1E293B] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="max-w-2xl">
            <div className="flex items-center gap-3">
              <Layers className="h-4 w-4 text-[#F97316]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316]">
                Methodology
              </span>
            </div>
            <h2 className="heading-section mt-4 text-white">How We Execute Projects</h2>
          </AnimatedSection>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {methodology.map((item, idx) => (
              <AnimatedSection
                key={item.step}
                delay={idx * 0.06}
                className="rounded-xl border border-white/10 bg-[#0B1424]/70 p-7"
              >
                <span className="font-heading text-3xl font-extrabold text-[#F97316]">
                  {item.step}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                  {item.description}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
