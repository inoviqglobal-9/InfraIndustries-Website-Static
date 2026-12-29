import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedSection from '../common/AnimatedSection';
import ImageWithFallback from '../common/ImageWithFallback';

gsap.registerPlugin(ScrollTrigger);

// Kirti Industries - Manufacturing Highlights

const highlights = [
  'High-Quality Rubber Profiles Manufacturing',
  'Advanced Microwave Online Curing Technology',
  'Customized Rubber Solutions for Multiple Industries',
  'Commitment to Quality, Innovation & Sustainability',
];

export default function AboutPreview() {
  const imageWrapRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const isSmall = window.innerWidth < 768;

    if (prefersReduced || isSmall || !imageWrapRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.intro-parallax-img',
        { y: -18 },
        {
          y: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    }, imageWrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="company-intro"
      className="relative overflow-hidden bg-[#FFFFFF] py-20 text-[#0B1424] lg:py-28"
    >
      {/* Background Architectural Grid */}

      <div
        aria-hidden="true"
        className="bg-arch-grid-light bg-grid absolute inset-0 opacity-70"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">

          {/* ======================================
              LEFT IMAGE COLUMN
          ====================================== */}

          <AnimatedSection
            direction="right"
            className="lg:col-span-6"
          >
            <div ref={imageWrapRef} className="relative">

              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#E2E8F0] shadow-xl">

                <div className="intro-parallax-img h-[112%] w-full -translate-y-[6%]">

                  <ImageWithFallback
                    src="/images/about/about-main.webp"
                    alt="Kirti Industries Rubber Profiles Manufacturing"
                    skeletonTone="light"
                    containerClassName="h-full w-full"
                  />

                </div>
              </div>

              {/* Architectural Accent Frame */}

              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 -z-10 h-32 w-32 rounded-br-lg border-b-4 border-r-4 border-[#F97316]"
              />

              {/* Manufacturing Badge */}

              <div className="absolute bottom-5 left-5 rounded-md border border-white/15 bg-[#0B1424]/90 px-4 py-3 text-white backdrop-blur-sm">

                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F97316]">
                  Manufacturing Excellence
                </p>

                <p className="mt-0.5 font-heading text-sm font-semibold">
                  Advanced Rubber Profile Solutions
                </p>

              </div>

            </div>
          </AnimatedSection>

          {/* ======================================
              RIGHT CONTENT COLUMN
          ====================================== */}

          <AnimatedSection
            direction="left"
            delay={0.1}
            className="lg:col-span-6"
          >

            {/* Section Label */}

            <div className="flex items-center gap-3">

              <span className="h-[2px] w-10 bg-[#F97316]" />

              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316]">
                Who We Are
              </span>

            </div>

            {/* Main Heading */}

            <h2 className="heading-section mt-4 text-[#0B1424]">
              About Kirti Industries
            </h2>

            {/* Company Introduction - Paragraph 1 */}

            <p className="mt-5 text-base leading-relaxed text-[#475569]">
              Kirti Industries is a leading manufacturer and supplier
              of high-quality Rubber Profiles with microwave online
              curing machine, committed to excellence and innovation.
              Established with a vision to deliver durable and reliable
              solutions, our company has consistently prioritized
              customer satisfaction and industry-leading standards.
              With years of experience in the rubber industry, we
              specialize in providing customized products that cater
              to various sectors, including Bridges, Underground
              Tunnels, Dam, Building, industrial, construction, and more.
            </p>

            {/* Company Introduction - Paragraph 2 */}

            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              At Kirti Industries we believe in the power of technology
              and skilled craftsmanship. Our state-of-the-art
              manufacturing facility, equipped with advanced machinery,
              ensures precision and efficiency in every product we
              create. Our team of experienced professionals works
              diligently to deliver innovative solutions that meet
              the evolving needs of our clients. We take pride in our
              ability to offer a wide range of rubber profiles, designed
              to withstand extreme conditions and deliver unmatched
              performance.
            </p>

            {/* Company Introduction - Paragraph 3 */}

            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Quality and sustainability are at the core of Kirti
              Industries operations. We adhere to stringent quality
              control processes to ensure that Our Product meet
              international standards and exceed customer expectations.
              Additionally, we are committed to environmentally
              responsible practices, utilizing eco-friendly materials
              and processes to minimize our environmental impact.
            </p>

            {/* Manufacturing Highlights */}

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">

              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#1E293B]"
                >

                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />

                  <span>{item}</span>

                </li>
              ))}

            </ul>

            {/* ======================================
                ACTION BUTTONS
            ====================================== */}

            <div className="mt-9 flex flex-wrap items-center gap-4">

              {/* About Page Button */}

              <Link
                to="/about"
                className="group inline-flex items-center gap-2.5 rounded-md bg-[#0B1424] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#F97316]"
              >

                <span>Read More About Us</span>

                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />

              </Link>

              {/* Factors Page Button */}

              <Link
                to="/factors"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1424] transition hover:text-[#F97316]"
              >

                <span>Explore Factors</span>

                <ArrowRight className="h-4 w-4" />

              </Link>

            </div>

          </AnimatedSection>

        </div>
      </div>
    </section>
  );
}