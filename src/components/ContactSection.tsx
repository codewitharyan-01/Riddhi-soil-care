import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Building2,
  Factory,
  MessageCircle,
  ExternalLink,
  Handshake,
  Sprout,
  Copy,
  Check,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { PRODUCTS } from '../data/products';

export function ContactSection() {
  const [formTab, setFormTab] = useState<'farmer' | 'dealer'>('farmer');
  const [activeLocId, setActiveLocId] = useState(COMPANY_INFO.locations[0].id);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const [farmerForm, setFarmerForm] = useState({
    product: 'Bhoomicare',
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [farmerSubmitted, setFarmerSubmitted] = useState(false);

  const [dealerForm, setDealerForm] = useState({
    name: '',
    firmName: '',
    phone: '',
    address: '',
    reason: '',
  });
  const [dealerSubmitted, setDealerSubmitted] = useState(false);

  const activeLocation =
    COMPANY_INFO.locations.find((l) => l.id === activeLocId) || COMPANY_INFO.locations[0];

  const handleCopyPhone = () => {
    navigator.clipboard?.writeText(COMPANY_INFO.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 1800);
  };

  const handleFarmerSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!farmerForm.name.trim() || !farmerForm.phone.trim()) return;
    setFarmerSubmitted(true);
  };

  const handleDealerSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!dealerForm.name.trim() || !dealerForm.phone.trim()) return;
    setDealerSubmitted(true);
  };

  const farmerWhatsappUrl = `https://wa.me/917201099111?text=${encodeURIComponent(
    `Hello Riddhi Soilcare, my name is ${farmerForm.name || 'a farmer'}. I am inquiring about ${farmerForm.product}. Phone: ${farmerForm.phone}. ${farmerForm.message}`
  )}`;

  const dealerWhatsappUrl = `https://wa.me/917201099111?text=${encodeURIComponent(
    `Hello Riddhi Soilcare, I would like to become a Dealer/Distributor. Name: ${dealerForm.name}, Firm: ${dealerForm.firmName}, Location: ${dealerForm.address}, Contact: ${dealerForm.phone}. ${dealerForm.reason}`
  )}`;

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#EFEAE0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#C97A2B]">
            Connect With Riddhi Soilcare
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#14281D] mt-2 leading-tight">
            Talk to Our Agronomy Team or Join Our Dealer Network.
          </h2>
          <p className="text-[#5C574D] mt-3 text-sm sm:text-base lg:text-lg">
            Whether you need crop-specific dosage advice, soil testing support, or dealership opportunities in your taluka—we respond promptly.
          </p>
        </div>

        <div className="mt-10 sm:mt-12 grid lg:grid-cols-12 gap-7 sm:gap-8 items-start">
          {/* Left: Dual Interactive Inquiry Card with Gliding Tab */}
          <div className="lg:col-span-6 rounded-3xl bg-[#F7F4EC] p-5 sm:p-8 ring-1 ring-[#1D1B18]/10 shadow-sm">
            <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-[#EFEAE0]">
              {(
                [
                  { id: 'farmer', label: 'Quick Crop Inquiry', Icon: Sprout, color: 'bg-[#14281D]' },
                  { id: 'dealer', label: 'Become a Dealer', Icon: Handshake, color: 'bg-[#C97A2B]' },
                ] as const
              ).map(({ id, label, Icon, color }) => {
                const active = formTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setFormTab(id)}
                    className={`relative flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-[#5C574D] hover:text-[#1D1B18]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="contactFormTab"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className={`absolute inset-0 rounded-xl ${color} shadow-sm`}
                      />
                    )}
                    <Icon className="w-4 h-4 relative z-10 shrink-0" />
                    <span className="relative z-10 truncate">{label}</span>
                  </button>
                );
              })}
            </div>

            {formTab === 'farmer' ? (
              farmerSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-10 text-center space-y-4"
                >
                  <CheckCircle2 className="w-12 h-12 text-[#3B6E38] mx-auto" />
                  <h3 className="font-serif text-2xl text-[#14281D]">
                    Inquiry Ready for {farmerForm.name}!
                  </h3>
                  <p className="text-sm text-[#5C574D] max-w-md mx-auto">
                    Your inquiry for <strong>{farmerForm.product}</strong> has been prepared. Send it straight to our WhatsApp desk or call us directly for immediate agronomy guidance.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <a
                      href={farmerWhatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3B6E38] text-white text-sm font-semibold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setFarmerSubmitted(false)}
                      className="px-5 py-2.5 rounded-full bg-[#EFEAE0] text-[#1D1B18] text-sm font-semibold cursor-pointer"
                    >
                      New Inquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleFarmerSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C574D] mb-1.5">
                      Select Product or Service
                    </label>
                    <select
                      value={farmerForm.product}
                      onChange={(e) => setFarmerForm({ ...farmerForm, product: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#EFEAE0] text-sm font-medium text-[#1D1B18] ring-1 ring-[#1D1B18]/10 focus:outline-none focus:ring-2 focus:ring-[#3B6E38]"
                    >
                      {PRODUCTS.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name} ({p.gujaratiName})
                        </option>
                      ))}
                      <option value="Soil Testing">Soil Testing</option>
                      <option value="Organic Seeds">Organic Seeds</option>
                      <option value="Agriculture Equipment">Agriculture Equipment</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C574D] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={farmerForm.name}
                        onChange={(e) => setFarmerForm({ ...farmerForm, name: e.target.value })}
                        placeholder="e.g. Rameshbhai Patel"
                        className="w-full px-4 py-3 rounded-xl bg-[#EFEAE0] text-sm ring-1 ring-[#1D1B18]/10 focus:outline-none focus:ring-2 focus:ring-[#3B6E38]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C574D] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={farmerForm.phone}
                        onChange={(e) => setFarmerForm({ ...farmerForm, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-4 py-3 rounded-xl bg-[#EFEAE0] text-sm ring-1 ring-[#1D1B18]/10 focus:outline-none focus:ring-2 focus:ring-[#3B6E38]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C574D] mb-1.5">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      value={farmerForm.email}
                      onChange={(e) => setFarmerForm({ ...farmerForm, email: e.target.value })}
                      placeholder="yourname@email.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#EFEAE0] text-sm ring-1 ring-[#1D1B18]/10 focus:outline-none focus:ring-2 focus:ring-[#3B6E38]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C574D] mb-1.5">
                      Crop, Village &amp; Message
                    </label>
                    <textarea
                      rows={3}
                      value={farmerForm.message}
                      onChange={(e) => setFarmerForm({ ...farmerForm, message: e.target.value })}
                      placeholder="Tell us your crop (e.g. Cotton / Groundnut / Paddy), acres, and question..."
                      className="w-full px-4 py-3 rounded-xl bg-[#EFEAE0] text-sm ring-1 ring-[#1D1B18]/10 focus:outline-none focus:ring-2 focus:ring-[#3B6E38]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#14281D] hover:bg-[#1e3b2b] text-[#F7F4EC] font-semibold text-sm transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#E5A93C]" />
                    <span>Send Inquiry</span>
                  </button>
                </form>
              )
            ) : dealerSubmitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-10 text-center space-y-4"
              >
                <CheckCircle2 className="w-12 h-12 text-[#C97A2B] mx-auto" />
                <h3 className="font-serif text-2xl text-[#14281D]">Dealer Application Ready!</h3>
                <p className="text-sm text-[#5C574D] max-w-md mx-auto">
                  Thank you, <strong>{dealerForm.name}</strong>. Send your dealership details directly to our channel team on WhatsApp or call {COMPANY_INFO.phone}.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={dealerWhatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3B6E38] text-white text-sm font-semibold"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Connect on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setDealerSubmitted(false)}
                    className="px-5 py-2.5 rounded-full bg-[#EFEAE0] text-[#1D1B18] text-sm font-semibold cursor-pointer"
                  >
                    Edit Details
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleDealerSubmit} className="mt-6 space-y-4">
                <p className="text-xs text-[#5C574D] bg-[#C97A2B]/10 px-3.5 py-2.5 rounded-xl ring-1 ring-[#C97A2B]/20">
                  Join in this Agriculture Revolution and build your agro-business career with certified APEDA/NPOP organic inputs.
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C574D] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={dealerForm.name}
                      onChange={(e) => setDealerForm({ ...dealerForm, name: e.target.value })}
                      placeholder="Full Name"
                      className="w-full px-4 py-3 rounded-xl bg-[#EFEAE0] text-sm ring-1 ring-[#1D1B18]/10 focus:outline-none focus:ring-2 focus:ring-[#C97A2B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C574D] mb-1.5">
                      Firm Name (If Available)
                    </label>
                    <input
                      type="text"
                      value={dealerForm.firmName}
                      onChange={(e) => setDealerForm({ ...dealerForm, firmName: e.target.value })}
                      placeholder="Agro Center / Firm Name"
                      className="w-full px-4 py-3 rounded-xl bg-[#EFEAE0] text-sm ring-1 ring-[#1D1B18]/10 focus:outline-none focus:ring-2 focus:ring-[#C97A2B]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C574D] mb-1.5">
                      Contact No. *
                    </label>
                    <input
                      type="tel"
                      required
                      value={dealerForm.phone}
                      onChange={(e) => setDealerForm({ ...dealerForm, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-3 rounded-xl bg-[#EFEAE0] text-sm ring-1 ring-[#1D1B18]/10 focus:outline-none focus:ring-2 focus:ring-[#C97A2B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C574D] mb-1.5">
                      Taluka / District Address
                    </label>
                    <input
                      type="text"
                      value={dealerForm.address}
                      onChange={(e) => setDealerForm({ ...dealerForm, address: e.target.value })}
                      placeholder="City, Taluka, District"
                      className="w-full px-4 py-3 rounded-xl bg-[#EFEAE0] text-sm ring-1 ring-[#1D1B18]/10 focus:outline-none focus:ring-2 focus:ring-[#C97A2B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C574D] mb-1.5">
                    Why Do You Want to Join With Us?
                  </label>
                  <textarea
                    rows={3}
                    value={dealerForm.reason}
                    onChange={(e) => setDealerForm({ ...dealerForm, reason: e.target.value })}
                    placeholder="Share your agricultural retail experience or territory..."
                    className="w-full px-4 py-3 rounded-xl bg-[#EFEAE0] text-sm ring-1 ring-[#1D1B18]/10 focus:outline-none focus:ring-2 focus:ring-[#C97A2B]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#C97A2B] hover:bg-[#b26920] text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  <Handshake className="w-4 h-4" />
                  <span>Submit Dealer Inquiry</span>
                </button>
              </form>
            )}
          </div>

          {/* Right: Direct Helpline + 3 Locations + Live Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl bg-[#14281D] text-[#F7F4EC] p-5 sm:p-6 grid sm:grid-cols-2 gap-4">
              <div className="flex items-center justify-between gap-2 p-3.5 rounded-2xl bg-white/8">
                <a href={COMPANY_INFO.phoneHref} className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-[#E5A93C] text-[#14281D] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-[#E5DEC9]/70">
                      Helpline
                    </p>
                    <p className="font-bold text-sm sm:text-base text-white truncate">
                      {COMPANY_INFO.phone}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  title="Copy Phone Number"
                  aria-label="Copy Phone Number"
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#E5DEC9] shrink-0 cursor-pointer"
                >
                  {copiedPhone ? (
                    <Check className="w-4 h-4 text-[#6FA33D]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/8">
                <span className="w-10 h-10 rounded-xl bg-[#3B6E38] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-[#E5DEC9]/70">Email Us</p>
                  <a
                    href={`mailto:${COMPANY_INFO.emails[0]}`}
                    className="block text-xs sm:text-sm font-semibold text-white truncate hover:text-[#E5A93C]"
                  >
                    {COMPANY_INFO.emails[0]}
                  </a>
                  <a
                    href={`mailto:${COMPANY_INFO.emails[1]}`}
                    className="block text-xs text-[#E5DEC9]/80 truncate hover:text-[#E5A93C]"
                  >
                    {COMPANY_INFO.emails[1]}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-[#F7F4EC] p-5 sm:p-6 ring-1 ring-[#1D1B18]/10 space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#C97A2B]">
                Offices &amp; Manufacturing Facility
              </p>
              <div className="grid gap-3">
                {COMPANY_INFO.locations.map((loc) => {
                  const selected = loc.id === activeLocId;
                  const Icon = loc.id === 'plant' ? Factory : Building2;
                  return (
                    <div
                      key={loc.id}
                      onClick={() => setActiveLocId(loc.id)}
                      className={`p-4 rounded-2xl cursor-pointer transition-all ring-1 ${
                        selected
                          ? 'bg-[#14281D] text-[#F7F4EC] ring-[#14281D] shadow-md'
                          : 'bg-[#EFEAE0]/70 hover:bg-[#EFEAE0] text-[#1D1B18] ring-[#1D1B18]/10'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <Icon
                            className={`w-5 h-5 shrink-0 mt-0.5 ${
                              selected ? 'text-[#E5A93C]' : 'text-[#3B6E38]'
                            }`}
                          />
                          <div>
                            <span
                              className={`text-[10px] font-bold uppercase tracking-wider ${
                                selected ? 'text-[#E5A93C]' : 'text-[#C97A2B]'
                              }`}
                            >
                              {loc.badge}
                            </span>
                            <h3 className="font-serif text-base sm:text-lg leading-snug">
                              {loc.title}
                            </h3>
                            <p
                              className={`text-xs mt-1 leading-relaxed ${
                                selected ? 'text-[#E5DEC9]/85' : 'text-[#5C574D]'
                              }`}
                            >
                              {loc.address}
                            </p>
                          </div>
                        </div>
                        <a
                          href={loc.mapLink}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                            selected
                              ? 'bg-white/15 text-white hover:bg-white/25'
                              : 'bg-white text-[#14281D] ring-1 ring-[#1D1B18]/10'
                          }`}
                        >
                          <MapPin className="w-3 h-3" /> Map <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl overflow-hidden h-52 sm:h-56 ring-1 ring-[#1D1B18]/10 bg-[#EFEAE0]">
                <iframe
                  title={activeLocation.title}
                  src={activeLocation.embedSrc}
                  loading="lazy"
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
