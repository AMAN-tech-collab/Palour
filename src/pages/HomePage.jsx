import { useRef } from 'react';
import { useGsapReveal } from '../hooks/useGsapReveal';
import HeroSection from '../sections/HeroSection';
import WelcomeSection from '../sections/WelcomeSection';
import ServicesSection from '../sections/ServicesSection';
import TransformationVideoSection from '../sections/TransformationVideoSection';
import BridalStudioSection from '../sections/BridalStudioSection';
import WhyChooseSection from '../sections/WhyChooseSection';
import ExpertsSection from '../sections/ExpertsSection';
import GallerySection from '../sections/GallerySection';
import PackagesSection from '../sections/PackagesSection';
import TestimonialsSection from '../sections/TestimonialsSection';
import InstagramSection from '../sections/InstagramSection';
import ClosingShowcaseSection from '../sections/ClosingShowcaseSection';

export default function HomePage({ onNavigate }) {
  const pageRef = useRef(null);
  useGsapReveal(pageRef, []);

  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      onNavigate('services');
    }
  };

  return (
    <div ref={pageRef}>
      <HeroSection
        onExploreServices={scrollToServices}
        onViewGallery={() => onNavigate('gallery')}
      />
      <WelcomeSection onLearnMore={() => onNavigate('about')} />
      <ServicesSection onConnect={() => onNavigate('contact')} />
      <TransformationVideoSection onViewGallery={() => onNavigate('gallery')} />
      <BridalStudioSection
        onContact={() => onNavigate('contact')}
        onOpenBridalPage={() => onNavigate('bridal')}
      />
      <WhyChooseSection />
      <ExpertsSection onConnect={() => onNavigate('contact')} />
      <GallerySection />
      <PackagesSection onContact={() => onNavigate('contact')} />
      <TestimonialsSection />
      <InstagramSection />
      <ClosingShowcaseSection
        onExploreServices={() => onNavigate('services')}
        onGoToContact={() => onNavigate('contact')}
      />
    </div>
  );
}
