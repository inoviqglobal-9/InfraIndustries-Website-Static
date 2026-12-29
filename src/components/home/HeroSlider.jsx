import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ArrowRight,
  ArrowDown,
} from 'lucide-react';
import { companyConfig } from '../../config/company';

import 'swiper/css';
import 'swiper/css/effect-fade';

const AUTOPLAY_DELAY = 5000;
const HERO_NAMES = ['hero-01', 'hero-02', 'hero-03'];
const EXTENSIONS = ['webp', 'png', 'jpg', 'jpeg', 'WEBP', 'PNG', 'JPG', 'JPEG', 'avif', 'AVIF', ''];
const BASE = import.meta.env.BASE_URL;

function HeroImage({ name, alt, className, first }) {
  const [attempt, setAttempt] = useState(0);
  const extension = EXTENSIONS[attempt];
  if (attempt >= EXTENSIONS.length) {
    return <div role="img" aria-label={alt} className="h-full w-full bg-[#0B1424]" />;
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
          console.error(`Hero image not found: ${name} in public/images/hero/`);
        }
        setAttempt(attempt + 1);
      }}
      className={className}
    />
  );
}

export default function HeroSlider() {
  const prefersReduced = useReducedMotion();
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progressKey, setProgressKey] = useState(0);
  const slides = HERO_NAMES.map((name, index) => ({
    eyebrow: 'Infrastructure Solutions',
    heading: 'Building Infrastructure. Shaping Tomorrow.',
    description: 'Explore our infrastructure solutions.',
    alt: `Infrastructure photograph ${index + 1}`,
    ...companyConfig.heroSlides?.[index],
    id: name,
    name,
  }));

  const toggleAutoplay = useCallback(() => {
    const swiper = swiperRef.current;
    if (!swiper || !swiper.autoplay) return;
    if (isPlaying) {
      swiper.autoplay.stop();
      setIsPlaying(false);
    } else {
      swiper.autoplay.start();
      setIsPlaying(true);
      setProgressKey((k) => k + 1);
    }
  }, [isPlaying]);

  const handlePrev = () => {
    swiperRef.current?.slidePrev();
    setProgressKey((k) => k + 1);
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
    setProgressKey((k) => k + 1);
  };

  const handleGoTo = (index) => {
    swiperRef.current?.slideToLoop(index);
    setProgressKey((k) => k + 1);
  };

  const scrollToIntro = () => {
    const target = document.getElementById('company-intro');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (prefersReduced && swiperRef.current?.autoplay) {
      swiperRef.current.autoplay.stop();
      setIsPlaying(false);
    }
  }, [prefersReduced]);

  const currentSlide = slides[activeIndex] || slides[0];

  return (
    <section
      aria-label="Featured infrastructure highlights"
      className="relative h-[100svh] min-h-[620px] max-h-[1080px] w-full overflow-hidden bg-[#0B1424]"
    >
      {/* Background Swiper */}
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
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
          setProgressKey((k) => k + 1);
        }}
        className="h-full w-full"
      >
        {slides.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <SwiperSlide key={slide.id} className="relative h-full w-full overflow-hidden">
              <div className="relative h-full w-full overflow-hidden">
                <HeroImage
                  name={slide.name}
                  alt={slide.alt}
                  first={idx === 0}
                  className={`h-full w-full object-cover object-center ${
                    isActive && !prefersReduced ? 'animate-ken-burns' : 'scale-100'
                  }`}
                />
                {/* Cinematic overlays */}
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
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -14 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-[2px] w-12 bg-[#F97316]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#F97316]">
                    {currentSlide.eyebrow}
                  </span>
                </div>

                <h1 className="heading-hero text-white drop-shadow-sm">
                  {currentSlide.heading}
                </h1>

                <p className="body-lead mt-6 max-w-xl text-[#CBD5E1]">
                  {currentSlide.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Primary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/factors"
                className="group inline-flex items-center gap-2.5 rounded-md bg-[#F97316] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-black/25 transition hover:bg-[#EA580C]"
              >
                <span>Explore Factors</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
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

      {/* Bottom Controls Bar */}
      <div className="absolute bottom-8 left-0 right-0 z-20">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Slide Indicators + Progress */}
          <div className="flex items-center gap-3">
            {slides.map((slide, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => handleGoTo(idx)}
                  aria-label={`Go to slide ${idx + 1}: ${slide.heading}`}
                  aria-current={active ? 'true' : undefined}
                  className="group flex flex-col items-start gap-1.5 py-2"
                >
                  <span
                    className={`font-heading text-xs font-semibold transition ${
                      active ? 'text-white' : 'text-white/45 group-hover:text-white/80'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="relative h-[2px] w-12 overflow-hidden bg-white/25 sm:w-16">
                    {active && (
                      <motion.span
                        key={`${progressKey}-${isPlaying}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: isPlaying && !prefersReduced ? AUTOPLAY_DELAY / 1000 : 0.01,
                          ease: 'linear',
                        }}
                        style={{ transformOrigin: 'left' }}
                        className="block h-full w-full bg-[#F97316]"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Scroll indicator (desktop centered) */}
          <button
            type="button"
            onClick={scrollToIntro}
            aria-label="Scroll down to company introduction"
            className="hidden items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-white/75 transition hover:text-[#F97316] md:flex"
          >
            <span>Scroll</span>
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-4 w-4 text-[#F97316]" />
            </motion.span>
          </button>

          {/* Playback + Arrow controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleAutoplay}
              aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0B1424]/50 text-white backdrop-blur-sm transition hover:border-[#F97316] hover:bg-[#F97316]"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 pl-0.5" />}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0B1424]/50 text-white backdrop-blur-sm transition hover:border-[#F97316] hover:bg-[#F97316]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0B1424]/50 text-white backdrop-blur-sm transition hover:border-[#F97316] hover:bg-[#F97316]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
