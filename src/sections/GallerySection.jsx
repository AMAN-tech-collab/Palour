import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/beautyData';
import SafeImage from '../components/SafeImage';

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % visibleItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + visibleItems.length) % visibleItems.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  const showPrev = () => {
    setLightboxIndex((prev) => (prev - 1 + visibleItems.length) % visibleItems.length);
  };

  const showNext = () => {
    setLightboxIndex((prev) => (prev + 1) % visibleItems.length);
  };

  return (
    <section
      id="gallery"
      className="py-16 sm:py-24 lg:py-32 bg-[#F3EAE2] text-[#302522] border-t border-[#302522]/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
        <div
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-12"
          data-gsap="reveal"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#B77C80] mb-3">
              Curated Lookbook · Filter &amp; Preview
            </p>
            <h2
              className="font-serif font-medium text-[#302522] leading-[1.06] tracking-tight"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.4rem)',
                textWrap: 'balance',
              }}
            >
              Beauty Gallery
            </h2>
          </div>

          {/* Mobile Swipeable / Tablet+ Wrapped Category Filters */}
          <div className="w-full lg:w-auto max-w-full overflow-x-auto no-scrollbar">
            <div
              role="tablist"
              aria-label="Filter gallery by beauty category"
              className="inline-flex sm:flex sm:flex-wrap items-center gap-1.5 p-1 bg-[#E8D8C8]/75 border border-[#302522]/10 rounded-sm"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const isSelected = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveFilter(category);
                      setLightboxIndex(null);
                    }}
                    className={`min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#302522] text-[#F8F3EE]'
                        : 'text-[#302522]/75 hover:text-[#302522]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Responsive Masonry Lookbook Layout */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-5 sm:gap-6 space-y-5 sm:space-y-6"
        >
          {visibleItems.map((item, idx) => (
            <motion.button
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative block w-full break-inside-avoid text-left rounded-sm overflow-hidden border border-[#302522]/10 bg-[#E8D8C8] cursor-pointer"
            >
              <div className={`${item.aspect} overflow-hidden`}>
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover object-top avero-img-zoom"
                />
              </div>

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#302522]/85 via-[#302522]/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
              />

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#E8D8C8] mb-1">
                    {item.category}
                  </p>
                  <h3 className="font-serif text-lg sm:text-xl font-medium text-[#F8F3EE]">
                    {item.title}
                  </h3>
                </div>
                <span
                  aria-hidden="true"
                  className="w-9 h-9 inline-flex items-center justify-center bg-[#302522]/75 border border-[#C5A46D]/45 text-[#F8F3EE] rounded-sm shrink-0"
                >
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Responsive Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#302522]/96 backdrop-blur-sm p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Top Bar */}
            <div
              className="max-w-[1320px] w-full mx-auto flex items-center justify-between gap-4 text-[#F8F3EE]"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-xs tracking-[0.16em] uppercase text-[#E8D8C8] tabular-nums">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(visibleItems.length).padStart(2, '0')} · {activePhoto.category}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close fullscreen preview"
                className="w-11 h-11 inline-flex items-center justify-center bg-[#302522] border border-[#E8D8C8]/30 hover:border-[#C5A46D] text-[#F8F3EE] rounded-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Center Image Stage (side arrows on sm+, full-width photo on mobile) */}
            <div
              className="max-w-5xl w-full mx-auto my-3 sm:my-4 flex items-center gap-4 sm:gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              {visibleItems.length > 1 && (
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous lookbook photo"
                  className="hidden sm:inline-flex w-11 h-11 items-center justify-center bg-[#302522] border border-[#E8D8C8]/25 hover:border-[#C5A46D] text-[#F8F3EE] rounded-sm shrink-0 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <div className="flex-1 overflow-hidden rounded-sm border border-[#E8D8C8]/20 bg-[#251C19]">
                <SafeImage
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  fallbackTitle={activePhoto.title}
                  className="w-full max-h-[60vh] sm:max-h-[68vh] object-contain mx-auto"
                />
              </div>

              {visibleItems.length > 1 && (
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next lookbook photo"
                  className="hidden sm:inline-flex w-11 h-11 items-center justify-center bg-[#302522] border border-[#E8D8C8]/25 hover:border-[#C5A46D] text-[#F8F3EE] rounded-sm shrink-0 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Caption + Mobile Touch Prev/Next Bar */}
            <div
              className="max-w-2xl w-full mx-auto text-center text-[#F8F3EE] space-y-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-medium mb-1">
                  {activePhoto.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#E8D8C8]/80">{activePhoto.caption}</p>
              </div>

              {visibleItems.length > 1 && (
                <div className="sm:hidden flex items-center justify-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="min-h-[44px] px-5 inline-flex items-center gap-1.5 bg-[#251C19] border border-[#E8D8C8]/25 text-xs font-medium text-[#F8F3EE] rounded-sm"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="min-h-[44px] px-5 inline-flex items-center gap-1.5 bg-[#251C19] border border-[#E8D8C8]/25 text-xs font-medium text-[#F8F3EE] rounded-sm"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
