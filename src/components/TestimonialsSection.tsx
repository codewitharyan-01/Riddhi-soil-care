import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Quote,
  Play,
  Languages,
  MapPin,
  Sprout,
  X,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  MessageSquareQuote,
  Video,
} from 'lucide-react';
import { FARMER_TESTIMONIALS, VIDEO_STORIES, type VideoStory } from '../data/testimonials';
import { COMPANY_INFO } from '../data/company';

export function TestimonialsSection() {
  const [tab, setTab] = useState<'quotes' | 'videos'>('quotes');
  const [lang, setLang] = useState<'en' | 'gu'>('en');
  const [activeVideo, setActiveVideo] = useState<VideoStory | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const slideTrack = (dir: 'left' | 'right') => {
    if (!trackRef.current) return;
    const step = trackRef.current.clientWidth * 0.85;
    trackRef.current.scrollBy({
      left: dir === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  return (
    <section id="testimonials" className="py-12 sm:py-20 bg-[#14281D] text-[#F7F4EC] relative overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-1/3 w-96 h-96 rounded-full bg-[#E5A93C]/6 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header + Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#E5A93C]">
              Voices From The Soil
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-[2.75rem] mt-1.5 leading-tight">
              Real Field Results Shared by Gujarat Farmers.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Switch between Quotes & Videos */}
            <div className="inline-flex p-1 rounded-full bg-[#0E1D15] ring-1 ring-white/15">
              {(
                [
                  { id: 'quotes', label: 'Farmer Quotes (8)', Icon: MessageSquareQuote },
                  { id: 'videos', label: 'Field Videos (8)', Icon: Video },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTab(id)}
                    className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      active ? 'text-[#14281D]' : 'text-[#E5DEC9] hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="voicesTabPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-[#E5A93C]"
                      />
                    )}
                    <Icon className="w-3.5 h-3.5 relative z-10" />
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Bilingual Switcher (shown on Quotes tab) */}
            {tab === 'quotes' && (
              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#0E1D15] ring-1 ring-white/15">
                <Languages className="w-3.5 h-3.5 text-[#E5A93C] ml-2 mr-0.5" />
                {(['en', 'gu'] as const).map((code) => {
                  const active = lang === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      className={`relative px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        active ? 'text-[#14281D]' : 'text-[#E5DEC9] hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="langPill"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#6FA33D]"
                        />
                      )}
                      <span className="relative z-10">{code === 'en' ? 'EN' : 'ગુજ'}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Carousel Controls */}
            <div className="flex items-center gap-1.5 ml-auto sm:ml-0">
              <button
                type="button"
                onClick={() => slideTrack('left')}
                aria-label="Scroll left"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => slideTrack('right')}
                aria-label="Scroll right"
                className="w-8 h-8 rounded-full bg-[#E5A93C] text-[#14281D] flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Swipe Carousel Deck (Compact on BOTH Mobile & Desktop!) */}
        <AnimatePresence mode="wait">
          {tab === 'quotes' ? (
            <motion.div
              key="quotes-deck"
              ref={trackRef}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="mt-8 flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-2"
            >
              {FARMER_TESTIMONIALS.map((item) => (
                <article
                  key={item.id}
                  className="snap-center shrink-0 w-[82vw] sm:w-[46vw] lg:w-[295px] rounded-3xl bg-[#0E1D15]/85 ring-1 ring-white/12 p-5 flex flex-col justify-between hover:ring-[#E5A93C]/50 transition-all shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-[#6FA33D]/20 text-[#D9F2B4] text-[11px] font-semibold">
                        {item.productUsed}
                      </span>
                      <Quote className="w-4 h-4 text-[#E5A93C]/50 shrink-0" />
                    </div>

                    <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#E5A93C]">
                      {item.highlight}
                    </p>

                    <p
                      className={`mt-2.5 text-xs sm:text-sm leading-relaxed text-[#E5DEC9]/90 ${
                        lang === 'gu' ? 'font-[var(--font-gujarati)]' : ''
                      }`}
                    >
                      “{lang === 'gu' ? item.gujaratiQuote : item.englishQuote}”
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center gap-3">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.farmerName}
                        className="w-10 h-10 rounded-full object-cover ring-2 ring-[#E5A93C]/40 shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-[#3B6E38]/35 text-[#E5A93C] font-serif font-bold flex items-center justify-center ring-1 ring-[#E5A93C]/30 shrink-0">
                        {item.farmerName.charAt(0)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="font-semibold text-sm text-white truncate">
                        {lang === 'gu' ? item.gujaratiName : item.farmerName}
                      </h3>
                      <p className="text-[11px] text-[#E5DEC9]/70 flex items-center gap-1 truncate">
                        <MapPin className="w-3 h-3 text-[#E5A93C] shrink-0" />
                        <span className="truncate">
                          {lang === 'gu' ? item.gujaratiLocation : item.location}
                        </span>
                      </p>
                      <p className="text-[11px] text-[#6FA33D] flex items-center gap-1 mt-0.5">
                        <Sprout className="w-3 h-3 shrink-0" /> {item.crop}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="videos-deck"
              ref={trackRef}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="mt-8 space-y-5"
            >
              <div className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-2">
                {VIDEO_STORIES.map((vid) => (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => setActiveVideo(vid)}
                    className="snap-center shrink-0 w-[80vw] sm:w-[46vw] lg:w-[295px] group text-left rounded-2xl bg-[#0E1D15] ring-1 ring-white/12 hover:ring-[#E5A93C]/55 overflow-hidden transition-all cursor-pointer shadow-md"
                  >
                    <div className="relative aspect-video bg-black overflow-hidden">
                      <img
                        src={`https://i.ytimg.com/vi/${vid.youtubeId}/hqdefault.jpg`}
                        alt={vid.title}
                        loading="lazy"
                        className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="w-11 h-11 rounded-full bg-[#E5A93C] text-[#14281D] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </span>
                      </div>
                      <span className="absolute bottom-2 left-2.5 px-2.5 py-0.5 rounded-full bg-black/75 text-[10px] font-semibold text-[#E5A93C]">
                        {vid.cropTag}
                      </span>
                    </div>
                    <div className="p-4">
                      <p className="text-[11px] font-semibold text-[#6FA33D]">{vid.productTag}</p>
                      <h4 className="text-sm font-medium text-[#F7F4EC] mt-1 line-clamp-2 leading-snug">
                        {vid.title}
                      </h4>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex justify-end">
                <a
                  href={COMPANY_INFO.socials.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/18 text-xs font-semibold text-[#F7F4EC] ring-1 ring-white/15"
                >
                  <span>Watch More on Official YouTube Channel</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#E5A93C]" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Video Player Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-[#14281D] rounded-3xl overflow-hidden ring-1 ring-white/15 shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
                <div className="min-w-0 pr-4">
                  <p className="text-xs text-[#E5A93C] font-semibold">{activeVideo.productTag}</p>
                  <h4 className="text-sm sm:text-base font-semibold text-white truncate">
                    {activeVideo.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  aria-label="Close video player"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="aspect-video bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
