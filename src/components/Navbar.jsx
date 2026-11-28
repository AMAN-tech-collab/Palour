import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BRAND, NAV_PAGES } from '../data/beautyData';
import { useScrollPosition } from '../hooks/useScrollPosition';

export default function Navbar({ currentPage, onNavigate }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { isScrolled } = useScrollPosition([]);

  const isLightOverlay = currentPage === 'home' && !isScrolled && !drawerOpen;

  // Close mobile menu automatically on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [currentPage]);

  // Close mobile menu automatically if viewport expands to desktop (1025px+)
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mqDesktop = window.matchMedia('(min-width: 1025px)');
    const handleResize = (e) => {
      if (e.matches) setDrawerOpen(false);
    };
    mqDesktop.addEventListener?.('change', handleResize);
    return () => mqDesktop.removeEventListener?.('change', handleResize);
  }, []);

  // Lock background scrolling and handle Escape while mobile menu is open
  useEffect(() => {
    if (!drawerOpen) return undefined;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKey = (event) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [drawerOpen]);

  const handleNavClick = (pageId) => {
    setDrawerOpen(false);
    onNavigate(pageId);
  };

  const whatsappUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    'Hello AVERO Beauty Studio, I would like to connect with your salon team.'
  )}`;

  const mobileMenuPortal =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {drawerOpen && (
              <div className="min-[1025px]:hidden fixed inset-0 z-[95]" role="presentation">
                {/* Dimmed Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  onClick={() => setDrawerOpen(false)}
                  className="fixed inset-0 bg-[#302522]/65 backdrop-blur-[2px]"
                  aria-hidden="true"
                />

                {/* Slide-In Mobile / Tablet Navigation Panel */}
                <motion.aside
                  id="avero-mobile-menu"
                  role="dialog"
                  aria-modal="true"
                  aria-label="AVERO Mobile Navigation"
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="fixed top-16 right-0 bottom-0 w-full sm:max-w-[380px] bg-[#F8F3EE] text-[#302522] border-l border-[#302522]/15 shadow-2xl flex flex-col justify-between overflow-y-auto overscroll-contain"
                >
                  <nav aria-label="Mobile Navigation Links" className="px-6 pt-4 pb-6">
                    <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#B77C80] mb-3">
                      Explore AVERO
                    </p>
                    <ul className="divide-y divide-[#302522]/10">
                      {NAV_PAGES.map((page, index) => {
                        const isActive = currentPage === page.id;
                        return (
                          <li key={page.id}>
                            <button
                              type="button"
                              onClick={() => handleNavClick(page.id)}
                              className={`w-full min-h-[52px] py-3 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                                isActive
                                  ? 'text-[#B77C80] font-semibold'
                                  : 'text-[#302522] hover:text-[#B77C80]'
                              }`}
                            >
                              <span className="font-serif text-[23px] leading-none">
                                {page.label}
                              </span>
                              <span className="text-xs tracking-[0.14em] text-[#302522]/45 tabular-nums shrink-0">
                                {String(index + 1).padStart(2, '0')}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>

                  {/* Drawer Footer Actions */}
                  <div className="px-6 py-6 bg-[#F3EAE2] border-t border-[#302522]/10 space-y-3.5">
                    <button
                      type="button"
                      onClick={() => handleNavClick('services')}
                      className="w-full min-h-[48px] py-3.5 px-5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#302522] hover:bg-[#463632] text-[#F8F3EE] rounded-sm transition-colors cursor-pointer"
                    >
                      Explore Services
                    </button>

                    <div className="grid grid-cols-2 gap-3">
                      <a
                        href={`tel:${BRAND.phoneDisplay}`}
                        className="min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-[#302522] bg-[#F8F3EE] border border-[#302522]/15 rounded-sm"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" aria-hidden="true" />
                        <span>Call Salon</span>
                      </a>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-[#302522] bg-[#F8F3EE] border border-[#302522]/15 rounded-sm"
                      >
                        <MessageCircle
                          className="w-3.5 h-3.5 text-[#C5A46D] shrink-0"
                          aria-hidden="true"
                        />
                        <span>WhatsApp</span>
                      </a>
                    </div>

                    <p className="text-[11px] text-[#302522]/65 leading-relaxed pt-1">
                      {BRAND.hours}
                    </p>
                  </div>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-[100] transition-colors duration-200 ${
          isLightOverlay
            ? 'bg-gradient-to-b from-[#302522]/85 via-[#302522]/45 to-transparent border-b border-transparent'
            : 'bg-[#F8F3EE]/95 backdrop-blur-md border-b border-[#302522]/10 shadow-[0_1px_12px_rgba(48,37,34,0.06)]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 h-16 min-[1025px]:h-[74px] flex items-center justify-between gap-4">
          {/* Left: AVERO Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className={`font-serif text-[22px] sm:text-[26px] min-[1025px]:text-[28px] font-semibold tracking-[0.22em] transition-colors whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center cursor-pointer ${
              isLightOverlay ? 'text-[#F8F3EE]' : 'text-[#302522]'
            }`}
          >
            AVERO
          </button>

          {/* Right (Desktop 1025px+): Navigation Links + Contact Us */}
          <div className="hidden min-[1025px]:flex items-center gap-4 xl:gap-7 2xl:gap-8">
            <nav
              aria-label="Primary Navigation"
              className="flex items-center gap-3.5 xl:gap-6 2xl:gap-7"
            >
              {NAV_PAGES.map((page) => {
                const isActive = currentPage === page.id;
                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => handleNavClick(page.id)}
                    className={`avero-nav-underline text-xs xl:text-[13px] font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer ${
                      isActive ? 'is-active' : ''
                    } ${
                      isLightOverlay
                        ? isActive
                          ? 'text-[#F8F3EE]'
                          : 'text-[#F8F3EE]/85 hover:text-[#F8F3EE]'
                        : isActive
                          ? 'text-[#302522]'
                          : 'text-[#302522]/75 hover:text-[#302522]'
                    }`}
                  >
                    {page.label}
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className={`inline-flex items-center justify-center px-4 xl:px-5 min-h-[40px] text-[11px] xl:text-xs font-semibold tracking-[0.12em] uppercase rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                isLightOverlay
                  ? 'bg-[#C5A46D] hover:bg-[#d3b37d] text-[#302522]'
                  : 'bg-[#302522] hover:bg-[#463632] text-[#F8F3EE]'
              }`}
            >
              Contact Us
            </button>
          </div>

          {/* Right (Mobile / Tablet / Small Laptop <= 1024px): Clearly Visible Hamburger Button */}
          <div className="flex min-[1025px]:hidden items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className={`hidden sm:inline-flex items-center justify-center px-4 min-h-[42px] text-xs font-semibold tracking-[0.12em] uppercase rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                isLightOverlay
                  ? 'bg-[#C5A46D] hover:bg-[#d3b37d] text-[#302522]'
                  : 'bg-[#302522] hover:bg-[#463632] text-[#F8F3EE]'
              }`}
            >
              Contact Us
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              aria-controls="avero-mobile-menu"
              className={`inline-flex items-center justify-center w-11 h-11 rounded-sm border transition-colors shrink-0 cursor-pointer ${
                drawerOpen
                  ? 'bg-[#302522] text-[#F8F3EE] border-[#302522]'
                  : isLightOverlay
                    ? 'bg-[#302522]/75 text-[#F8F3EE] border-[#C5A46D]/75 hover:bg-[#302522]'
                    : 'bg-[#E8D8C8]/70 text-[#302522] border-[#302522]/25 hover:bg-[#E8D8C8]'
              }`}
            >
              {drawerOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuPortal}
    </>
  );
}
