import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useGsapReveal } from '../hooks/useGsapReveal';
import PageHeader from '../components/PageHeader';
import PackagesSection from '../sections/PackagesSection';
import ClosingShowcaseSection from '../sections/ClosingShowcaseSection';

export default function PackagesPage({ onNavigate }) {
  const pageRef = useRef(null);
  useGsapReveal(pageRef, []);

  return (
    <div ref={pageRef}>
      <PageHeader
        eyebrow="AVERO Curated Packages · INR Transparent Menu"
        title="Thoughtfully Bundled Beauty Rituals for Weddings & Self-Care."
        subtitle="From full wedding-week bridal preparation to half-day luxury self-care retreats, discover curated packages tailored to your occasion."
      />

      <PackagesSection onContact={() => onNavigate('contact')} />

      <section className="py-14 sm:py-16 lg:py-20 bg-[#F3EAE2] border-t border-[#302522]/10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="p-6 sm:p-8 lg:p-12 bg-[#302522] text-[#F8F3EE] rounded-sm flex flex-col lg:flex-row lg:items-center justify-between gap-7 lg:gap-8">
            <div className="max-w-2xl">
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#C5A46D] mb-2">
                Bespoke Bridal &amp; Family Collections
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium mb-3">
                Planning a Wedding Party or Mother-of-the-Bride Gathering?
              </h2>
              <p className="text-sm text-[#E8D8C8]/80 leading-relaxed">
                Our private bridal suites comfortably welcome 4 to 12 guests with dedicated makeup
                artists, saree drapers, and complimentary hospitality refreshments.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#C5A46D] hover:bg-[#d3b37d] text-[#302522] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Connect With Us</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <ClosingShowcaseSection
        onExploreServices={() => onNavigate('services')}
        onGoToContact={() => onNavigate('contact')}
      />
    </div>
  );
}
