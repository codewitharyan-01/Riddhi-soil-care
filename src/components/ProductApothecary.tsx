import { useState, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Search,
  Sparkles,
  X,
  Calculator,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
} from 'lucide-react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  CROP_PROBLEMS,
  type Product,
  type ProductCategory,
} from '../data/products';

interface ProductApothecaryProps {
  selectedProblemId: string | null;
  onClearProblem: () => void;
  onSelectProduct: (product: Product) => void;
}

export function ProductApothecary({
  selectedProblemId,
  onClearProblem,
  onSelectProduct,
}: ProductApothecaryProps) {
  const [category, setCategory] = useState<'all' | ProductCategory>('all');
  const [query, setQuery] = useState('');
  const [showAllDesktop, setShowAllDesktop] = useState(false);
  const [mobileGridMode, setMobileGridMode] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const activeProblem = CROP_PROBLEMS.find((p) => p.id === selectedProblemId) || null;

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (activeProblem) {
        return activeProblem.productIds.includes(product.id);
      }
      const matchesCat = category === 'all' || product.category === category;
      const q = query.trim().toLowerCase();
      if (!q) return matchesCat;
      const haystack = [
        product.name,
        product.gujaratiName,
        product.subtitle,
        product.shortDesc,
        ...product.crops,
        ...product.problemsSolved,
      ]
        .join(' ')
        .toLowerCase();
      return matchesCat && haystack.includes(q);
    });
  }, [category, query, activeProblem]);

  const scrollSlider = (dir: 'left' | 'right') => {
    if (!sliderRef.current) return;
    const step = sliderRef.current.clientWidth * 0.82;
    sliderRef.current.scrollBy({
      left: dir === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  const isFiltered = Boolean(activeProblem || query.trim() || category !== 'all');
  const desktopItems =
    isFiltered || showAllDesktop ? filteredProducts : filteredProducts.slice(0, 6);

  return (
    <section id="products" className="py-12 sm:py-20 bg-[#F7F4EC] grain-overlay">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#C97A2B]">
              Certified Organic Inputs
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-[2.75rem] text-[#14281D] mt-1.5 leading-tight">
              Ten Botanical &amp; Microbial Formulations.
            </h2>
          </div>

          <div className="flex items-center gap-2 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-72">
              <Search className="w-4 h-4 text-[#5C574D] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  if (activeProblem) onClearProblem();
                  setQuery(e.target.value);
                }}
                placeholder="Search crop, pest or product..."
                className="w-full pl-9 pr-8 py-2.5 rounded-full bg-[#EFEAE0] text-sm text-[#1D1B18] placeholder:text-[#5C574D]/75 ring-1 ring-[#1D1B18]/10 focus:outline-none focus:ring-2 focus:ring-[#3B6E38]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-black/5 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5 text-[#5C574D]" />
                </button>
              )}
            </div>

            {/* Mobile View Switch (Swipe Deck vs Grid) */}
            <button
              type="button"
              onClick={() => setMobileGridMode((v) => !v)}
              title="Toggle Swipe or Grid View"
              className="md:hidden shrink-0 inline-flex items-center gap-1 px-3 py-2.5 rounded-full bg-[#EFEAE0] text-[#14281D] text-xs font-semibold ring-1 ring-[#1D1B18]/10 cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{mobileGridMode ? 'Swipe' : 'Grid'}</span>
            </button>
          </div>
        </div>

        {/* Filter Bar + Carousel Controls */}
        <div className="mt-5 sm:mt-7 flex items-center justify-between gap-3">
          <div className="flex-1 min-w-0">
            {activeProblem ? (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap items-center justify-between gap-2 p-3 sm:p-3.5 rounded-2xl bg-[#14281D] text-[#F7F4EC]"
              >
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Sparkles className="w-4 h-4 text-[#E5A93C] shrink-0" />
                  <span>
                    Solutions for <strong className="text-[#E5A93C]">{activeProblem.label}</strong>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClearProblem}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/12 text-xs font-semibold cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" /> All 10
                </button>
              </motion.div>
            ) : (
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {PRODUCT_CATEGORIES.map((cat) => {
                  const active = category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategory(cat.id)}
                      className={`relative shrink-0 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'text-[#F7F4EC]'
                          : 'bg-[#EFEAE0] text-[#5C574D] hover:text-[#1D1B18] hover:bg-[#E5DEC9]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="prodCategoryPill"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-[#14281D] shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Mobile Horizontal Arrows */}
          {!mobileGridMode && filteredProducts.length > 1 && (
            <div className="flex md:hidden items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => scrollSlider('left')}
                aria-label="Previous product"
                className="w-8 h-8 rounded-full bg-[#EFEAE0] flex items-center justify-center ring-1 ring-[#1D1B18]/10"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollSlider('right')}
                aria-label="Next product"
                className="w-8 h-8 rounded-full bg-[#14281D] text-white flex items-center justify-center"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Product Showcase */}
        {filteredProducts.length === 0 ? (
          <div className="mt-8 text-center py-12 rounded-3xl bg-[#EFEAE0]/60 ring-1 ring-[#1D1B18]/10">
            <p className="font-serif text-xl text-[#14281D]">No formulations matched “{query}”.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
              }}
              className="mt-3 px-5 py-2 rounded-full bg-[#14281D] text-[#F7F4EC] text-sm font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            {/* Mobile Swipe Deck (Default on < md) OR 2-Col Compact Grid */}
            <div
              ref={sliderRef}
              className={`mt-6 md:hidden ${
                mobileGridMode
                  ? 'grid grid-cols-2 gap-3'
                  : 'flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 pb-2'
              }`}
            >
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  onClick={() => onSelectProduct(product)}
                  className={`${
                    mobileGridMode
                      ? 'rounded-2xl'
                      : 'snap-center shrink-0 w-[78vw] sm:w-[48vw] rounded-3xl'
                  } bg-[#EFEAE0]/85 ring-1 ring-[#1D1B18]/10 shadow-sm overflow-hidden flex flex-col cursor-pointer`}
                >
                  <div
                    className={`relative ${
                      mobileGridMode ? 'h-36 p-3' : 'h-48 p-5'
                    } bg-gradient-to-b from-[#E5DEC9]/65 to-[#EFEAE0]/35 flex items-center justify-center`}
                  >
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-white/90 text-[10px] font-bold text-[#14281D]">
                      {product.stage}
                    </span>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-auto object-contain drop-shadow"
                    />
                  </div>
                  <div className={mobileGridMode ? 'p-3 flex-1 flex flex-col justify-between' : 'p-4 flex-1 flex flex-col justify-between'}>
                    <div>
                      <p
                        className="text-[10px] font-bold uppercase tracking-wider truncate"
                        style={{ color: product.accentColor }}
                      >
                        {product.gujaratiName}
                      </p>
                      <h3 className={`font-serif ${mobileGridMode ? 'text-base' : 'text-xl'} text-[#14281D]`}>
                        {product.name}
                      </h3>
                      {!mobileGridMode && (
                        <p className="text-xs text-[#5C574D] mt-1.5 line-clamp-2 leading-relaxed">
                          {product.shortDesc}
                        </p>
                      )}
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-[#1D1B18]/10 flex items-center justify-between text-[11px] font-semibold text-[#3B6E38]">
                      <span>{mobileGridMode ? 'Details' : 'Tap for Dosage Calc'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {!mobileGridMode && (
              <p className="mt-2 text-center text-[11px] text-[#5C574D] md:hidden">
                Swipe sideways to browse all {filteredProducts.length} formulations →
              </p>
            )}

            {/* Desktop Grid (6 initial or all 10 when expanded/filtered) */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              {desktopItems.map((product, index) => (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.2) }}
                  onClick={() => onSelectProduct(product)}
                  className="group rounded-3xl bg-[#EFEAE0]/80 hover:bg-white ring-1 ring-[#1D1B18]/10 hover:ring-[#3B6E38]/45 shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col cursor-pointer"
                >
                  <div className="relative h-56 bg-gradient-to-b from-[#E5DEC9]/65 to-[#EFEAE0]/35 p-5 flex items-center justify-center overflow-hidden">
                    <div
                      className="pointer-events-none absolute w-36 h-36 rounded-full opacity-0 group-hover:opacity-25 blur-2xl transition-opacity duration-500"
                      style={{ backgroundColor: product.accentColor }}
                    />
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/90 text-[11px] font-bold uppercase tracking-wider text-[#14281D] ring-1 ring-[#1D1B18]/8">
                      {product.stage}
                    </span>
                    <span className="absolute top-3.5 right-3.5 px-2.5 py-0.5 rounded-full bg-[#14281D]/8 text-xs font-bold text-[#14281D]">
                      {product.gujaratiName}
                    </span>
                    <img
                      src={product.image}
                      alt={`${product.name} organic agricultural input`}
                      className="relative z-10 h-44 w-auto object-contain drop-shadow-md transition-transform duration-500 group-hover:scale-108 group-hover:-translate-y-1.5"
                    />
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p
                        className="text-xs font-bold uppercase tracking-wider"
                        style={{ color: product.accentColor }}
                      >
                        {product.subtitle}
                      </p>
                      <h3 className="font-serif text-2xl text-[#14281D] mt-1 flex items-center justify-between">
                        <span>{product.name}</span>
                        <span className="w-8 h-8 rounded-full bg-[#EFEAE0] group-hover:bg-[#C97A2B] group-hover:text-white flex items-center justify-center transition-colors">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </h3>
                      <p className="text-sm text-[#5C574D] mt-2 leading-relaxed line-clamp-2">
                        {product.shortDesc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[#1D1B18]/10 flex items-center justify-between text-xs font-semibold text-[#3B6E38]">
                      <span className="truncate pr-2">{product.dosageSummary}</span>
                      <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#3B6E38]/10 text-[#3B6E38] group-hover:bg-[#3B6E38] group-hover:text-white transition-colors">
                        <Calculator className="w-3 h-3" /> Calc
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {!isFiltered && filteredProducts.length > 6 && (
              <div className="hidden md:flex justify-center mt-8">
                <button
                  type="button"
                  onClick={() => setShowAllDesktop((v) => !v)}
                  className="px-6 py-3 rounded-full bg-[#14281D] hover:bg-[#3B6E38] text-[#F7F4EC] text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  {showAllDesktop
                    ? 'Show Compact View (6)'
                    : `Show All ${filteredProducts.length} Organic Formulations`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
