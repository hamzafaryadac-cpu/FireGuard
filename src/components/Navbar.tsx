import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { LOGO_PATH, NAV_LINKS, SITE_CONFIG } from '@/content/site';
import { useWhatsAppBooking } from './WhatsAppContext';

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();
  const { openBooking } = useWhatsAppBooking();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header className="relative md:sticky md:top-0 z-40 bg-white border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand logo only */}
          <Link
            to="/"
            aria-label="Fire Guard Home"
            className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E4572E]"
          >
            <img
              src={LOGO_PATH}
              alt="Fire Guard — Professional Fire Safety Service"
              width={68}
              height={48}
              className="h-11 sm:h-12 w-auto object-contain shrink-0"
            />
          </Link>

          {/* Zone 2: 5 concise single-line text links */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#C83E1C]'
                      : 'text-[#5B6470] hover:text-[#1C1F24]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#E4572E]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA + mobile drawer button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openBooking()}
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 bg-[#C83E1C] hover:bg-[#B93A1A] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Book Consultation
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-[#E3E1DC] text-[#1C1F24] hover:bg-[#F7F6F3] transition-colors"
            >
              <Menu className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-height Mobile Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-[#1C1F24]/60"
            />
            <motion.aside
              initial={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
              animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Mobile navigation"
              className="fixed inset-y-0 right-0 w-full max-w-xs bg-white border-l border-[#E3E1DC] flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#E3E1DC]">
                  <Link to="/" aria-label="Fire Guard Home" className="inline-flex items-center whitespace-nowrap">
                    <img
                      src={LOGO_PATH}
                      alt="Fire Guard — Professional Fire Safety Service"
                      width={60}
                      height={42}
                      className="h-10 w-auto object-contain"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation menu"
                    className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center border border-[#E3E1DC] text-[#1C1F24]"
                  >
                    <X className="w-5 h-5 stroke-[1.5]" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col divide-y divide-[#E3E1DC]">
                  {[{ label: 'Home', to: '/' }, ...NAV_LINKS].map((item, idx) => (
                    <motion.div
                      key={item.to}
                      initial={shouldReduceMotion ? false : { opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: shouldReduceMotion ? 0 : idx * 0.04,
                        duration: 0.2,
                      }}
                    >
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        className={({ isActive }) =>
                          `flex items-center justify-between min-h-[48px] py-3 text-lg font-display font-semibold tracking-tight ${
                            isActive ? 'text-[#C83E1C]' : 'text-[#1C1F24]'
                          }`
                        }
                      >
                        <span>{item.label}</span>
                      </NavLink>
                    </motion.div>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#E3E1DC] space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    openBooking();
                  }}
                  className="w-full min-h-[48px] px-5 py-3 bg-[#C83E1C] hover:bg-[#B93A1A] text-white font-semibold text-sm transition-colors"
                >
                  Book Consultation
                </button>
                <p className="text-xs text-[#5B6470]">{SITE_CONFIG.phoneDisplay}</p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
