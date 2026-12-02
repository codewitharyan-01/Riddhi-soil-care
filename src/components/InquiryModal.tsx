import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from '../data/products';

interface InquiryModalProps {
  open: boolean;
  defaultSubject?: string;
  onClose: () => void;
}

export function InquiryModal({ open, defaultSubject, onClose }: InquiryModalProps) {
  const [subject, setSubject] = useState(defaultSubject || 'Bhoomicare');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [village, setVillage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const waUrl = `https://wa.me/917201099111?text=${encodeURIComponent(
    `Hello Riddhi Soilcare, I am ${name} (${phone}) from ${village || 'Gujarat'}. I want details about: ${subject}.`
  )}`;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-[#0E1D15]/75 backdrop-blur-sm flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 12 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 12 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-lg rounded-3xl bg-[#F7F4EC] text-[#1D1B18] shadow-2xl overflow-hidden ring-1 ring-black/10"
        >
          <div className="flex items-center justify-between px-6 py-4 bg-[#14281D] text-[#F7F4EC]">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#E5A93C]">
                Direct Agronomy Support
              </p>
              <h3 className="font-serif text-xl">Quick Farm Consultation</h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6">
            {submitted ? (
              <div className="py-6 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#3B6E38] mx-auto" />
                <h4 className="font-serif text-2xl text-[#14281D]">Thank you, {name}!</h4>
                <p className="text-sm text-[#5C574D]">
                  Tap below to send your request for <strong>{subject}</strong> directly to our Riddhi Soilcare WhatsApp desk.
                </p>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3B6E38] text-white font-semibold text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open WhatsApp Now</span>
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C574D] mb-1">
                    Topic / Product
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#EFEAE0] text-sm font-medium ring-1 ring-[#1D1B18]/10"
                  >
                    <option value="Soil Testing & Crop Consultation">
                      Soil Testing &amp; Crop Consultation
                    </option>
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name} ({p.gujaratiName})
                      </option>
                    ))}
                    <option value="Quality Seed Selection Program">Organic Seeds</option>
                    <option value="Cost-Effective Agriculture Equipment">Agriculture Equipment</option>
                    <option value="Dealer / Distributor Partnership">
                      Dealer / Distributor Partnership
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C574D] mb-1">
                    Farmer / Dealer Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#EFEAE0] text-sm ring-1 ring-[#1D1B18]/10"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C574D] mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#EFEAE0] text-sm ring-1 ring-[#1D1B18]/10"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C574D] mb-1">
                      Village / Taluka
                    </label>
                    <input
                      type="text"
                      value={village}
                      onChange={(e) => setVillage(e.target.value)}
                      placeholder="e.g. Bavla / Amreli"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#EFEAE0] text-sm ring-1 ring-[#1D1B18]/10"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#C97A2B] hover:bg-[#b56b22] text-white font-semibold text-sm cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Continue to Guidance</span>
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
