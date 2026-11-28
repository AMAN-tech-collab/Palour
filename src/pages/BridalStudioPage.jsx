import { useRef } from 'react';
import { useGsapReveal } from '../hooks/useGsapReveal';
import PageHeader from '../components/PageHeader';
import BridalStudioSection from '../sections/BridalStudioSection';
import TransformationVideoSection from '../sections/TransformationVideoSection';
import ClosingShowcaseSection from '../sections/ClosingShowcaseSection';

const BRIDAL_TIMELINE = [
  {
    step: '4 Weeks Before',
    title: 'Skin Analysis & Look Planning',
    detail:
      'Meet Ananya Kapoor and Sana Qureshi to harmonize your lehenga or saree undertones, jewellery styling, eye palette, and pre-bridal skincare plan.',
  },
  {
    step: '2 Weeks Before',
    title: 'Radiance Facial & Hair Spa',
    detail:
      'Deep barrier hydration, rose-quartz lymphatic facial, and keratin-argan hair restoration so your skin and hair hold effortless sheen.',
  },
  {
    step: '3 Days Before',
    title: 'Manicure, Nail Art & Grooming',
    detail:
      'Gentle Rica waxing, architectural brow shaping, and custom bridal pearl-blush gel manicure ahead of Mehendi ceremonies.',
  },
  {
    step: 'Wedding Morning',
    title: 'Private Bridal Suite Artistry',
    detail:
      'Unhurried 3-hour airbrush makeup, floral mogra hair architecture, couture dupatta pinning, and a complimentary touch-up vanity pouch.',
  },
];

export default function BridalStudioPage({ onNavigate }) {
  const pageRef = useRef(null);
  useGsapReveal(pageRef, []);

  return (
    <div ref={pageRef}>
      <PageHeader
        eyebrow="AVERO Bridal Beauty Studio · Indian & Destination Weddings"
        title="Radiant Bridal Artistry Designed to Stay Effortless All Day."
        subtitle="From Mehendi glow to wedding-morning airbrush artistry, floral buns, and couture saree draping—crafted inside our private sunlit bridal suites."
      />

      <BridalStudioSection onContact={() => onNavigate('contact')} />

      {/* 4-Week Bridal Journey */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F3EAE2] border-t border-[#302522]/10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-10 sm:mb-12" data-gsap="reveal">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#B77C80] mb-3">
              Your Bridal Preparation Calendar
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#302522]">
              How We Prepare Every AVERO Bride
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {BRIDAL_TIMELINE.map((phase) => (
              <div
                key={phase.step}
                data-gsap="reveal"
                className="p-6 bg-[#F8F3EE] border border-[#302522]/10 rounded-sm"
              >
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C5A46D] mb-2">
                  {phase.step}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#302522] mb-2.5">
                  {phase.title}
                </h3>
                <p className="text-sm text-[#302522]/75 leading-relaxed">{phase.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TransformationVideoSection onViewGallery={() => onNavigate('gallery')} />

      <ClosingShowcaseSection
        onExploreServices={() => onNavigate('services')}
        onGoToContact={() => onNavigate('contact')}
      />
    </div>
  );
}
