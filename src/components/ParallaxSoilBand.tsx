import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxBandProps {
  fromBg?: string;
  toBg?: string;
  accentLabel?: string;
}

/**
 * Smooth organic soil-contour divider with scroll-linked horizontal parallax drift
 * so transitions between sections feel alive and grounded.
 */
export function ParallaxSoilBand({
  fromBg = '#F7F4EC',
  toBg = '#14281D',
  accentLabel,
}: ParallaxBandProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const waveX = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const waveXReverse = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);

  return (
    <div
      ref={ref}
      style={{ backgroundColor: fromBg }}
      className="relative h-14 sm:h-20 overflow-hidden select-none pointer-events-none"
    >
      {/* Back Soil Contour */}
      <motion.svg
        style={{ x: waveX }}
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute bottom-0 -left-[10%] w-[120%] h-full opacity-35"
      >
        <path
          d="M0,48 C240,100 480,0 720,52 C960,104 1200,16 1440,56 L1440,120 L0,120 Z"
          fill={toBg}
        />
      </motion.svg>

      {/* Front Soil Contour */}
      <motion.svg
        style={{ x: waveXReverse }}
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute bottom-0 -left-[10%] w-[120%] h-[88%]"
      >
        <path
          d="M0,72 C320,18 620,108 960,44 C1180,4 1320,68 1440,48 L1440,120 L0,120 Z"
          fill={toBg}
        />
      </motion.svg>

      {accentLabel && (
        <div className="relative z-10 h-full flex items-center justify-center">
          <span className="px-3 py-0.5 rounded-full bg-[#E5A93C] text-[#14281D] text-[10px] font-bold uppercase tracking-widest shadow-sm">
            {accentLabel}
          </span>
        </div>
      )}
    </div>
  );
}
