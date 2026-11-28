import { useEffect, useState } from 'react';

export function useScrollPosition(sectionIds = []) {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrollY(currentY);

      if (!sectionIds.length) return;

      let matched = '';
      const viewportOffset = 140;
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        if (rect.top <= viewportOffset && rect.bottom > viewportOffset) {
          matched = id;
          break;
        }
      }
      setActiveSection(matched);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds]);

  return {
    scrollY,
    isScrolled: scrollY > 36,
    activeSection,
  };
}
