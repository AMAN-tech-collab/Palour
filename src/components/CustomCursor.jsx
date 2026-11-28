import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isFinePointer || prefersReduced) {
      return undefined;
    }

    setEnabled(true);

    const handleMove = (event) => {
      setPosition({ x: event.clientX, y: event.clientY });
      const target = event.target;
      const interactive =
        target &&
        typeof target.closest === 'function' &&
        Boolean(target.closest('a, button, input, select, textarea, [role="button"]'));
      setIsHoveringInteractive(interactive);
    };

    const handleLeave = () => {
      setPosition({ x: -100, y: -100 });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[80] pointer-events-none hidden lg:block"
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        transition: 'transform 60ms linear',
      }}
    >
      <div
        className={`-translate-x-1/2 -translate-y-1/2 rounded-full border transition-transform duration-150 ${
          isHoveringInteractive
            ? 'w-9 h-9 border-[#C5A46D] bg-[#C5A46D]/12 scale-110'
            : 'w-5 h-5 border-[#C5A46D]/70 bg-transparent scale-100'
        }`}
      />
    </div>
  );
}
