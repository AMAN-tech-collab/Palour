import { ArrowRight } from 'lucide-react';
import { BEAUTY_MEDIA, BRAND } from '../data/beautyData';
import SafeImage from '../components/SafeImage';

export default function WelcomeSection({ onLearnMore, showMoreButton = true }) {
  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-[#F8F3EE] text-[#302522]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left Editorial Image */}
          <div className="lg:col-span-5 flex flex-col" data-gsap="reveal">
            <div className="relative flex-1 min-h-[290px] sm:min-h-[420px] lg:min-h-[540px] overflow-hidden rounded-sm border border-[#302522]/10 bg-[#E8D8C8]">
              <div data-gsap="parallax" className="w-full h-full">
                <SafeImage
                  src={BEAUTY_MEDIA.salonHero}
                  alt="Sunlit luxury ladies beauty parlour interior at AVERO with gold mirrors and blush chairs"
                  fallbackTitle="AVERO Beauty Sanctuary"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right Editorial Introduction */}
          <div className="lg:col-span-7 flex flex-col justify-center" data-gsap="reveal">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#B77C80] mb-3.5 sm:mb-4">
              Welcome to AVERO · {BRAND.category}
            </p>

            <h2
              className="font-serif font-medium text-[#302522] leading-[1.06] tracking-tight mb-5 sm:mb-6"
              style={{
                fontSize: 'clamp(2rem, 4.4vw, 3.6rem)',
                textWrap: 'balance',
              }}
            >
              WHERE BEAUTY MEETS ELEGANCE
            </h2>

            <p className="text-sm sm:text-base lg:text-lg text-[#302522]/80 leading-relaxed mb-5 sm:mb-6 max-w-2xl">
              {BRAND.description}
            </p>

            <p className="text-sm sm:text-base text-[#302522]/75 leading-relaxed mb-8 sm:mb-10 max-w-2xl">
              From hushed morning bridal preparations to restorative botanical facials, glossy silk
              blowouts, and delicate nail artistry, every suite inside AVERO is designed as a serene
              feminine retreat where craftsmanship and comfort meet without rush.
            </p>

            <div className="grid grid-cols-3 gap-4 sm:gap-6 py-6 sm:py-7 border-t border-b border-[#302522]/12 mb-8 sm:mb-9">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-medium text-[#302522] tabular-nums">
                  100%
                </p>
                <p className="text-[11px] sm:text-xs text-[#302522]/70 mt-1">
                  Ladies-Only Sanctuary
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-medium text-[#302522] tabular-nums">
                  40+
                </p>
                <p className="text-[11px] sm:text-xs text-[#302522]/70 mt-1">
                  Bespoke Treatments
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-medium text-[#302522] tabular-nums">
                  4.9 / 5
                </p>
                <p className="text-[11px] sm:text-xs text-[#302522]/70 mt-1">
                  Client Satisfaction
                </p>
              </div>
            </div>

            {showMoreButton && onLearnMore && (
              <div>
                <button
                  type="button"
                  onClick={onLearnMore}
                  className="min-h-[44px] inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#302522] hover:text-[#B77C80] transition-colors cursor-pointer"
                >
                  <span>Discover More</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
