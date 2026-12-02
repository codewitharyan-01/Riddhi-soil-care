import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Users, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ACTIVITY_DISTRICTS, FARMER_MEETINGS, type ActivityLocation } from '../data/activities';

export function ActivityGallery() {
  const [district, setDistrict] = useState('All Districts');
  const [showAllDesktop, setShowAllDesktop] = useState(false);
  const [selectedMeeting, setSelectedMeeting] = useState<ActivityLocation | null>(null);
  const deckRef = useRef<HTMLDivElement>(null);

  const visibleMeetings =
    district === 'All Districts'
      ? FARMER_MEETINGS
      : FARMER_MEETINGS.filter((m) => m.district === district);

  const desktopMeetings =
    district !== 'All Districts' || showAllDesktop
      ? visibleMeetings
      : visibleMeetings.slice(0, 6);

  const scrollDeck = (dir: 'left' | 'right') => {
    if (!deckRef.current) return;
    const step = deckRef.current.clientWidth * 0.82;
    deckRef.current.scrollBy({
      left: dir === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  return (
    <section id="activity" className="py-12 sm:py-20 bg-[#F7F4EC] grain-overlay">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#C97A2B]">
              <Users className="w-4 h-4" /> Step C • Natural Farming Education
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-[2.75rem] text-[#14281D] mt-1.5 leading-tight">
              Village-to-Village Farmer Sabhas Across Gujarat.
            </h2>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[#3B6E38] bg-[#3B6E38]/10 px-3.5 py-2 rounded-full">
              {visibleMeetings.length} Field Locations
            </span>

            <div className="flex md:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollDeck('left')}
                aria-label="Previous meeting"
                className="w-8 h-8 rounded-full bg-[#EFEAE0] flex items-center justify-center ring-1 ring-[#1D1B18]/10"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollDeck('right')}
                aria-label="Next meeting"
                className="w-8 h-8 rounded-full bg-[#14281D] text-white flex items-center justify-center"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Gliding District Filter Pills */}
        <div className="mt-5 sm:mt-7 flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {ACTIVITY_DISTRICTS.map((dist) => {
            const active = district === dist;
            return (
              <button
                key={dist}
                type="button"
                onClick={() => setDistrict(dist)}
                className={`relative shrink-0 px-3.5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'text-[#F7F4EC]'
                    : 'bg-[#EFEAE0] text-[#5C574D] hover:text-[#1D1B18] hover:bg-[#E5DEC9]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="districtPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#14281D]"
                  />
                )}
                <span className="relative z-10">{dist}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile Horizontal Swipe Deck */}
        <div
          ref={deckRef}
          className="mt-6 flex md:hidden gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 pb-2"
        >
          {visibleMeetings.map((meeting) => (
            <div
              key={meeting.id}
              onClick={() => setSelectedMeeting(meeting)}
              className="snap-center shrink-0 w-[80vw] sm:w-[48vw] relative rounded-3xl overflow-hidden bg-[#EFEAE0] ring-1 ring-[#1D1B18]/10 cursor-pointer shadow-sm"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={meeting.image}
                  alt={meeting.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1D15]/88 via-[#0E1D15]/20 to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#F7F4EC]/92 text-[#14281D] text-[10px] font-bold flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#C97A2B]" />
                  {meeting.district}
                </span>
                <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                  <h3 className="font-serif text-lg leading-snug">{meeting.village}</h3>
                  <p className="text-[11px] text-[#E5DEC9]/90 mt-0.5 line-clamp-2">{meeting.focus}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Compact Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {desktopMeetings.map((meeting, idx) => (
            <motion.div
              key={meeting.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
              onClick={() => setSelectedMeeting(meeting)}
              className="group relative rounded-3xl overflow-hidden bg-[#EFEAE0] ring-1 ring-[#1D1B18]/10 hover:ring-[#C97A2B]/40 cursor-pointer shadow-sm hover:shadow-xl transition-all"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={meeting.image}
                  alt={meeting.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1D15]/88 via-[#0E1D15]/20 to-transparent" />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#F7F4EC]/92 text-[#14281D] text-[11px] font-bold flex items-center gap-1 shadow-sm">
                  <MapPin className="w-3 h-3 text-[#C97A2B]" />
                  {meeting.district}
                </span>
                <span className="absolute top-3.5 right-3.5 p-2 rounded-full bg-black/45 text-white opacity-80 group-hover:opacity-100 group-hover:bg-[#E5A93C] group-hover:text-[#14281D] transition-all">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-serif text-xl leading-snug">{meeting.village}</h3>
                  <p className="text-xs text-[#E5DEC9]/90 mt-1 line-clamp-2">{meeting.focus}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {district === 'All Districts' && visibleMeetings.length > 6 && (
          <div className="hidden md:flex justify-center mt-8">
            <button
              type="button"
              onClick={() => setShowAllDesktop((v) => !v)}
              className="px-6 py-3 rounded-full bg-[#EFEAE0] hover:bg-[#E5DEC9] text-[#14281D] text-sm font-semibold ring-1 ring-[#1D1B18]/10 transition-colors cursor-pointer"
            >
              {showAllDesktop
                ? 'Show Fewer Meetings'
                : `Show All ${visibleMeetings.length} Field Locations`}
            </button>
          </div>
        )}
      </div>

      {/* Photo Lightbox */}
      <AnimatePresence>
        {selectedMeeting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMeeting(null)}
            className="fixed inset-0 z-50 bg-[#0E1D15]/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-[#F7F4EC] rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 py-4 bg-[#EFEAE0] border-b border-[#1D1B18]/10">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#C97A2B]">
                    {selectedMeeting.district} District • Farmer Sabha
                  </p>
                  <h4 className="font-serif text-xl text-[#14281D]">{selectedMeeting.title}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedMeeting(null)}
                  className="p-2 rounded-full bg-[#F7F4EC] hover:bg-white cursor-pointer"
                  aria-label="Close photo"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 sm:p-6">
                <img
                  src={selectedMeeting.image}
                  alt={selectedMeeting.title}
                  className="w-full max-h-[65vh] object-contain rounded-2xl bg-black/5"
                />
                <p className="mt-4 text-sm text-[#5C574D]">{selectedMeeting.focus}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
