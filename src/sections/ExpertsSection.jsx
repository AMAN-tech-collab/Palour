import { ArrowRight } from 'lucide-react';
import { EXPERTS } from '../data/beautyData';
import SafeImage from '../components/SafeImage';

export default function ExpertsSection({ onConnect }) {
  return (
    <section
      id="experts"
      className="py-16 sm:py-24 lg:py-32 bg-[#F8F3EE] text-[#302522] border-t border-[#302522]/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
        <div
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14"
          data-gsap="reveal"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#B77C80] mb-3">
              Artists &amp; Clinical Beauticians
            </p>
            <h2
              className="font-serif font-medium text-[#302522] leading-[1.06] tracking-tight"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.4rem)',
                textWrap: 'balance',
              }}
            >
              Our Beauty Experts
            </h2>
          </div>

          <p className="text-sm text-[#302522]/75 max-w-md leading-relaxed">
            Every treatment at AVERO is delivered by certified makeup directors, bridal stylists,
            and clinical skincare specialists dedicated exclusively to women’s beauty.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {EXPERTS.map((expert) => (
            <article
              key={expert.id}
              data-gsap="reveal"
              className="group avero-card-3d flex flex-col bg-white/85 border border-[#302522]/10 hover:border-[#C5A46D]/70 rounded-sm overflow-hidden"
            >
              <div className="aspect-[3/4] overflow-hidden bg-[#E8D8C8]">
                <SafeImage
                  src={expert.image}
                  alt={`${expert.name}, ${expert.role} at AVERO`}
                  fallbackTitle={expert.name}
                  className="w-full h-full object-cover object-top avero-img-zoom"
                />
              </div>

              <div className="flex flex-col flex-1 justify-between p-5 sm:p-6">
                <div>
                  <p className="text-xs font-medium text-[#B77C80] mb-1">{expert.role}</p>
                  <h3 className="font-serif text-2xl font-semibold text-[#302522] mb-1">
                    {expert.name}
                  </h3>
                  <p className="text-xs text-[#302522]/60 mb-3.5">{expert.experience}</p>
                  <p className="text-sm text-[#302522]/75 leading-relaxed mb-4">{expert.bio}</p>
                </div>

                <div className="pt-4 border-t border-[#302522]/10 space-y-3">
                  <p className="text-xs text-[#302522]/70 leading-snug">
                    <span className="font-semibold text-[#302522]">Focus:</span>{' '}
                    {expert.specialization}
                  </p>
                  <button
                    type="button"
                    onClick={() => onConnect && onConnect()}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold tracking-wider uppercase text-[#302522] hover:text-[#F8F3EE] bg-[#E8D8C8]/75 hover:bg-[#302522] rounded-sm transition-colors duration-150 cursor-pointer"
                  >
                    <span>Connect With Us</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
