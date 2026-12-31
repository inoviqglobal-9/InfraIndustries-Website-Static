
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { companyConfig } from '../../config/company';

import 'swiper/css';
import 'swiper/css/effect-fade';

const AUTOPLAY_DELAY = 5000;

const HERO_NAMES = ['hero-01', 'hero-02', 'hero-03'];

const EXTENSIONS = [
  'webp',
  'png',
  'jpg',
  'jpeg',
  'WEBP',
  'PNG',
  'JPG',
  'JPEG',
  'avif',
  'AVIF',
  '',
];

const BASE = import.meta.env.BASE_URL;

function HeroImage({ name, alt, className, first }) {
  const [attempt, setAttempt] = useState(0);

  const extension = EXTENSIONS[attempt];

  if (attempt >= EXTENSIONS.length) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="h-full w-full bg-[#0B1424]"
      />
    );
  }

  const src = `${BASE}images/hero/${name}${extension ? `.${extension}` : ''}`;

  return (
    <img
      key={src}
      src={src}
      alt={alt}
      loading="eager"
      fetchpriority={first ? 'high' : 'auto'}
      onError={() => {
        if (attempt === EXTENSIONS.length - 1) {
          console.error(
            `Hero image not found: ${name} in public/images/hero/`
          );
        }

        setAttempt(attempt + 1);
      }}
      className={className}
    />
  );
}

export default function HeroSlider() {
  const prefersReduced = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);

  const slides = HERO_NAMES.map((name, index) => ({
    eyebrow: 'Infrastructure Solutions',
    heading: 'Building Infrastructure. Shaping Tomorrow.',
    description: 'Explore our infrastructure solutions.',
    alt: `Infrastructure photograph ${index + 1}`,
    ...companyConfig.heroSlides?.[index],
    id: name,
    name,
  }));

  // Scroll to company introduction
  const scrollToIntro = () => {
    const target = document.getElementById('company-intro');

    if (target) {
      target.scrollIntoView({
        behavior: prefersReduced ? 'instant' : 'smooth',
      });
    }
  };

  const currentSlide = slides[activeIndex] || slides[0];

  return (
    <section
      aria-label="Featured infrastructure highlights"
      className="
        relative
        h-[480px]
        sm:h-[520px]
        lg:h-[580px]
        2xl:h-[600px]
        w-full
        overflow-hidden
        bg-[#0B1424]
      "
    >
      {/* Automatic Background Image Slider */}
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1100}
        loop
        autoplay={
          prefersReduced
            ? false
            : {
                delay: AUTOPLAY_DELAY,
                disableOnInteraction: false,
                pauseOnMouseEnter: false,
              }
        }
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
        }}
        className="h-full w-full"
      >
        {slides.map((slide, idx) => {
          const isActive = idx === activeIndex;

          return (
            <SwiperSlide
              key={slide.id}
              className="relative h-full w-full overflow-hidden"
            >
              <div className="relative h-full w-full overflow-hidden">
                <HeroImage
                  name={slide.name}
                  alt={slide.alt}
                  first={idx === 0}
                  className={`h-full w-full object-cover object-center ${
                    isActive && !prefersReduced
                      ? 'animate-ken-burns'
                      : 'scale-100'
                  }`}
                />

                {/* Cinematic Gradient Overlays */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#0B1424]/92 via-[#0B1424]/65 to-[#0B1424]/30"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1424] via-transparent to-[#0B1424]/55"
                />

                <div
                  aria-hidden="true"
                  className="bg-arch-grid bg-grid absolute inset-0 opacity-40"
                />
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Foreground Content */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center">
        <div className="mx-auto w-full max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
          <div className="pointer-events-auto max-w-3xl">

            {/* Animated Heading and Description */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 0, y: 22 }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, y: -14 }
                }
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* Eyebrow Text */}
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-[2px] w-12 bg-[#F97316]" />

                  <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#F97316]">
                    {currentSlide.eyebrow}
                  </span>
                </div>

                {/* Main Heading */}
                <h1 className="heading-hero text-white drop-shadow-sm">
                  {currentSlide.heading}
                </h1>

                {/* Description */}
                <p className="body-lead mt-6 max-w-xl text-[#CBD5E1]">
                  {currentSlide.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Primary CTA Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">

              {/* Explore Sector Button */}
              <Link
                to="/factors"
                className="group inline-flex items-center gap-2.5 rounded-md bg-[#F97316] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-black/25 transition hover:bg-[#EA580C]"
              >
                <span>Explore Sector</span>

                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              {/* Get a Free Quote Button */}
              <Link
                to="/contact#enquiry-form"
                className="inline-flex items-center gap-2.5 rounded-md border border-white/25 bg-[#0B1424]/45 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#F97316] hover:bg-[#0B1424]/80"
              >
                <span>Get a Free Quote</span>
              </Link>

            </div>
          </div>
        </div>
      </div>

      {/* Bottom Center Scroll Indicator Only */}
      <div className="absolute bottom-4 left-0 right-0 z-20 sm:bottom-6">
        <div className="mx-auto flex max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8">

          <button
            type="button"
            onClick={scrollToIntro}
            aria-label="Scroll down to company introduction"
            className="hidden items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-white/75 transition hover:text-[#F97316] md:flex"
          >
            <span>Scroll</span>

            <motion.span
              animate={
                prefersReduced
                  ? undefined
                  : { y: [0, 5, 0] }
              }
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <ArrowDown className="h-4 w-4 text-[#F97316]" />
            </motion.span>
          </button>

        </div>
      </div>
    </section>
  );
}
