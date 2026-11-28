import { Check } from 'lucide-react';
import { PACKAGES } from '../data/beautyData';

export default function PackagesSection({ onContact }) {
  return (
    <section
      id="packages"
      className="py-16 sm:py-24 lg:py-32 bg-[#F8F3EE] text-[#302522] border-t border-[#302522]/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
        <div
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14"
          data-gsap="reveal"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#B77C80] mb-3">
              Curated Indulgence · Transparent INR Pricing
            </p>
            <h2
              className="font-serif font-medium text-[#302522] leading-[1.06] tracking-tight"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.4rem)',
                textWrap: 'balance',
              }}
            >
              Premium Beauty Packages
            </h2>
          </div>

          <p className="text-sm text-[#302522]/75 max-w-md leading-relaxed">
            Each curated bundle pairs complementary beauty rituals with preferential savings and
            dedicated private suite comfort.
          </p>
        </div>

        {/* 5 Curated Packages Grid — balanced 1-col mobile, 2-col tablet, 3-col desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {PACKAGES.map((pkg, idx) => {
            const isTabletSpan = idx === 0;
            return (
              <div
                key={pkg.id}
                data-gsap="reveal"
                className={`avero-card-3d flex flex-col justify-between p-6 sm:p-7 lg:p-8 rounded-sm border ${
                  pkg.featured
                    ? 'bg-[#302522] text-[#F8F3EE] border-[#C5A46D]'
                    : 'bg-white/85 text-[#302522] border-[#302522]/12 hover:border-[#C5A46D]/70'
                } ${isTabletSpan ? 'md:col-span-2 lg:col-span-1' : ''}`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-xs font-medium ${
                        pkg.featured ? 'text-[#C5A46D]' : 'text-[#B77C80]'
                      }`}
                    >
                      {pkg.duration}
                    </span>
                    {pkg.featured && (
                      <span className="text-[11px] tracking-[0.14em] uppercase text-[#EBCFCC] font-medium">
                        Signature Bridal Choice
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold mb-3">{pkg.name}</h3>

                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      pkg.featured ? 'text-[#E8D8C8]/85' : 'text-[#302522]/75'
                    }`}
                  >
                    {pkg.summary}
                  </p>

                  <div
                    className={`pb-5 sm:pb-6 mb-5 sm:mb-6 border-b flex items-baseline gap-3 ${
                      pkg.featured ? 'border-[#E8D8C8]/15' : 'border-[#302522]/10'
                    }`}
                  >
                    <span className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums">
                      {pkg.price}
                    </span>
                    <span
                      className={`text-sm line-through tabular-nums ${
                        pkg.featured ? 'text-[#E8D8C8]/50' : 'text-[#302522]/45'
                      }`}
                    >
                      {pkg.originalPrice}
                    </span>
                  </div>

                  <ul className="space-y-2.5 sm:space-y-3 mb-7 sm:mb-8">
                    {pkg.includes.map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-2.5 text-sm leading-snug ${
                          pkg.featured ? 'text-[#F8F3EE]/90' : 'text-[#302522]/85'
                        }`}
                      >
                        <Check
                          className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onContact && onContact()}
                  className={`w-full min-h-[48px] py-3.5 px-5 text-xs font-semibold tracking-[0.14em] uppercase rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    pkg.featured
                      ? 'bg-[#C5A46D] hover:bg-[#d3b37d] text-[#302522]'
                      : 'bg-[#302522] hover:bg-[#463632] text-[#F8F3EE]'
                  }`}
                >
                  Contact Us
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
