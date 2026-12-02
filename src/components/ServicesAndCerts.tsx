import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowRight, ShieldCheck, ZoomIn, X, FileDown, FlaskConical } from 'lucide-react';
import { SERVICES } from '../data/activities';
import { CERTIFICATES, COMPANY_INFO, type CertificateItem } from '../data/company';

interface ServicesAndCertsProps {
  onOpenInquiry: (subject?: string) => void;
  activeTab: 'services' | 'certs';
  onTabChange: (tab: 'services' | 'certs') => void;
}

export function ServicesAndCerts({
  onOpenInquiry,
  activeTab,
  onTabChange,
}: ServicesAndCertsProps) {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  return (
    <>
      <section id="services" className="py-12 sm:py-20 bg-[#EFEAE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header + Tabbed Switcher (Saves an entire vertical section!) */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#C97A2B]">
                Ecosystem &amp; Verification
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl lg:text-[2.75rem] text-[#14281D] mt-1.5 leading-tight">
                Soil Testing, Quality Seeds &amp; Audited Organic Trust.
              </h2>
            </div>

            <div className="inline-flex p-1.5 rounded-full bg-[#F7F4EC] ring-1 ring-[#1D1B18]/10 self-start">
              {(
                [
                  { id: 'services', label: 'Farm Services (3)', Icon: FlaskConical },
                  { id: 'certs', label: 'Certificates & PDFs (3)', Icon: ShieldCheck },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onTabChange(id)}
                    className={`relative flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      active ? 'text-[#F7F4EC]' : 'text-[#5C574D] hover:text-[#1D1B18]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="ecosystemTab"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-[#14281D]"
                      />
                    )}
                    <Icon className="w-3.5 h-3.5 relative z-10" />
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'services' ? (
              <motion.div
                key="services-panel"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="mt-8 flex md:grid md:grid-cols-3 gap-5 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-2"
              >
                {SERVICES.map((service) => (
                  <div
                    key={service.id}
                    className="snap-center shrink-0 w-[84vw] sm:w-[60vw] md:w-auto group rounded-3xl bg-[#F7F4EC] ring-1 ring-[#1D1B18]/10 hover:ring-[#3B6E38]/40 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-44 sm:h-52 bg-white p-2.5 overflow-hidden relative">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
                        />
                        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#14281D]/90 text-[#E5A93C] text-[10px] font-bold uppercase tracking-wider">
                          {service.badge}
                        </span>
                      </div>

                      <div className="p-5">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#3B6E38]">
                          {service.tagline}
                        </p>
                        <h3 className="font-serif text-xl text-[#14281D] mt-1">{service.title}</h3>
                        <p className="text-xs sm:text-sm text-[#5C574D] mt-2 leading-relaxed">
                          {service.summary}
                        </p>
                        <ul className="mt-3.5 space-y-1.5">
                          {service.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2 text-xs text-[#1D1B18]/85">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#3B6E38] shrink-0 mt-0.5" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="px-5 pb-5">
                      <button
                        type="button"
                        onClick={() => onOpenInquiry(service.title)}
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#14281D] hover:bg-[#3B6E38] text-[#F7F4EC] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#E5A93C]" />
                      </button>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="certs-panel"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                id="certificates"
                className="mt-8 space-y-6"
              >
                <div className="flex md:grid md:grid-cols-3 gap-5 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-2">
                  {CERTIFICATES.map((cert) => (
                    <div
                      key={cert.id}
                      onClick={() => setSelectedCert(cert)}
                      className="snap-center shrink-0 w-[82vw] sm:w-[58vw] md:w-auto group rounded-3xl bg-[#F7F4EC] hover:bg-white ring-1 ring-[#1D1B18]/10 hover:ring-[#3B6E38]/40 p-4 sm:p-5 cursor-pointer transition-all hover:shadow-xl flex flex-col"
                    >
                      <div className="relative h-52 sm:h-56 rounded-2xl bg-white p-2.5 overflow-hidden flex items-center justify-center ring-1 ring-[#1D1B18]/6">
                        <img
                          src={cert.image}
                          alt={cert.title}
                          className="max-h-full w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#14281D]/90 text-white text-[11px] font-medium">
                          <ZoomIn className="w-3 h-3 text-[#E5A93C]" />
                          Inspect
                        </span>
                      </div>

                      <div className="mt-4 flex-1 flex flex-col">
                        {cert.certNumber && (
                          <span className="inline-block self-start px-2.5 py-0.5 rounded-full bg-[#3B6E38]/12 text-[#3B6E38] text-[10px] font-bold mb-1.5">
                            {cert.certNumber}
                          </span>
                        )}
                        <h3 className="font-serif text-lg sm:text-xl text-[#14281D]">{cert.title}</h3>
                        <p className="text-xs font-semibold text-[#C97A2B] mt-0.5">
                          {cert.authority}
                        </p>
                        <p className="text-xs sm:text-sm text-[#5C574D] mt-2 leading-relaxed">
                          {cert.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Brochure Downloads Strip */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#F7F4EC] ring-1 ring-[#1D1B18]/10">
                  <p className="text-xs sm:text-sm font-semibold text-[#14281D]">
                    Download Official Riddhi Soilcare Product Brochures:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={COMPANY_INFO.brochures.gujarati}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#14281D] text-white text-xs font-semibold"
                    >
                      <FileDown className="w-3.5 h-3.5 text-[#E5A93C]" />
                      <span>ગુજરાતી બ્રોશર PDF</span>
                    </a>
                    <a
                      href={COMPANY_INFO.brochures.english}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#C97A2B] text-white text-xs font-semibold"
                    >
                      <FileDown className="w-3.5 h-3.5" />
                      <span>English Brochure PDF</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 bg-[#0E1D15]/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-[#F7F4EC] rounded-3xl p-4 sm:p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#1D1B18]/10">
                <div>
                  <h4 className="font-serif text-lg sm:text-xl text-[#14281D]">
                    {selectedCert.title}
                  </h4>
                  <p className="text-xs text-[#5C574D]">{selectedCert.authority}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="p-2 rounded-full bg-[#EFEAE0] hover:bg-[#E5DEC9] cursor-pointer"
                  aria-label="Close certificate preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-4 bg-white rounded-2xl p-3 flex justify-center max-h-[75vh] overflow-auto">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="max-h-[68vh] w-auto object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
