import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  Phone,
  FileDown,
  Menu,
  X,
  ChevronDown,
  Sprout,
  MessageCircle,
  FlaskConical,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { PRODUCTS, type Product } from '../data/products';

interface NavbarProps {
  onOpenInquiry: (productName?: string) => void;
  onSelectProduct: (product: Product) => void;
  onOpenCerts: () => void;
}

export function Navbar({ onOpenInquiry, onSelectProduct, onOpenCerts }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'company' | 'products' | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<'company' | 'products' | null>('products');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass = `px-3 py-1.5 rounded-full text-sm font-medium transition-colors flex items-center gap-1 cursor-pointer ${
    scrolled
      ? 'text-[#1D1B18]/85 hover:text-[#14281D] hover:bg-[#14281D]/6'
      : 'text-[#F7F4EC]/90 hover:text-white hover:bg-white/12'
  }`;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-400 ${
          scrolled
            ? 'bg-[#F7F4EC]/95 backdrop-blur-md border-b border-[#1D1B18]/10 shadow-sm py-2'
            : 'bg-gradient-to-b from-[#0E1D15]/85 via-[#0E1D15]/45 to-transparent py-3'
        }`}
      >
        {/* Top Scroll Progress Indicator */}
        <motion.div
          style={{ scaleX }}
          className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#6FA33D] via-[#E5A93C] to-[#C97A2B] origin-left"
        />

        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <a href="#top" className="flex items-center gap-2.5 shrink-0 group">
            <div className="bg-white/95 rounded-xl px-2.5 py-1 shadow-sm ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-[1.03]">
              <img
                src="/images/logo.png"
                alt="Riddhi Soilcare — Improve The Way of Farming"
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </div>
          </a>

          {/* Compact Desktop Navigation with Dropdowns */}
          <nav className="hidden lg:flex items-center gap-1">
            <a href="#top" className={linkClass}>
              Home
            </a>

            {/* Company & Brochures Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('company')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() => setOpenMenu((m) => (m === 'company' ? null : 'company'))}
                className={linkClass}
              >
                <span>About</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === 'company' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openMenu === 'company' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-0 mt-1.5 w-64 rounded-2xl bg-[#F7F4EC] text-[#1D1B18] shadow-2xl ring-1 ring-[#1D1B18]/10 p-2 space-y-0.5"
                  >
                    <a
                      href="#about"
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-[#EFEAE0] text-sm font-medium"
                    >
                      <span>Who We Are &amp; Mission</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#5C574D]" />
                    </a>
                    <a
                      href="#formula"
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-[#EFEAE0] text-sm font-medium"
                    >
                      <span>Triple Action Formula</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#5C574D]" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onOpenCerts();
                      }}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-[#EFEAE0] text-sm font-medium cursor-pointer"
                    >
                      <span>NPOP &amp; ISO Certificates</span>
                      <ShieldCheck className="w-4 h-4 text-[#3B6E38]" />
                    </button>
                    <div className="my-1.5 border-t border-[#1D1B18]/10" />
                    <p className="px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#5C574D]">
                      Download Brochures
                    </p>
                    <a
                      href={COMPANY_INFO.brochures.gujarati}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between px-3.5 py-2 rounded-xl hover:bg-[#EFEAE0] text-xs font-semibold text-[#14281D]"
                    >
                      <span>Brochure — ગુજરાતી (2023)</span>
                      <FileDown className="w-3.5 h-3.5 text-[#3B6E38]" />
                    </a>
                    <a
                      href={COMPANY_INFO.brochures.english}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between px-3.5 py-2 rounded-xl hover:bg-[#EFEAE0] text-xs font-semibold text-[#14281D]"
                    >
                      <span>Product Brochure — English</span>
                      <FileDown className="w-3.5 h-3.5 text-[#C97A2B]" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Products & Services Mega Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('products')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() => setOpenMenu((m) => (m === 'products' ? null : 'products'))}
                className={linkClass}
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === 'products' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openMenu === 'products' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-1/2 -translate-x-1/2 mt-1.5 w-[520px] rounded-3xl bg-[#F7F4EC] text-[#1D1B18] shadow-2xl ring-1 ring-[#1D1B18]/12 p-4"
                  >
                    <div className="flex items-center justify-between px-2 pb-2.5 border-b border-[#1D1B18]/10">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#C97A2B]">
                        10 Certified Organic Inputs
                      </span>
                      <a
                        href="#products"
                        onClick={() => setOpenMenu(null)}
                        className="text-xs font-semibold text-[#3B6E38] hover:underline"
                      >
                        View All &amp; Filter →
                      </a>
                    </div>

                    <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                      {PRODUCTS.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            setOpenMenu(null);
                            onSelectProduct(p);
                          }}
                          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#EFEAE0] text-left transition-colors cursor-pointer"
                        >
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-8 h-9 object-contain shrink-0 rounded-md bg-white p-0.5 ring-1 ring-black/5"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#14281D] truncate">
                              {p.name}{' '}
                              <span className="font-normal text-[#5C574D]">({p.gujaratiName})</span>
                            </p>
                            <p className="text-[10px] text-[#5C574D] truncate">{p.subtitle}</p>
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-[#1D1B18]/10 flex items-center justify-between gap-2 px-1">
                      <a
                        href="#services"
                        onClick={() => setOpenMenu(null)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EFEAE0] hover:bg-[#E5DEC9] text-xs font-semibold text-[#14281D]"
                      >
                        <FlaskConical className="w-3.5 h-3.5 text-[#3B6E38]" />
                        <span>Soil Testing • Seeds • Equipment</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          onOpenInquiry();
                        }}
                        className="text-xs font-semibold text-[#C97A2B] hover:underline cursor-pointer"
                      >
                        Ask Agronomist →
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a href="#testimonials" className={linkClass}>
              Testimonials
            </a>
            <a href="#activity" className={linkClass}>
              Activity
            </a>
            <a href="#contact" className={linkClass}>
              Contact
            </a>
          </nav>

          {/* Space-Saving Icon Action Cluster */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Call Icon */}
            <a
              href={COMPANY_INFO.phoneHref}
              title={`Call ${COMPANY_INFO.phone}`}
              aria-label={`Call ${COMPANY_INFO.phone}`}
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all hover:scale-105 ${
                scrolled
                  ? 'bg-[#EFEAE0] text-[#14281D] hover:bg-[#E5DEC9] ring-1 ring-[#1D1B18]/10'
                  : 'bg-white/15 text-white hover:bg-white/25 ring-1 ring-white/20 backdrop-blur-md'
              }`}
            >
              <Phone className="w-4 h-4 text-[#E5A93C]" />
            </a>

            {/* WhatsApp Icon */}
            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noreferrer"
              title="Chat on WhatsApp"
              aria-label="Chat with Riddhi Soilcare on WhatsApp"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#3B6E38] hover:bg-[#315c2e] text-white flex items-center justify-center shadow-sm transition-all hover:scale-105 ring-1 ring-white/15"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            {/* Brochure Quick Icon (Desktop) */}
            <a
              href={COMPANY_INFO.brochures.gujarati}
              target="_blank"
              rel="noreferrer"
              title="Download Gujarati Product Brochure"
              aria-label="Download Gujarati Product Brochure"
              className={`hidden sm:flex w-10 h-10 rounded-full items-center justify-center transition-all hover:scale-105 ${
                scrolled
                  ? 'bg-[#EFEAE0] text-[#14281D] hover:bg-[#E5DEC9] ring-1 ring-[#1D1B18]/10'
                  : 'bg-white/15 text-white hover:bg-white/25 ring-1 ring-white/20 backdrop-blur-md'
              }`}
            >
              <FileDown className="w-4 h-4" />
            </a>

            {/* Compact Consult CTA */}
            <button
              type="button"
              onClick={() => onOpenInquiry()}
              title="Crop Guidance & Inquiry"
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 h-9 sm:h-10 rounded-full bg-[#C97A2B] hover:bg-[#b56b22] text-white text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer"
            >
              <Sprout className="w-4 h-4 shrink-0" />
              <span className="hidden md:inline">Consult</span>
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              aria-label="Open Navigation Menu"
              onClick={() => setMobileOpen(true)}
              className={`lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                scrolled
                  ? 'bg-[#EFEAE0] text-[#14281D]'
                  : 'bg-white/15 text-white backdrop-blur-md ring-1 ring-white/20'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0E1D15]/75 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto h-full w-full max-w-sm bg-[#F7F4EC] text-[#1D1B18] p-5 flex flex-col justify-between overflow-y-auto shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#1D1B18]/10">
                  <img src="/images/logo.png" alt="Riddhi Soilcare" className="h-9 w-auto" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="p-2 rounded-full bg-[#EFEAE0] text-[#1D1B18]"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-4 space-y-1">
                  <a
                    href="#top"
                    onClick={() => setMobileOpen(false)}
                    className="block px-3.5 py-2.5 rounded-xl text-base font-medium hover:bg-[#EFEAE0]"
                  >
                    Home
                  </a>

                  {/* Mobile Company Accordion */}
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setMobileAccordion((v) => (v === 'company' ? null : 'company'))
                      }
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-base font-medium hover:bg-[#EFEAE0]"
                    >
                      <span>About &amp; Brochures</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileAccordion === 'company' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {mobileAccordion === 'company' && (
                      <div className="pl-4 pr-2 py-1 space-y-1 text-sm text-[#5C574D]">
                        <a
                          href="#about"
                          onClick={() => setMobileOpen(false)}
                          className="block px-3 py-2 rounded-lg hover:bg-[#EFEAE0]"
                        >
                          Who We Are
                        </a>
                        <a
                          href="#formula"
                          onClick={() => setMobileOpen(false)}
                          className="block px-3 py-2 rounded-lg hover:bg-[#EFEAE0]"
                        >
                          Triple Action Formula
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setMobileOpen(false);
                            onOpenCerts();
                          }}
                          className="w-full text-left block px-3 py-2 rounded-lg hover:bg-[#EFEAE0] cursor-pointer"
                        >
                          Certificates
                        </button>
                        <a
                          href={COMPANY_INFO.brochures.gujarati}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#EFEAE0] text-[#14281D] font-medium"
                        >
                          <span>ગુજરાતી બ્રોશર (2023)</span>
                          <FileDown className="w-4 h-4 text-[#3B6E38]" />
                        </a>
                        <a
                          href={COMPANY_INFO.brochures.english}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#EFEAE0] text-[#14281D] font-medium"
                        >
                          <span>English Brochure</span>
                          <FileDown className="w-4 h-4 text-[#C97A2B]" />
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Mobile Products Accordion */}
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setMobileAccordion((v) => (v === 'products' ? null : 'products'))
                      }
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-base font-medium hover:bg-[#EFEAE0]"
                    >
                      <span>Products &amp; Services</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileAccordion === 'products' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {mobileAccordion === 'products' && (
                      <div className="pl-3 pr-1 py-1 grid grid-cols-2 gap-1.5">
                        {PRODUCTS.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => {
                              setMobileOpen(false);
                              onSelectProduct(p);
                            }}
                            className="px-2.5 py-2 rounded-lg bg-[#EFEAE0]/70 hover:bg-[#EFEAE0] text-left text-xs font-semibold text-[#14281D]"
                          >
                            {p.name}
                          </button>
                        ))}
                        <a
                          href="#services"
                          onClick={() => setMobileOpen(false)}
                          className="col-span-2 px-3 py-2 rounded-lg bg-[#3B6E38]/12 text-[#3B6E38] text-xs font-semibold text-center"
                        >
                          Soil Testing • Seeds • Equipment
                        </a>
                      </div>
                    )}
                  </div>

                  <a
                    href="#testimonials"
                    onClick={() => setMobileOpen(false)}
                    className="block px-3.5 py-2.5 rounded-xl text-base font-medium hover:bg-[#EFEAE0]"
                  >
                    Farmer Voices
                  </a>
                  <a
                    href="#activity"
                    onClick={() => setMobileOpen(false)}
                    className="block px-3.5 py-2.5 rounded-xl text-base font-medium hover:bg-[#EFEAE0]"
                  >
                    Field Sabhas
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setMobileOpen(false)}
                    className="block px-3.5 py-2.5 rounded-xl text-base font-medium hover:bg-[#EFEAE0]"
                  >
                    Contact &amp; Dealership
                  </a>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#1D1B18]/10 grid grid-cols-2 gap-2.5">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center justify-center gap-1.5 py-3 rounded-full bg-[#14281D] text-[#F7F4EC] text-xs font-semibold"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E5A93C]" />
                  <span>Call Now</span>
                </a>
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 py-3 rounded-full bg-[#3B6E38] text-white text-xs font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
