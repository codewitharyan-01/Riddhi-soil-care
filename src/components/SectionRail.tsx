import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const SECTIONS = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'Story' },
  { id: 'formula', label: 'Formula' },
  { id: 'products', label: 'Inputs' },
  { id: 'services', label: 'Trust' },
  { id: 'testimonials', label: 'Voices' },
  { id: 'activity', label: 'Sabhas' },
  { id: 'contact', label: 'Contact' },
];

export function SectionRail() {
  const [activeId, setActiveId] = useState('top');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    for (const sec of SECTIONS) {
      const el = document.getElementById(sec.id);
      if (!el) continue;
      const obs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveId(sec.id);
            }
          }
        },
        { rootMargin: '-40% 0px -45% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    }
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <aside
      aria-label="Section Quick Navigation"
      className="hidden 2xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2"
    >
      <div className="rounded-2xl bg-[#14281D]/80 backdrop-blur-md ring-1 ring-white/15 px-2.5 py-3 shadow-xl flex flex-col gap-2">
        {SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="group flex items-center justify-end gap-2 text-[11px] font-semibold transition-colors"
            >
              <span
                className={`transition-all duration-200 ${
                  isActive
                    ? 'text-[#E5A93C] opacity-100'
                    : 'text-[#E5DEC9]/55 opacity-70 group-hover:opacity-100 group-hover:text-white'
                }`}
              >
                {sec.label}
              </span>
              <span className="relative w-2.5 h-2.5 flex items-center justify-center">
                {isActive && (
                  <motion.span
                    layoutId="railDot"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#E5A93C]"
                  />
                )}
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isActive ? 'bg-transparent' : 'bg-white/35 group-hover:bg-white/75'
                  }`}
                />
              </span>
            </a>
          );
        })}
      </div>
    </aside>
  );
}
