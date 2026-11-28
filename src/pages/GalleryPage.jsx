import { useRef } from 'react';
import { useGsapReveal } from '../hooks/useGsapReveal';
import PageHeader from '../components/PageHeader';
import GallerySection from '../sections/GallerySection';
import InstagramSection from '../sections/InstagramSection';
import ClosingShowcaseSection from '../sections/ClosingShowcaseSection';

export default function GalleryPage({ onNavigate }) {
  const pageRef = useRef(null);
  useGsapReveal(pageRef, []);

  return (
    <div ref={pageRef}>
      <PageHeader
        eyebrow="AVERO Visual Lookbook · Real Artistry"
        title="A Curated Gallery of Bridal, Makeup, Hair, Skincare & Salon Spaces."
        subtitle="Filter by category and select any photograph to inspect details in fullscreen lightbox view."
      />

      <GallerySection />
      <InstagramSection />
      <ClosingShowcaseSection
        onExploreServices={() => onNavigate('services')}
        onGoToContact={() => onNavigate('contact')}
      />
    </div>
  );
}
