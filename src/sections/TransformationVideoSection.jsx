import { ArrowRight } from 'lucide-react';
import { BEAUTY_MEDIA, TRANSFORMATION_REEL_SCENES } from '../data/beautyData';
import CinematicBackgroundVideo from '../components/CinematicBackgroundVideo';
import MagneticButton from '../components/MagneticButton';

export default function TransformationVideoSection({ onViewGallery }) {
  return (
    <section className="relative min-h-[60vh] sm:min-h-[68vh] flex items-center py-20 sm:py-24 lg:py-32 overflow-hidden bg-[#302522]">
      {/* Responsive Silent Transformation Video / Cinema + Mobile Poster */}
      <CinematicBackgroundVideo
        videoSrc="/videos/transformation-beauty.mp4"
        mobileVideoSrc="/videos/transformation-beauty-mobile.mp4"
        poster={BEAUTY_MEDIA.transformationBanner}
        mobilePoster={BEAUTY_MEDIA.sareeDraping}
        scenes={TRANSFORMATION_REEL_SCENES}
        overlayClassName="bg-gradient-to-r from-[#302522]/88 via-[#302522]/65 to-[#302522]/55"
        intervalMs={6200}
      />

      <div className="relative z-30 max-w-[1320px] w-full mx-auto px-5 sm:px-6 lg:px-10">
        <div className="max-w-2xl" data-gsap="reveal">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#C5A46D] mb-4">
            The AVERO Transformation Ritual
          </p>

          <h2
            className="font-serif font-medium text-[#F8F3EE] leading-[1.05] tracking-tight mb-5 sm:mb-6"
            style={{
              fontSize: 'clamp(2.1rem, 5vw, 4rem)',
              textWrap: 'balance',
            }}
          >
            EVERY WOMAN DESERVES TO FEEL BEAUTIFUL.
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-[#F8F3EE]/85 leading-relaxed mb-8 sm:mb-9 max-w-xl">
            Whether preparing for your wedding morning, a festive celebration, or a quiet afternoon
            of restorative self-care, our artists enhance your natural radiance with gentle
            precision.
          </p>

          <MagneticButton
            onClick={onViewGallery}
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase bg-[#C5A46D] hover:bg-[#d3b37d] text-[#302522] rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            <span>View Gallery</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
