import { ArrowRight } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';

export default function ClosingShowcaseSection({ onExploreServices, onGoToContact }) {
  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-[#E8D8C8] text-[#302522] border-t border-[#302522]/10">
      <div className="max-w-[1040px] mx-auto px-5 sm:px-6 lg:px-10 text-center" data-gsap="reveal">
        <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#B77C80] mb-4">
          AVERO Luxury Sanctuary · Bandra West Flagship
        </p>

        <h2
          className="font-serif font-medium text-[#302522] leading-[1.05] tracking-tight mb-5 sm:mb-6"
          style={{
            fontSize: 'clamp(2.1rem, 5vw, 4.1rem)',
            textWrap: 'balance',
          }}
        >
          LET YOUR BEAUTY SHINE WITH AVERO.
        </h2>

        <p className="text-sm sm:text-base lg:text-lg text-[#302522]/80 leading-relaxed max-w-xl mx-auto mb-8 sm:mb-10">
          Step into a tranquil ladies-only salon sanctuary crafted for bridal elegance, luminous
          skincare, and effortless self-care.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
          <MagneticButton
            onClick={onExploreServices}
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase bg-[#302522] hover:bg-[#463632] text-[#F8F3EE] rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            <span>Explore Services</span>
            <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
          </MagneticButton>

          {onGoToContact && (
            <button
              type="button"
              onClick={onGoToContact}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase border border-[#302522]/30 hover:border-[#302522] text-[#302522] rounded-sm transition-colors whitespace-nowrap cursor-pointer"
            >
              Connect With Us
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
