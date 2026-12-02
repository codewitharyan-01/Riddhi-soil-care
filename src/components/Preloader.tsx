import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete?: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 1150;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const statusText =
    progress < 38
      ? 'Know the Soil…'
      : progress < 76
        ? 'Improve with Organics…'
        : 'Improve The Way of Farming';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] bg-[#0E1D15] text-[#F7F4EC] flex flex-col items-center justify-center px-6 overflow-hidden"
        >
          {/* Subtle organic ambient glows */}
          <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#3B6E38]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[#E5A93C]/12 blur-3xl" />

          <div className="relative flex flex-col items-center text-center max-w-sm w-full">
            {/* Animated Circular Ring around Logo */}
            <div className="relative w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center">
              <svg
                viewBox="0 0 160 160"
                className="absolute inset-0 w-full h-full -rotate-90"
              >
                <circle
                  cx="80"
                  cy="80"
                  r="72"
                  fill="none"
                  stroke="rgba(247,244,236,0.1)"
                  strokeWidth="2.5"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="72"
                  fill="none"
                  stroke="#E5A93C"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 72}
                  strokeDashoffset={2 * Math.PI * 72 * (1 - progress / 100)}
                  style={{ transition: 'stroke-dashoffset 60ms linear' }}
                />
              </svg>

              <motion.div
                initial={{ scale: 0.86, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-white shadow-2xl flex items-center justify-center p-4 ring-4 ring-[#6FA33D]/25"
              >
                <img
                  src="/images/logo.png"
                  alt="Riddhi Soilcare Logo"
                  className="w-full h-auto object-contain"
                />
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mt-7 font-serif text-xl sm:text-2xl text-[#F7F4EC] tracking-wide"
            >
              {statusText}
            </motion.p>

            <div className="mt-4 w-52 h-1 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#6FA33D] to-[#E5A93C] rounded-full transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-3 flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#E5DEC9]/65">
              <span>APEDA NPOP • ISO 9001:2015</span>
              <span>•</span>
              <span className="text-[#E5A93C] font-bold">{progress}%</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setVisible(false);
                onComplete?.();
              }}
              className="mt-6 text-xs text-[#E5DEC9]/55 hover:text-[#E5A93C] transition-colors cursor-pointer"
            >
              Skip intro →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

