import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2, FlaskConical, Sprout, Users, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { PRODUCTS, type CropStage, type Product } from '../data/products';

interface ActionFormulaSectionProps {
  onSelectProduct: (product: Product) => void;
}

const STAGES: { stage: CropStage; label: string; days: string; summary: string }[] = [
  {
    stage: 'Seed Prep',
    label: '01. Seed Coating',
    days: 'Pre-Sowing',
    summary: 'Boost germination speed, protect seeds & Dharu roots from soil pathogens.',
  },
  {
    stage: 'Soil & Root',
    label: '02. Soil Revival',
    days: 'Basal / Day 1–15',
    summary: 'Multiply earthworms & beneficial microbes, build humus & organic carbon.',
  },
  {
    stage: 'Vegetative',
    label: '03. Canopy Growth',
    days: 'Day 20–45',
    summary: 'Feed natural amino acids, proteins & micronutrients for lush green vigor.',
  },
  {
    stage: 'Flowering & Fruiting',
    label: '04. Flower & Yield',
    days: 'Day 45–80',
    summary: 'Attract pollinators, prevent flower drop & maximize size, color and taste.',
  },
  {
    stage: 'Crop Shield',
    label: '05. Pest & Virus Guard',
    days: 'Preventive Shield',
    summary: 'Zero-residue defense against thrips, bollworm, leaf curl virus & root fungus.',
  },
];

const STEP_ICONS = [FlaskConical, Sprout, Users];

export function ActionFormulaSection({ onSelectProduct }: ActionFormulaSectionProps) {
  const [activeTab, setActiveTab] = useState<'mission' | 'whatwedo' | 'strengths'>('mission');
  const [activeStage, setActiveStage] = useState<CropStage>('Soil & Root');

  const aboutRef = useRef<HTMLElement>(null);
  const { scrollYProgress: aboutProgress } = useScroll({
    target: aboutRef,
    offset: ['start end', 'end start'],
  });

  // Parallax layers inside Who We Are
  const mainPhotoY = useTransform(aboutProgress, [0, 1], ['22px', '-22px']);
  const floatingCardY = useTransform(aboutProgress, [0, 1], ['45px', '-45px']);

  const stageProducts = PRODUCTS.filter((p) => p.stage === activeStage);
  const currentStageMeta = STAGES.find((s) => s.stage === activeStage)!;

  return (
    <>
      {/* Editorial Who We Are & Story with Scroll Parallax */}
      <section ref={aboutRef} id="about" className="py-12 sm:py-20 bg-[#F7F4EC] grain-overlay overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Multi-Layer Parallax Image Stack */}
            <div className="lg:col-span-6 relative">
              <motion.div
                style={{ y: mainPhotoY }}
                className="group relative rounded-3xl overflow-hidden shadow-xl ring-1 ring-[#1D1B18]/10"
              >
                <img
                  src="/images/about-us.jpg"
                  alt="Planting seeds into fertile living soil across three growth stages"
                  className="w-full h-[250px] sm:h-[380px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14281D]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-[#F7F4EC]">
                  <p className="text-[11px] uppercase tracking-widest text-[#E5A93C] font-semibold">
                    Since 2019 • Ahmedabad &amp; Mehsana
                  </p>
                  <p className="font-serif text-lg sm:text-2xl mt-0.5">
                    Healthy Soil = Healthy Food = Healthy People
                  </p>
                </div>
              </motion.div>

              {/* Floating inset root-zone card with faster parallax speed */}
              <motion.div
                style={{ y: floatingCardY }}
                className="hidden sm:flex items-center gap-3.5 absolute -bottom-2 -right-3 bg-[#F7F4EC]/95 backdrop-blur-md p-3.5 pr-5 rounded-2xl shadow-xl ring-1 ring-[#1D1B18]/10 max-w-xs"
              >
                <img
                  src="/images/soil-roots.jpg"
                  alt="Healthy living humus and white roots"
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#3B6E38]">
                    NPOP/IM/281220971
                  </p>
                  <p className="text-xs text-[#5C574D] mt-0.5 leading-snug">
                    100% Residue-Free Inputs safe for earthworms &amp; pollinators.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Editorial Copy & Gliding Interactive Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 space-y-5"
            >
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#C97A2B]">
                  Who We Are
                </span>
                <h2 className="font-serif text-2xl sm:text-4xl lg:text-[2.6rem] leading-[1.12] text-[#14281D] mt-1.5">
                  Rooted in Gujarat, Cultivating Chemical-Free Harvests.
                </h2>
              </div>

              <p className="text-[#5C574D] text-sm sm:text-base leading-relaxed">
                {COMPANY_INFO.aboutSummary}
              </p>

              {/* Gliding Interactive Story Tabs */}
              <div className="flex flex-wrap gap-2 border-b border-[#1D1B18]/10 pb-3">
                {[
                  { id: 'mission', label: 'Mission & Vision' },
                  { id: 'whatwedo', label: 'What We Do' },
                  { id: 'strengths', label: 'Strengths' },
                ].map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id as typeof activeTab)}
                      className={`relative px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        isActive ? 'text-[#F7F4EC]' : 'bg-[#EFEAE0] text-[#5C574D] hover:text-[#1D1B18]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="aboutTabPill"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#14281D]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="min-h-[155px]">
                <AnimatePresence mode="wait">
                  {activeTab === 'mission' && (
                    <motion.div
                      key="mission"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="grid sm:grid-cols-2 gap-3.5"
                    >
                      <div className="p-4 rounded-2xl bg-[#EFEAE0]/90 ring-1 ring-[#1D1B18]/8">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#3B6E38]">
                          Our Mission
                        </p>
                        <p className="text-xs sm:text-sm text-[#1D1B18]/90 mt-1.5 leading-relaxed">
                          {COMPANY_INFO.mission}
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-[#EFEAE0]/90 ring-1 ring-[#1D1B18]/8">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#C97A2B]">
                          Our Vision
                        </p>
                        <p className="text-xs sm:text-sm text-[#1D1B18]/90 mt-1.5 leading-relaxed">
                          {COMPANY_INFO.vision}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'whatwedo' && (
                    <motion.ul
                      key="whatwedo"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-2"
                    >
                      {COMPANY_INFO.whatWeDo.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#1D1B18]/85">
                          <CheckCircle2 className="w-4 h-4 text-[#3B6E38] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </motion.ul>
                  )}

                  {activeTab === 'strengths' && (
                    <motion.div
                      key="strengths"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3"
                    >
                      <ul className="grid sm:grid-cols-2 gap-2">
                        {COMPANY_INFO.strengths.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#1D1B18]/85">
                            <CheckCircle2 className="w-4 h-4 text-[#C97A2B] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5">
                        {COMPANY_INFO.values.map((val) => (
                          <span
                            key={val}
                            className="px-2.5 py-1 rounded-full bg-[#14281D]/8 text-[#14281D] text-[11px] font-semibold"
                          >
                            {val}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Deep Loam Section: Triple Action Formula + Interactive Crop Lifecycle */}
      <section id="formula" className="py-12 sm:py-20 bg-[#14281D] text-[#F7F4EC] relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#6FA33D]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 -left-24 w-96 h-96 rounded-full bg-[#E5A93C]/8 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#E5A93C]">
                Our Triple Action Formula
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl lg:text-[2.75rem] mt-1.5 leading-tight">
                Three Grounded Dimensions for Farm Prosperity.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#E5DEC9]/75 max-w-sm">
              Swipe or explore all three pillars connecting lab soil data, organic inputs, and village-level farmer education.
            </p>
          </div>

          {/* 3-Dimension Cards: Horizontal Snap Swipe on Mobile, Grid on Desktop */}
          <div className="mt-8 flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 -mx-4 px-4 md:mx-0 md:px-0">
            {COMPANY_INFO.actionFormula.map((item, idx) => {
              const Icon = STEP_ICONS[idx];
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="snap-center shrink-0 w-[82vw] sm:w-[62vw] md:w-auto group relative rounded-3xl bg-[#0E1D15]/80 ring-1 ring-white/12 p-5 sm:p-6 hover:ring-[#E5A93C]/55 transition-all shadow-lg flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-[#E5A93C]/15 text-[#E5A93C] ring-1 ring-[#E5A93C]/30">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-serif text-3xl text-white/15 group-hover:text-[#E5A93C]/45 transition-colors">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6FA33D] mt-4">
                      Step {item.step} • {item.subtitle}
                    </p>
                    <h3 className="font-serif text-xl sm:text-2xl mt-1 text-[#F7F4EC]">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-[#E5DEC9]/80 mt-2.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/10 text-xs font-semibold text-[#E5A93C]">
                    {item.metric}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Interactive Crop Lifecycle Stage Explorer */}
          <div className="mt-10 sm:mt-14 rounded-3xl bg-[#0E1D15]/85 ring-1 ring-white/12 p-4 sm:p-7 shadow-2xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-4 border-b border-white/10">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#E5A93C]">
                  Interactive Crop Stage Guide
                </p>
                <h3 className="font-serif text-xl sm:text-2xl mt-0.5">
                  Match Formulations to Your Crop Stage
                </h3>
              </div>
              <p className="text-xs text-[#E5DEC9]/75">Tap a stage to inspect products</p>
            </div>

            {/* Stage Selector Pills */}
            <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {STAGES.map((st) => {
                const isActive = st.stage === activeStage;
                return (
                  <button
                    key={st.stage}
                    type="button"
                    onClick={() => setActiveStage(st.stage)}
                    className={`relative shrink-0 px-3.5 py-2 rounded-2xl text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#14281D]'
                        : 'bg-white/6 text-[#E5DEC9] hover:bg-white/12 ring-1 ring-white/10'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="stagePill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-2xl bg-[#E5A93C] shadow-md"
                      />
                    )}
                    <span className="relative z-10 block text-xs font-bold">{st.label}</span>
                    <span
                      className={`relative z-10 block text-[10px] ${
                        isActive ? 'text-[#14281D]/80' : 'text-[#E5DEC9]/65'
                      }`}
                    >
                      {st.days}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-5"
              >
                <p className="text-xs sm:text-sm text-[#E5DEC9]/90 mb-4">{currentStageMeta.summary}</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {stageProducts.map((product) => (
                    <motion.button
                      key={product.id}
                      type="button"
                      whileHover={{ y: -2 }}
                      onClick={() => onSelectProduct(product)}
                      className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/6 hover:bg-white/12 ring-1 ring-white/12 hover:ring-[#E5A93C]/50 text-left transition-all cursor-pointer"
                    >
                      <div className="w-14 h-16 rounded-xl bg-[#F7F4EC] p-1 shrink-0 flex items-center justify-center">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-auto object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] text-[#E5A93C] font-semibold">
                          {product.gujaratiName}
                        </p>
                        <h4 className="font-serif text-base sm:text-lg text-white truncate">
                          {product.name}
                        </h4>
                        <p className="text-[11px] text-[#E5DEC9]/75 line-clamp-1">
                          {product.subtitle}
                        </p>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6FA33D] mt-1 group-hover:translate-x-1 transition-transform">
                          Dosage &amp; Details <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}
