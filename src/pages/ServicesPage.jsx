import { useRef } from 'react';
import { useGsapReveal } from '../hooks/useGsapReveal';
import PageHeader from '../components/PageHeader';
import ServicesSection from '../sections/ServicesSection';
import ClosingShowcaseSection from '../sections/ClosingShowcaseSection';

export default function ServicesPage({ onNavigate }) {
  const pageRef = useRef(null);
  useGsapReveal(pageRef, []);

  return (
    <div ref={pageRef}>
      <PageHeader
        eyebrow="AVERO Service Directory · 12 Disciplines"
        title="Beauty Services Tailored to Your Skin, Hair, and Occasion."
        subtitle="Explore our complete menu of bridal makeup, botanical facials, luxury hair styling, nail art, saree draping, and grooming treatments with transparent INR starting prices."
      />

      <ServicesSection onConnect={() => onNavigate('contact')} compact />

      <section className="py-14 sm:py-16 bg-[#F8F3EE] border-t border-[#302522]/10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="p-6 sm:p-7 bg-[#F3EAE2] border border-[#302522]/10 rounded-sm">
            <h3 className="font-serif text-2xl font-semibold text-[#302522] mb-2">
              Personal Skin &amp; Hair Analysis
            </h3>
            <p className="text-sm text-[#302522]/75 leading-relaxed">
              Unsure which facial or hair therapy fits your texture? Every salon visit opens with a
              personalized 10-minute diagnostic review.
            </p>
          </div>
          <div className="p-6 sm:p-7 bg-[#F3EAE2] border border-[#302522]/10 rounded-sm">
            <h3 className="font-serif text-2xl font-semibold text-[#302522] mb-2">
              Bridal &amp; Family Styling Suites
            </h3>
            <p className="text-sm text-[#302522]/75 leading-relaxed">
              Dedicated makeup, hair styling, and saree draping specialists available together for
              brides, bridesmaids, and festive family celebrations.
            </p>
          </div>
          <div className="p-6 sm:p-7 bg-[#F3EAE2] border border-[#302522]/10 rounded-sm">
            <h3 className="font-serif text-2xl font-semibold text-[#302522] mb-2">
              Transparent Luxury Pricing
            </h3>
            <p className="text-sm text-[#302522]/75 leading-relaxed">
              Every listed service price includes premium product usage, gentle prep where noted,
              and serene private suite seating.
            </p>
          </div>
        </div>
      </section>

      <ClosingShowcaseSection
        onExploreServices={() => onNavigate('gallery')}
        onGoToContact={() => onNavigate('contact')}
      />
    </div>
  );
}
