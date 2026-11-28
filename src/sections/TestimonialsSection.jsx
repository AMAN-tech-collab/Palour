import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { TESTIMONIALS } from '../data/beautyData';

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = TESTIMONIALS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      className="py-16 sm:py-24 lg:py-28 bg-[#EBCFCC]/35 text-[#302522] border-t border-[#302522]/10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-[1040px] mx-auto px-5 sm:px-6 lg:px-10 text-center" data-gsap="reveal">
        <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#B77C80] mb-3">
          Words From Our Guests
        </p>
        <h2
          className="font-serif font-medium text-[#302522] leading-[1.08] mb-8 sm:mb-12"
          style={{
            fontSize: 'clamp(1.9rem, 4vw, 3.2rem)',
            textWrap: 'balance',
          }}
        >
          Trusted by Brides &amp; Women Who Value Quiet Perfection.
        </h2>

        <div className="relative bg-[#F8F3EE] border border-[#302522]/10 rounded-sm px-5 sm:px-12 lg:px-14 py-8 sm:py-12 lg:py-14 min-h-[260px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.figure
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <blockquote className="font-serif italic text-lg sm:text-2xl lg:text-[26px] text-[#302522] leading-relaxed max-w-3xl mb-6 sm:mb-8">
                “{current.quote}”
              </blockquote>

              <figcaption>
                <div className="font-sans text-sm font-semibold text-[#302522] tracking-wide">
                  {current.name}
                </div>
                <div className="text-xs text-[#B77C80] mt-1">
                  {current.service} · {current.location}
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          {/* Touch-Friendly Carousel Controls */}
          <div className="mt-7 sm:mt-9 pt-5 sm:pt-6 border-t border-[#302522]/10 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous client testimonial"
              className="w-11 h-11 inline-flex items-center justify-center border border-[#302522]/15 hover:border-[#302522] text-[#302522] rounded-sm transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Select testimonial">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === index}
                  aria-label={`View review by ${item.name}`}
                  onClick={() => setIndex(idx)}
                  className="min-h-[36px] px-1 inline-flex items-center justify-center cursor-pointer"
                >
                  <span
                    className={`h-1.5 rounded-full transition-all duration-200 ${
                      idx === index ? 'w-7 sm:w-8 bg-[#302522]' : 'w-2.5 bg-[#302522]/25'
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next client testimonial"
              className="w-11 h-11 inline-flex items-center justify-center border border-[#302522]/15 hover:border-[#302522] text-[#302522] rounded-sm transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
