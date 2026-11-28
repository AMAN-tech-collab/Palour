import { ArrowRight } from 'lucide-react';
import { BEAUTY_MEDIA, BRIDAL_FEATURES } from '../data/beautyData';
import SafeImage from '../components/SafeImage';

export default function BridalStudioSection({ onContact, onOpenBridalPage }) {
  return (
    <section
      id="bridal"
      className="py-16 sm:py-24 lg:py-32 bg-[#F8F3EE] text-[#302522] border-t border-[#302522]/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left Indian Bridal Editorial Imagery */}
          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5" data-gsap="reveal">
            <div className="relative flex-1 min-h-[340px] sm:min-h-[460px] lg:min-h-[540px] overflow-hidden rounded-sm border border-[#C5A46D]/35 bg-[#E8D8C8]">
              <SafeImage
                src={BEAUTY_MEDIA.indianBridal}
                alt="Radiant Indian bride styled at the AVERO Bridal Beauty Studio"
                fallbackTitle="AVERO Bridal Studio"
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#302522]/85 to-transparent"
              />
              <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-5 flex items-center justify-between gap-2 text-xs text-[#F8F3EE]">
                <span>Signature Ivory &amp; Rose Bridal Look</span>
                <span className="text-[#C5A46D] font-medium shrink-0">HD &amp; Airbrush</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              <div className="aspect-[4/3] overflow-hidden rounded-sm border border-[#302522]/10 bg-[#E8D8C8]">
                <SafeImage
                  src={BEAUTY_MEDIA.sareeDraping}
                  alt="Indian silk saree pleating and floral bridal braid at AVERO"
                  fallbackTitle="Couture Draping"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-sm border border-[#302522]/10 bg-[#E8D8C8]">
                <SafeImage
                  src={BEAUTY_MEDIA.transformationBanner}
                  alt="Private Indian bridal dressing suite at AVERO"
                  fallbackTitle="Bridal Suite"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right Bridal Studio Offerings */}
          <div className="lg:col-span-7 flex flex-col justify-between" data-gsap="reveal">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#B77C80] mb-3">
                AVERO Bridal Beauty Studio · Private Bridal Suites
              </p>

              <h2
                className="font-serif font-medium text-[#302522] leading-[1.06] tracking-tight mb-5"
                style={{
                  fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                  textWrap: 'balance',
                }}
              >
                Timeless Indian Bridal Artistry Crafted for Every Ceremony.
              </h2>

              <p className="text-sm sm:text-base text-[#302522]/75 leading-relaxed mb-8 sm:mb-9 max-w-2xl">
                Our dedicated Bridal Studio pairs private sunlit dressing suites with skin-first
                bridal preparation, breathable waterproof airbrush artistry, floral hair styling,
                and couture saree or lehenga dupatta draping.
              </p>

              <div className="divide-y divide-[#302522]/12 border-t border-b border-[#302522]/12">
                {BRIDAL_FEATURES.map((item) => (
                  <div
                    key={item.index}
                    className="py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-5 items-baseline"
                  >
                    <div className="sm:col-span-4 flex items-baseline gap-2.5">
                      <span className="text-xs font-semibold text-[#C5A46D] tabular-nums">
                        {item.index}
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-[#302522]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="sm:col-span-6 text-sm text-[#302522]/75 leading-relaxed">
                      {item.detail}
                    </p>
                    <div className="sm:col-span-2 sm:text-right text-xs font-semibold text-[#302522] tabular-nums pt-1 sm:pt-0">
                      {item.price}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={onContact}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase bg-[#302522] hover:bg-[#463632] text-[#F8F3EE] rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Connect With Us</span>
                <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
              </button>

              {onOpenBridalPage && (
                <button
                  type="button"
                  onClick={onOpenBridalPage}
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-[#302522] hover:text-[#B77C80] border border-[#302522]/25 hover:border-[#B77C80] rounded-sm transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Discover More</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
