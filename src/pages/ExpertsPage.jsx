import { useRef } from 'react';
import { useGsapReveal } from '../hooks/useGsapReveal';
import PageHeader from '../components/PageHeader';
import ExpertsSection from '../sections/ExpertsSection';
import TestimonialsSection from '../sections/TestimonialsSection';
import ClosingShowcaseSection from '../sections/ClosingShowcaseSection';

export default function ExpertsPage({ onNavigate }) {
  const pageRef = useRef(null);
  useGsapReveal(pageRef, []);

  return (
    <div ref={pageRef}>
      <PageHeader
        eyebrow="Our Beauty Experts · Leadership & Specialists"
        title="Meet the Artists Behind Every AVERO Transformation."
        subtitle="Our makeup directors, hair stylists, clinical estheticians, and bridal drapers combine international certification with warm, unhurried hospitality."
      />

      <ExpertsSection onConnect={() => onNavigate('contact')} />
      <TestimonialsSection />
      <ClosingShowcaseSection
        onExploreServices={() => onNavigate('services')}
        onGoToContact={() => onNavigate('contact')}
      />
    </div>
  );
}
