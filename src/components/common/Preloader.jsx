import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import BrandLogo from './BrandLogo';

/**
 * Minimal Preloader — displays only until document load completes,
 * with no artificial loading delays.
 */
export default function Preloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() =>
    typeof document !== 'undefined' ? document.readyState !== 'complete' : false
  );

  useEffect(() => {
    if (!visible) return;

    const finish = () => setVisible(false);
    if (document.readyState === 'complete') {
      finish();
      return;
    }

    window.addEventListener('load', finish, { once: true });
    // Safety cap so slow third-party resources never trap visitors
    const safety = window.setTimeout(finish, 1800);

    return () => {
      window.removeEventListener('load', finish);
      window.clearTimeout(safety);
    };
  }, [visible]);

  if (prefersReduced) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0B1424]"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <BrandLogo />
            </motion.div>
            <div className="h-[2px] w-44 overflow-hidden bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full w-2/3 bg-[#F97316]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
