import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { companyConfig } from '../../config/company';

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }

    const duration = 1200;
    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}

/**
 * Configurable Statistics Section.
 * Remains completely hidden until `companyConfig.showStatistics` is set to `true`
 * with verified client data.
 */
export default function Statistics() {
  const hasVerifiedData =
    companyConfig.showStatistics &&
    companyConfig.statistics.some((stat) => Number(stat.value) > 0);

  if (!hasVerifiedData) {
    return null;
  }

  return (
    <section className="relative bg-[#1E293B] py-16 text-white lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {companyConfig.statistics.map((stat) => (
            <div
              key={stat.label}
              className="border-l-2 border-[#F97316] pl-5"
            >
              <p className="font-heading text-4xl font-bold text-white lg:text-5xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm text-[#94A3B8]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
