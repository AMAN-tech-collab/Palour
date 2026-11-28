import { useRef } from 'react';
import { BEAUTY_MEDIA } from '../data/beautyData';
import { useGsapReveal } from '../hooks/useGsapReveal';
import PageHeader from '../components/PageHeader';
import SafeImage from '../components/SafeImage';
import WelcomeSection from '../sections/WelcomeSection';
import WhyChooseSection from '../sections/WhyChooseSection';
import ClosingShowcaseSection from '../sections/ClosingShowcaseSection';

const SANCTUARY_STANDARDS = [
  {
    title: 'Curated International Apothecary',
    detail:
      'Every facial serum, airbrush pigment, and bond-repair hair mask is sourced directly from authorized international beauty houses with batch authenticity verification.',
  },
  {
    title: 'Hospital-Grade Hygiene Protocol',
    detail:
      'Metal manicure and brow tools undergo medical autoclave sterilization between every guest, paired with fresh single-use brushes, capes, and organic cotton linens.',
  },
  {
    title: 'Unhurried Ladies-Only Privacy',
    detail:
      'Engineered with acoustic privacy, sunlit travertine counters, and enclosed bridal suites so you can unwind completely without crowding or noise.',
  },
];

export default function AboutPage({ onNavigate }) {
  const pageRef = useRef(null);
  useGsapReveal(pageRef, []);

  return (
    <div ref={pageRef}>
      <PageHeader
        eyebrow="About AVERO · Our Heritage & Ethos"
        title="A Sanctuary Built Around Feminine Elegance and Clinical Care."
        subtitle="Founded to elevate everyday beauty parlour rituals into an international luxury experience—combining artistic mastery, gentle hygiene, and serene architecture."
      />

      <WelcomeSection showMoreButton={false} />

      <section className="py-16 sm:py-20 lg:py-24 bg-[#F3EAE2] border-t border-[#302522]/10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center" data-gsap="reveal">
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#B77C80] mb-3">
                Craftsmanship &amp; Hygiene Charter
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#302522] leading-tight mb-7 sm:mb-8">
                Quiet Details That Define Every Visit.
              </h2>

              <div className="divide-y divide-[#302522]/12 border-t border-b border-[#302522]/12">
                {SANCTUARY_STANDARDS.map((item) => (
                  <div key={item.title} className="py-5">
                    <h3 className="font-serif text-xl font-semibold text-[#302522] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#302522]/75 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6" data-gsap="reveal">
              <div className="h-full min-h-[300px] sm:min-h-[380px] rounded-sm overflow-hidden border border-[#302522]/10 bg-[#E8D8C8]">
                <SafeImage
                  src={BEAUTY_MEDIA.skincareFacial}
                  alt="Quiet botanical skincare suite inside AVERO"
                  fallbackTitle="AVERO Skincare Suite"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseSection />
      <ClosingShowcaseSection
        onExploreServices={() => onNavigate('services')}
        onGoToContact={() => onNavigate('contact')}
      />
    </div>
  );
}
