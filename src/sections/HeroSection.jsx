import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { BEAUTY_MEDIA, BRAND, HERO_REEL_SCENES } from '../data/beautyData';
import CinematicBackgroundVideo from '../components/CinematicBackgroundVideo';
import MagneticButton from '../components/MagneticButton';

export default function HeroSection({ onExploreServices, onViewGallery }) {
  return (
    <section className="relative min-h-[100svh] sm:min-h-[92vh] flex items-end pt-24 sm:pt-28 pb-12 sm:pb-16 lg:pb-24 overflow-hidden bg-[#302522]">
      {/* Responsive Silent Background Video / Multi-Scene Beauty Cinema + Mobile Poster */}
      <CinematicBackgroundVideo
        videoSrc="/videos/hero-beauty.mp4"
        mobileVideoSrc="/videos/hero-beauty-mobile.mp4"
        poster={BEAUTY_MEDIA.salonHero}
        mobilePoster={BEAUTY_MEDIA.indianBridal}
        scenes={HERO_REEL_SCENES}
        overlayClassName="bg-gradient-to-t from-[#302522]/90 via-[#302522]/55 to-[#302522]/40"
      />

      <div className="relative z-30 max-w-[1320px] w-full mx-auto px-5 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-[11px] sm:text-sm font-medium tracking-[0.2em] sm:tracking-[0.24em] uppercase text-[#E8D8C8] mb-4 sm:mb-5"
          >
            {BRAND.name} · {BRAND.tagline}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif font-medium text-[#F8F3EE] leading-[1.02] sm:leading-[0.98] tracking-tight mb-5 sm:mb-6"
            style={{
              fontSize: 'clamp(2.45rem, 8.2vw, 5.75rem)',
              textWrap: 'balance',
            }}
          >
            YOUR BEAUTY,
            <br />
            <span className="italic text-[#EBCFCC]">OUR PASSION.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base lg:text-lg text-[#F8F3EE]/90 leading-relaxed max-w-xl mb-8 sm:mb-10"
          >
            Discover a luxurious beauty experience designed to make every woman feel confident,
            beautiful and extraordinary.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-5"
          >
            <MagneticButton
              onClick={onExploreServices}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase bg-[#C5A46D] hover:bg-[#d3b37d] text-[#302522] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              onClick={onViewGallery}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase border border-[#F8F3EE]/55 hover:border-[#C5A46D] bg-[#302522]/40 hover:bg-[#302522]/70 text-[#F8F3EE] rounded-sm backdrop-blur-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Gallery
            </MagneticButton>
          </motion.div>
        </div>

        {/* Responsive Editorial Salon Proof Strip */}
        <div className="mt-10 sm:mt-14 pt-6 sm:pt-7 border-t border-[#F8F3EE]/20 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-5 text-[#F8F3EE]">
          <div>
            <p className="font-serif text-xl sm:text-3xl font-medium tabular-nums">12+</p>
            <p className="text-[11px] sm:text-xs text-[#E8D8C8]/80 mt-1">
              Signature Beauty Disciplines
            </p>
          </div>
          <div>
            <p className="font-serif text-xl sm:text-3xl font-medium tabular-nums">1,400+</p>
            <p className="text-[11px] sm:text-xs text-[#E8D8C8]/80 mt-1">
              Brides Styled Since 2018
            </p>
          </div>
          <div>
            <p className="font-serif text-xl sm:text-3xl font-medium">100% Authentic</p>
            <p className="text-[11px] sm:text-xs text-[#E8D8C8]/80 mt-1">
              International Formulations
            </p>
          </div>
          <div>
            <p className="font-serif text-xl sm:text-3xl font-medium">Private Suites</p>
            <p className="text-[11px] sm:text-xs text-[#E8D8C8]/80 mt-1">
              Bridal &amp; Skincare Rooms
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
