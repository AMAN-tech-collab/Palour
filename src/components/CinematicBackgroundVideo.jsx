import { useEffect, useRef, useState } from 'react';
import SafeImage from './SafeImage';

/**
 * Responsive, strictly silent (muted, no voice, no music, no controls) full-bleed
 * background video component supporting:
 * - Desktop local MP4 (`videoSrc`) and optional mobile vertical MP4 (`mobileVideoSrc`)
 * - Mobile-specific poster fallback (`mobilePoster`) when on small screens or data-saver/reduced-motion
 * - Seamless multi-scene Ken Burns beauty cinema reel when local MP4s are not supplied.
 */
export default function CinematicBackgroundVideo({
  videoSrc,
  mobileVideoSrc,
  poster,
  mobilePoster,
  scenes = [],
  overlayClassName = 'bg-gradient-to-b from-[#302522]/65 via-[#302522]/50 to-[#302522]/75',
  intervalMs = 6800,
}) {
  const videoRef = useRef(null);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [prefersStaticFallback, setPrefersStaticFallback] = useState(false);
  const [resolvedVideoSrc, setResolvedVideoSrc] = useState(null);
  const [activeScene, setActiveScene] = useState(0);

  // Track responsive viewport breakpoint and reduced-motion / save-data hints
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const mqMobile = window.matchMedia('(max-width: 767px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const saveData = Boolean(navigator?.connection?.saveData);

    const syncEnv = () => {
      setIsMobileViewport(mqMobile.matches);
      setPrefersStaticFallback(mqReduced.matches || (mqMobile.matches && saveData));
    };

    syncEnv();
    mqMobile.addEventListener?.('change', syncEnv);
    mqReduced.addEventListener?.('change', syncEnv);

    return () => {
      mqMobile.removeEventListener?.('change', syncEnv);
      mqReduced.removeEventListener?.('change', syncEnv);
    };
  }, []);

  // Resolve local MP4 asset (prefer mobileVideoSrc on < 768px if available, else videoSrc)
  useEffect(() => {
    if (prefersStaticFallback) {
      setResolvedVideoSrc(null);
      return undefined;
    }

    let cancelled = false;
    const candidates = isMobileViewport && mobileVideoSrc
      ? [mobileVideoSrc, videoSrc].filter(Boolean)
      : [videoSrc].filter(Boolean);

    const checkCandidates = async () => {
      for (const candidate of candidates) {
        try {
          const res = await fetch(candidate, { method: 'HEAD' });
          const contentType = res.headers.get('content-type') || '';
          if (!cancelled && res.ok && contentType.includes('video')) {
            setResolvedVideoSrc(candidate);
            return;
          }
        } catch {
          // Continue to next candidate or visual cinema fallback
        }
      }
      if (!cancelled) {
        setResolvedVideoSrc(null);
      }
    };

    checkCandidates();
    return () => {
      cancelled = true;
    };
  }, [videoSrc, mobileVideoSrc, isMobileViewport, prefersStaticFallback]);

  // Enforce strictly muted silent playback whenever local video is active
  useEffect(() => {
    if (resolvedVideoSrc && videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.volume = 0;
      const playPromise = videoRef.current.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    }
  }, [resolvedVideoSrc]);

  // Cycle multi-scene silent cinematic reel when local MP4 is absent and motion is allowed
  useEffect(() => {
    if (resolvedVideoSrc || prefersStaticFallback || scenes.length <= 1) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveScene((prev) => (prev + 1) % scenes.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [resolvedVideoSrc, prefersStaticFallback, scenes.length, intervalMs]);

  const activePoster = isMobileViewport && mobilePoster ? mobilePoster : poster;

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#302522]" aria-hidden="true">
      {resolvedVideoSrc ? (
        <video
          ref={videoRef}
          key={resolvedVideoSrc}
          src={resolvedVideoSrc}
          poster={activePoster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          controls={false}
          disablePictureInPicture
          className="w-full h-full object-cover object-center"
        />
      ) : prefersStaticFallback || scenes.length === 0 ? (
        <SafeImage
          src={activePoster}
          alt="AVERO Luxury Ladies Beauty Parlour"
          loading="eager"
          fallbackTitle="AVERO Beauty Studio"
          className="w-full h-full object-cover object-top sm:object-center"
        />
      ) : (
        <div className="relative w-full h-full">
          {scenes.map((scene, index) => {
            const isActive = index === activeScene;
            const srcToRender =
              index === 0 && isMobileViewport && mobilePoster ? mobilePoster : scene.src;
            return (
              <div
                key={`${scene.src}-${index}`}
                className={`absolute inset-0 transition-opacity duration-[1500ms] ease-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              >
                <div
                  key={isActive ? `active-${activeScene}` : `idle-${index}`}
                  className={`w-full h-full ${
                    isActive
                      ? scene.motion === 'pan'
                        ? 'avero-cinema-pan'
                        : 'avero-cinema-zoom'
                      : ''
                  }`}
                >
                  <SafeImage
                    src={srcToRender}
                    alt={scene.alt}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    fallbackTitle="AVERO Beauty Studio"
                    className="w-full h-full object-cover object-top md:object-center"
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Measured Luxury Contrast Scrim */}
      <div className={`absolute inset-0 z-20 ${overlayClassName}`} />
    </div>
  );
}
