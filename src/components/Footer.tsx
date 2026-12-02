import { motion } from 'framer-motion';
import {
  FileDown,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ArrowUp,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Award,
  Sprout,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { PRODUCTS, type Product } from '../data/products';

interface FooterProps {
  onSelectProduct: (product: Product) => void;
  onOpenInquiry: (subject?: string) => void;
  onOpenCerts: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onSelectProduct, onOpenInquiry, onOpenCerts }: FooterProps) {
  return (
    <footer className="bg-[#0E1D15] text-[#E5DEC9] relative overflow-hidden pt-8">
      {/* Pre-Footer Harvest CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55 }}
          className="relative rounded-3xl overflow-hidden bg-[#14281D] ring-1 ring-white/15 shadow-2xl p-6 sm:p-10 lg:p-12"
        >
          <img
            src="/images/hero-farm.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-22 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E1D15]/95 via-[#14281D]/88 to-[#14281D]/75 pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#E5A93C]">
                <Sprout className="w-4 h-4" /> Transform Your Next Harvest
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#F7F4EC] leading-tight">
                Ready for Living Soil &amp; Residue-Free Crop Yields?
              </h2>
              <p className="text-xs sm:text-sm text-[#E5DEC9]/85 leading-relaxed">
                Speak directly with our Gujarat agronomy desk for tailored dosage schedules, soil testing, or taluka dealership inquiries.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenInquiry('Soil Testing & Crop Consultation')}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-[#E5A93C] hover:bg-[#d69828] text-[#14281D] font-bold text-xs sm:text-sm shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Free Crop Guidance</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-[#3B6E38] hover:bg-[#315d2e] text-white font-semibold text-xs sm:text-sm ring-1 ring-white/15 transition-all hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Brand & Trust */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <div className="inline-flex items-center gap-3 bg-white rounded-2xl p-2.5 shadow-md">
              <img
                src="/images/logo-footer.png"
                alt="Riddhi Soilcare"
                className="h-11 w-auto object-contain"
              />
            </div>

            <p className="text-sm text-[#E5DEC9]/80 leading-relaxed max-w-sm">
              {COMPANY_INFO.aboutSummary}
            </p>

            {/* Cert Badges */}
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/8 text-[11px] font-semibold text-[#D9F2B4] ring-1 ring-white/12">
                <ShieldCheck className="w-3.5 h-3.5 text-[#6FA33D]" />
                NPOP/IM/281220971
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/8 text-[11px] font-semibold text-[#E5A93C] ring-1 ring-white/12">
                <Award className="w-3.5 h-3.5" />
                ISO 9001:2015
              </span>
            </div>

            {/* Social Icon Row */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={COMPANY_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Riddhi Soilcare on Instagram"
                className="w-10 h-10 rounded-full bg-white/8 hover:bg-[#E5A93C] text-[#F7F4EC] hover:text-[#14281D] flex items-center justify-center ring-1 ring-white/12 transition-all hover:scale-105"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={COMPANY_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Riddhi Soilcare on Facebook"
                className="w-10 h-10 rounded-full bg-white/8 hover:bg-[#E5A93C] text-[#F7F4EC] hover:text-[#14281D] flex items-center justify-center ring-1 ring-white/12 transition-all hover:scale-105"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href={COMPANY_INFO.socials.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="Riddhi Soilcare on YouTube"
                className="w-10 h-10 rounded-full bg-white/8 hover:bg-[#E5A93C] text-[#F7F4EC] hover:text-[#14281D] flex items-center justify-center ring-1 ring-white/12 transition-all hover:scale-105"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Organic Inputs Direct Dossiers */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-lg text-white">Organic Formulations</h4>
            <div className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs sm:text-sm">
              {PRODUCTS.map((prod) => (
                <button
                  key={prod.id}
                  type="button"
                  onClick={() => onSelectProduct(prod)}
                  className="text-left text-[#E5DEC9]/80 hover:text-[#E5A93C] transition-colors cursor-pointer truncate"
                >
                  • {prod.name}
                </button>
              ))}
            </div>
          </div>

          {/* Col 3: Company & Brochures */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-lg text-white">Company</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#E5DEC9]/80">
              <li>
                <a href="#about" className="hover:text-[#E5A93C] transition-colors">
                  Who We Are
                </a>
              </li>
              <li>
                <a href="#formula" className="hover:text-[#E5A93C] transition-colors">
                  Action Formula
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#E5A93C] transition-colors">
                  Soil Testing &amp; Seeds
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCerts}
                  className="hover:text-[#E5A93C] transition-colors cursor-pointer"
                >
                  Certificates
                </button>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[#E5A93C] transition-colors">
                  Farmer Voices
                </a>
              </li>
              <li>
                <a href="#activity" className="hover:text-[#E5A93C] transition-colors">
                  Field Sabhas
                </a>
              </li>
            </ul>

            <div className="pt-2 space-y-2">
              <a
                href={COMPANY_INFO.brochures.gujarati}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93C] hover:underline"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>ગુજરાતી બ્રોશર PDF</span>
              </a>
              <br />
              <a
                href={COMPANY_INFO.brochures.english}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6FA33D] hover:underline"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>English Brochure PDF</span>
              </a>
            </div>
          </div>

          {/* Col 4: Contact & 3 Addresses */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-4">
            <h4 className="font-serif text-lg text-white">Offices &amp; Plant</h4>
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E5A93C] shrink-0" />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-bold text-white hover:text-[#E5A93C]"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#E5A93C] shrink-0 mt-0.5" />
                <div className="min-w-0 space-y-0.5">
                  <a
                    href={`mailto:${COMPANY_INFO.emails[0]}`}
                    className="block truncate hover:text-[#E5A93C]"
                  >
                    {COMPANY_INFO.emails[0]}
                  </a>
                  <a
                    href={`mailto:${COMPANY_INFO.emails[1]}`}
                    className="block truncate text-xs text-[#E5DEC9]/70 hover:text-[#E5A93C]"
                  >
                    {COMPANY_INFO.emails[1]}
                  </a>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                {COMPANY_INFO.locations.map((loc) => (
                  <div
                    key={loc.id}
                    className="p-2.5 rounded-xl bg-white/5 ring-1 ring-white/8 text-xs text-[#E5DEC9]/80"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#F7F4EC] flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#6FA33D]" /> {loc.badge}
                      </span>
                      <a
                        href={loc.mapLink}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[10px] font-semibold text-[#E5A93C] hover:underline inline-flex items-center gap-0.5"
                      >
                        Map <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                    <p className="mt-1 leading-relaxed text-[11px]">{loc.address}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E5DEC9]/65">
          <p className="text-center sm:text-left">
            © {CURRENT_YEAR} Riddhi Soilcare | Gujarat, India • Improve The Way of Farming
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/8 hover:bg-[#E5A93C] hover:text-[#14281D] text-[#F7F4EC] font-semibold transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" /> Back to Top
          </a>
        </div>
      </div>

      {/* Compact Floating Quick-Contact Dock */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2.5">
        <a
          href={COMPANY_INFO.phoneHref}
          aria-label="Call Riddhi Soilcare"
          title={`Call ${COMPANY_INFO.phone}`}
          className="w-11 h-11 rounded-full bg-[#14281D] hover:bg-[#1e3c2c] text-[#E5A93C] flex items-center justify-center shadow-lg ring-1 ring-white/20 transition-transform hover:scale-108 sm:hidden"
        >
          <Phone className="w-4 h-4" />
        </a>
        <a
          href={COMPANY_INFO.whatsappHref}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with Riddhi Soilcare on WhatsApp"
          className="inline-flex items-center gap-2 px-3.5 sm:px-4 h-11 rounded-full bg-[#3B6E38] hover:bg-[#315c2e] text-white font-semibold text-xs sm:text-sm shadow-xl ring-2 ring-[#F7F4EC]/30 transition-transform hover:scale-105"
        >
          <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="hidden sm:inline">Chat With Agronomist</span>
        </a>
      </div>
    </footer>
  );
}
