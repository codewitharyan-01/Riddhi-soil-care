import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Droplets,
  CheckCircle2,
  Sprout,
  AlertCircle,
  Calculator,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import type { Product } from '../data/products';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onInquire: (productName: string) => void;
}

export function ProductModal({ product, onClose, onInquire }: ProductModalProps) {
  const [selectedMethodIdx, setSelectedMethodIdx] = useState(0);
  const [areaUnit, setAreaUnit] = useState<'acre' | 'vigha'>('acre');
  const [quantityInput, setQuantityInput] = useState<number>(2);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (product) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const method = product.dosageMethods[selectedMethodIdx] || product.dosageMethods[0];

  // Calculate practical dosage output
  const calculateResult = () => {
    const val = Math.max(0.5, quantityInput || 1);
    if (method.ratePerAcreKg) {
      const totalKg = val * (areaUnit === 'acre' ? method.ratePerAcreKg : method.ratePerAcreKg * 0.6);
      return `${totalKg.toFixed(1)} kg of ${product.name}`;
    }
    if (method.id === 'irrigation') {
      const perUnitMl =
        areaUnit === 'vigha'
          ? method.ratePerVighaMl || (method.ratePerAcreMl ? method.ratePerAcreMl * 0.6 : 300)
          : method.ratePerAcreMl || (method.ratePerVighaMl ? method.ratePerVighaMl * 1.6 : 500);
      const totalMl = val * perUnitMl;
      return totalMl >= 1000
        ? `${(totalMl / 1000).toFixed(2)} Litres (${Math.round(totalMl)} ml)`
        : `${Math.round(totalMl)} ml`;
    }
    if (method.id === 'coating') {
      const totalMl = val * 10; // ~10 ml per kg seed gentle coating
      return `~${Math.round(totalMl)} ml for ${val} kg seeds (coat evenly & shade-dry 2 hrs)`;
    }
    if (method.id === 'dharu') {
      const totalMl = val * (method.ratePerLitreMl || 100);
      return totalMl >= 1000
        ? `${(totalMl / 1000).toFixed(2)} Litres for ${val} L dip solution`
        : `${Math.round(totalMl)} ml for ${val} L dip solution`;
    }
    // Foliar pumps (15L)
    const perPump = method.ratePerPumpMl || (method.ratePerLitreMl ? method.ratePerLitreMl * 15 : 30);
    const totalMl = val * perPump;
    return totalMl >= 1000
      ? `${(totalMl / 1000).toFixed(2)} Litres (${Math.round(totalMl)} ml) across ${val} pumps`
      : `${Math.round(totalMl)} ml across ${val} × 15L pumps`;
  };

  const whatsappText = encodeURIComponent(
    `Hello Riddhi Soilcare, I would like pricing & guidance for ${product.name} (${product.gujaratiName}).`
  );

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-[#0E1D15]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.97 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl bg-[#F7F4EC] text-[#1D1B18] rounded-3xl shadow-2xl ring-1 ring-black/10 overflow-hidden my-auto max-h-[92vh] flex flex-col"
        >
          {/* Sticky Top Bar */}
          <div className="flex items-center justify-between px-6 py-4 bg-[#EFEAE0] border-b border-[#1D1B18]/10">
            <div className="flex items-center gap-3">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: product.accentColor }}
              />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#5C574D]">
                  {product.stage} • {product.gujaratiName}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-[#14281D] leading-tight">
                  {product.name} — {product.subtitle}
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="p-2 rounded-full bg-[#F7F4EC] hover:bg-white text-[#1D1B18] ring-1 ring-[#1D1B18]/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
            <div className="grid md:grid-cols-12 gap-8 items-start">
              {/* Product Pack Pedestal */}
              <div className="md:col-span-5 rounded-3xl bg-[#EFEAE0] p-6 flex flex-col items-center text-center ring-1 ring-[#1D1B18]/8">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-64 w-auto object-contain drop-shadow-md"
                />
                <p className="mt-4 font-serif italic text-[#3B6E38] text-sm">
                  “{product.tagline}”
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                  {product.crops.map((crop) => (
                    <span
                      key={crop}
                      className="px-2.5 py-1 rounded-full bg-[#F7F4EC] text-[#14281D] text-xs font-medium ring-1 ring-[#1D1B18]/8"
                    >
                      {crop}
                    </span>
                  ))}
                </div>
              </div>

              {/* Description & Key Advantages */}
              <div className="md:col-span-7 space-y-5">
                <div className="space-y-3 text-sm sm:text-base text-[#1D1B18]/85 leading-relaxed">
                  {product.description.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                <div className="p-4 rounded-2xl bg-[#3B6E38]/10 ring-1 ring-[#3B6E38]/20">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#3B6E38] flex items-center gap-1.5">
                    <Sprout className="w-3.5 h-3.5" /> Crop Recommendations
                  </p>
                  <p className="text-sm text-[#14281D] mt-1">{product.recommendations}</p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#5C574D] mb-2.5">
                    Key Field Advantages
                  </h4>
                  <ul className="space-y-2">
                    {product.advantages.map((adv) => (
                      <li key={adv} className="flex items-start gap-2.5 text-sm text-[#1D1B18]/85">
                        <CheckCircle2 className="w-4 h-4 text-[#3B6E38] shrink-0 mt-0.5" />
                        <span>{adv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Interactive Farm Dosage Calculator */}
            <div className="rounded-3xl bg-[#14281D] text-[#F7F4EC] p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#E5A93C] flex items-center gap-1.5">
                    <Calculator className="w-3.5 h-3.5" /> Interactive Dosage Estimator
                  </p>
                  <h4 className="font-serif text-xl sm:text-2xl mt-0.5">
                    Calculate Exact {product.name} Quantity for Your Farm
                  </h4>
                </div>
                {product.dosageMethods.length > 1 && (
                  <div className="flex flex-wrap gap-2">
                    {product.dosageMethods.map((m, idx) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSelectedMethodIdx(idx)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          selectedMethodIdx === idx
                            ? 'bg-[#E5A93C] text-[#14281D]'
                            : 'bg-white/10 text-[#E5DEC9] hover:bg-white/15'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-5 grid sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-5 space-y-3">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#E5DEC9]/80">
                    {method.unitLabel === 'Farm Area'
                      ? 'Enter Land Size'
                      : `Enter ${method.unitLabel}`}
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={0.5}
                      step={0.5}
                      value={quantityInput}
                      onChange={(e) => setQuantityInput(Number(e.target.value))}
                      className="w-28 px-3.5 py-2.5 rounded-xl bg-white/10 ring-1 ring-white/20 text-white font-bold text-lg focus:outline-none focus:ring-[#E5A93C]"
                    />
                    {method.unitLabel === 'Farm Area' ? (
                      <div className="flex rounded-xl bg-white/10 p-1">
                        {(['acre', 'vigha'] as const).map((unit) => (
                          <button
                            key={unit}
                            type="button"
                            onClick={() => setAreaUnit(unit)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize cursor-pointer transition-colors ${
                              areaUnit === unit
                                ? 'bg-[#E5A93C] text-[#14281D]'
                                : 'text-[#E5DEC9]'
                            }`}
                          >
                            {unit}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <span className="text-sm text-[#E5DEC9]">{method.unitLabel}</span>
                    )}
                  </div>
                </div>

                <div className="sm:col-span-7 rounded-2xl bg-white/8 ring-1 ring-white/15 p-4">
                  <p className="text-xs uppercase tracking-wider text-[#6FA33D] font-bold flex items-center gap-1.5">
                    <Droplets className="w-3.5 h-3.5" /> Recommended Dose
                  </p>
                  <p className="font-serif text-2xl text-[#E5A93C] mt-1">{calculateResult()}</p>
                  <p className="text-xs text-[#E5DEC9]/80 mt-1.5 leading-relaxed">
                    {method.instruction}
                  </p>
                </div>
              </div>
            </div>

            {/* Handling Notes */}
            <div className="rounded-2xl bg-[#EFEAE0] p-4 sm:p-5 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#C97A2B] shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs sm:text-sm text-[#5C574D]">
                <p className="font-bold text-[#14281D]">Field Application Guidelines</p>
                {product.notes.map((n) => (
                  <p key={n}>• {n}</p>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Action Bar */}
          <div className="px-6 py-4 bg-[#EFEAE0] border-t border-[#1D1B18]/10 flex flex-wrap items-center justify-between gap-3">
            <a
              href={`https://wa.me/917201099111?text=${whatsappText}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3B6E38] hover:bg-[#315d2f] text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order / Ask on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => {
                onClose();
                onInquire(product.name);
              }}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#C97A2B] hover:bg-[#b26920] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Request Price &amp; Dealer Supply</span>
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
