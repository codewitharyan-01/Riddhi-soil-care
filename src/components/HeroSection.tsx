import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ShieldCheck, Sprout, Award, Compass, ChevronDown } from 'lucide-react';
import { CROP_PROBLEMS } from '../data/products';

interface HeroSectionProps {
  onSelectProblem: (problemId: string) => void;
  onOpenInquiry: (productName?: string) => void;
}

const MARQUEE_ITEMS = [
  'Cotton (કપાસ)',
  'Groundnut (મગફળી)',
  'Paddy (ડાંગર)',
  'Chilly (મરચાં)',
  'Potato (બટાકા)',
  'Pomegranate (દાડમ)',
  'Cumin (જીરું)',
  'Tobacco (તમાકુ)',
  'Onion & Garlic',
  'Sugarcane',
  'APEDA NPOP Approved',
  '100% Residue-Free',
];

export function HeroSection({ onSelectProblem, onOpenInquiry }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.16]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);
  const cardY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative min-h-[88svh] sm:min-h-[94vh] flex flex-col justify-between overflow-hidden bg-[#0E1D15] text-[#F7F4EC]"
    >
      {/* Multi-Plane Parallax Farm Background */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src="/images/hero-farm.jpg"
          alt="Lush green sustainable farm field in Gujarat at golden hour"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E1D15]/94 via-[#0E1D15]/70 to-[#0E1D15]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E1D15] via-[#0E1D15]/30 to-[#0E1D15]/55" />
      </motion.div>

      {/* Main Hero Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 pb-6 sm:pb-8 flex-1 flex flex-col justify-end"
      >
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          {/* Editorial Headline Column with Subtle Upward Scroll Parallax */}
          <motion.div style={{ y: textY }} className="lg:col-span-7 space-y-4 sm:space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex flex-wrap items-center gap-2"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6FA33D]/20 text-[#D9F2B4] ring-1 ring-[#6FA33D]/40 text-[11px] font-semibold tracking-wide uppercase backdrop-blur-sm">
                <ShieldCheck className="w-3.5 h-3.5" />
                APEDA NPOP Approved • Est. 2019
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-[#F7F4EC]/90 ring-1 ring-white/15 text-[11px] font-medium backdrop-blur-sm">
                <Award className="w-3.5 h-3.5 text-[#E5A93C]" />
                ISO 9001:2015
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-serif text-[2rem] sm:text-5xl lg:text-[3.9rem] font-semibold tracking-tight leading-[1.06] text-[#F7F4EC]"
            >
              Revive the <span className="italic text-[#E5A93C] font-normal">Living Soil.</span>
              <br />
              Improve The Way of Farming.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14 }}
              className="max-w-xl text-sm sm:text-base lg:text-lg text-[#E5DEC9]/90 leading-relaxed"
            >
              Certified, 100% residue-free organic inputs crafted in Gujarat—bringing back earthworms, strengthening plant immunity, and multiplying farmer profitability.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1"
            >
              <a
                href="#products"
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#E5A93C] hover:bg-[#d59729] text-[#14281D] font-bold text-xs sm:text-sm md:text-base shadow-lg shadow-black/25 transition-all hover:-translate-y-0.5"
              >
                <span>Explore 10 Inputs</span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <button
                type="button"
                onClick={() => onOpenInquiry('Soil Testing & Crop Consultation')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-[#F7F4EC] font-semibold text-xs sm:text-sm md:text-base ring-1 ring-white/25 backdrop-blur-md transition-all cursor-pointer hover:-translate-y-0.5"
              >
                <Sprout className="w-4 h-4 text-[#6FA33D]" />
                <span>Book Soil Test</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Right Field Diagnostic Card with Contrasting Parallax Depth */}
          <motion.div
            style={{ y: cardY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl bg-[#14281D]/90 backdrop-blur-xl ring-1 ring-white/18 p-4 sm:p-6 shadow-2xl hover:ring-[#E5A93C]/40 transition-all">
              <div className="flex items-start justify-between gap-3 pb-3 sm:pb-4 border-b border-white/10">
                <div>
                  <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#E5A93C] flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5" />
                    Quick Crop Diagnostic
                  </p>
                  <h2 className="font-serif text-lg sm:text-xl text-[#F7F4EC] mt-0.5">
                    What is your field facing?
                  </h2>
                </div>
                <img
                  src="/images/soil-roots.jpg"
                  alt="Living humus soil and white plant roots"
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-cover ring-2 ring-[#E5A93C]/40 shrink-0"
                />
              </div>

              <div className="mt-3 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                {CROP_PROBLEMS.map((problem) => (
                  <motion.button
                    key={problem.id}
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onSelectProblem(problem.id)}
                    className="px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-xl bg-white/8 hover:bg-[#E5A93C] hover:text-[#14281D] text-[#F7F4EC] text-[11px] sm:text-xs font-medium ring-1 ring-white/15 transition-colors cursor-pointer text-left"
                  >
                    {problem.label} →
                  </motion.button>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] sm:text-xs text-[#E5DEC9]/80">
                <span>18+ Gujarat Talukas</span>
                <a
                  href="#formula"
                  className="text-[#E5A93C] font-semibold hover:underline inline-flex items-center gap-1"
                >
                  Action Formula <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Compact Live Trust Metrics */}
        <div className="mt-6 sm:mt-8 pt-4 sm:pt-5 border-t border-white/12 grid grid-cols-4 gap-2 sm:gap-4 text-center sm:text-left">
          <div className="rounded-2xl bg-white/5 px-2.5 py-2.5 sm:px-4 sm:py-3 ring-1 ring-white/8">
            <p className="font-serif text-lg sm:text-2xl text-[#E5A93C]">10+</p>
            <p className="text-[#E5DEC9]/80 text-[10px] sm:text-xs">Bio Inputs</p>
          </div>
          <div className="rounded-2xl bg-white/5 px-2.5 py-2.5 sm:px-4 sm:py-3 ring-1 ring-white/8">
            <p className="font-serif text-lg sm:text-2xl text-[#E5A93C]">2019</p>
            <p className="text-[#E5DEC9]/80 text-[10px] sm:text-xs">Gujarat Plant</p>
          </div>
          <div className="rounded-2xl bg-white/5 px-2.5 py-2.5 sm:px-4 sm:py-3 ring-1 ring-white/8">
            <p className="font-serif text-lg sm:text-2xl text-[#E5A93C]">NPOP</p>
            <p className="text-[#E5DEC9]/80 text-[10px] sm:text-xs">APEDA Cert</p>
          </div>
          <div className="rounded-2xl bg-white/5 px-2.5 py-2.5 sm:px-4 sm:py-3 ring-1 ring-white/8">
            <p className="font-serif text-lg sm:text-2xl text-[#E5A93C]">18+</p>
            <p className="text-[#E5DEC9]/80 text-[10px] sm:text-xs">Taluka Sabhas</p>
          </div>
        </div>
      </motion.div>

      {/* Infinite Crop & Trust Ticker Marquee */}
      <div className="relative z-10 bg-[#14281D]/95 border-y border-white/10 py-2.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-7 text-xs font-medium text-[#E5DEC9]/90">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={`${item}-${i}`} className="inline-flex items-center gap-2.5 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5A93C]" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
