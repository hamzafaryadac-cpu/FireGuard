import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { LOGO_PATH, SITE_CONFIG } from '@/content/site';
import { useWhatsAppBooking } from './WhatsAppContext';

interface DropdownGroup {
  id: 'services' | 'company';
  label: string;
  activePrefixes: string[];
  items: {
    label: string;
    description: string;
    to: string;
  }[];
}

const SERVICES_GROUP: DropdownGroup = {
  id: 'services',
  label: 'Services',
  activePrefixes: ['/services', '/training'],
  items: [
    {
      label: 'Engineering Services',
      description: 'New installations, retrofits, AMC plans & inspection testing',
      to: '/services',
    },
    {
      label: 'Fire Safety Training',
      description: 'Hands-on extinguisher, alarm panel, pump & evacuation drills',
      to: '/training',
    },
  ],
};

const COMPANY_GROUP: DropdownGroup = {
  id: 'company',
  label: 'Company',
  activePrefixes: ['/about', '/blogs'],
  items: [
    {
      label: 'About Fire Guard',
      description: 'Engineering leadership, certifications & company history',
      to: '/about',
    },
    {
      label: 'Technical Blogs',
      description: 'NFPA inspection checklists & hardware selection guides',
      to: '/blogs',
    },
  ],
};

const MOBILE_SECTIONS = [
  {
    heading: 'Solutions & Training',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Engineering Services', to: '/services' },
      { label: 'Fire Safety Training', to: '/training' },
      { label: 'Equipment Catalog', to: '/products' },
      { label: 'Projects Showcase', to: '/projects' },
    ],
  },
  {
    heading: 'Company & Support',
    links: [
      { label: 'About Fire Guard', to: '/about' },
      { label: 'Technical Blogs', to: '/blogs' },
      { label: 'Contact & Dispatch', to: '/contact' },
    ],
  },
];

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'services' | 'company' | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const { pathname } = useLocation();
  const { openBooking } = useWhatsAppBooking();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setDrawerOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleMouseEnter = (id: 'services' | 'company') => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(id);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 120);
  };

  const renderDropdown = (group: DropdownGroup) => {
    const isGroupActive = group.activePrefixes.some((p) => pathname.startsWith(p));
    const isOpen = openMenu === group.id;

    return (
      <div
        key={group.id}
        className="relative"
        onMouseEnter={() => handleMouseEnter(group.id)}
        onMouseLeave={handleMouseLeave}
      >
        <button
          type="button"
          aria-expanded={isOpen}
          aria-haspopup="true"
          onClick={() => setOpenMenu(isOpen ? null : group.id)}
          className={`relative inline-flex items-center gap-1.5 py-2.5 text-sm font-semibold tracking-tight transition-colors whitespace-nowrap shrink-0 ${
            isGroupActive || isOpen
              ? 'text-[#1C1F24]'
              : 'text-[#5B6470] hover:text-[#1C1F24]'
          }`}
        >
          <span>{group.label}</span>
          <ChevronDown
            className={`w-4 h-4 stroke-[1.5] transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-[#C83E1C]' : ''
            }`}
          />
          {isGroupActive && (
            <span
              aria-hidden="true"
              className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#E4572E]"
            />
          )}
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 top-full pt-2 z-50"
            >
              <div className="w-[310px] bg-white border border-[#1C1F24] shadow-lg p-2 divide-y divide-[#E3E1DC]">
                {group.items.map((item) => {
                  const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpenMenu(null)}
                      className={`group/item block p-3.5 transition-colors ${
                        active ? 'bg-[#F7F6F3]' : 'hover:bg-[#F7F6F3]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-display text-lg font-bold tracking-tight ${
                            active
                              ? 'text-[#C83E1C]'
                              : 'text-[#1C1F24] group-hover/item:text-[#C83E1C]'
                          }`}
                        >
                          {item.label}
                        </span>
                        <ArrowRight className="w-4 h-4 stroke-[1.5] text-[#5B6470] group-hover/item:text-[#C83E1C] group-hover/item:translate-x-0.5 transition-all" />
                      </div>
                      <p className="mt-1 text-xs text-[#5B6470] leading-snug">
                        {item.description}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <>
      <header className="relative md:sticky md:top-0 z-40 bg-white border-b border-[#E3E1DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[76px] flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Brand Logo */}
          <Link
            to="/"
            aria-label="Fire Guard Home"
            className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E4572E]"
          >
            <img
              src={LOGO_PATH}
              alt="Fire Guard — Professional Fire Safety Service"
              width={72}
              height={50}
              className="h-11 sm:h-12 w-auto object-contain shrink-0"
            />
          </Link>

          {/* Zone 2: 5 clean, spacious top-level navigation items */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-6 lg:gap-9"
          >
            {renderDropdown(SERVICES_GROUP)}

            <NavLink
              to="/products"
              className={({ isActive }) =>
                `relative py-2.5 text-sm font-semibold tracking-tight transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#1C1F24]' : 'text-[#5B6470] hover:text-[#1C1F24]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>Products</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#E4572E]"
                    />
                  )}
                </>
              )}
            </NavLink>

            <NavLink
              to="/projects"
              className={({ isActive }) =>
                `relative py-2.5 text-sm font-semibold tracking-tight transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#1C1F24]' : 'text-[#5B6470] hover:text-[#1C1F24]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>Projects</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#E4572E]"
                    />
                  )}
                </>
              )}
            </NavLink>

            {renderDropdown(COMPANY_GROUP)}

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `relative py-2.5 text-sm font-semibold tracking-tight transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#1C1F24]' : 'text-[#5B6470] hover:text-[#1C1F24]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>Contact</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#E4572E]"
                    />
                  )}
                </>
              )}
            </NavLink>
          </nav>

          {/* Zone 3: Primary CTA + mobile drawer button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openBooking()}
              className="group hidden sm:inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#C83E1C] hover:bg-[#1C1F24] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-0.5" />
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
              className="fixed inset-y-0 right-0 w-full max-w-xs bg-white border-l border-[#E3E1DC] flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#E3E1DC]">
                  <Link
                    to="/"
                    aria-label="Fire Guard Home"
                    className="inline-flex items-center whitespace-nowrap"
                  >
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

                <nav className="mt-6 space-y-6">
                  {MOBILE_SECTIONS.map((section, sIdx) => (
                    <div key={section.heading}>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#5B6470] mb-2">
                        {section.heading}
                      </p>
                      <div className="flex flex-col divide-y divide-[#E3E1DC] border-t border-[#E3E1DC]">
                        {section.links.map((item, lIdx) => (
                          <motion.div
                            key={item.to}
                            initial={shouldReduceMotion ? false : { opacity: 0, x: 12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              delay: shouldReduceMotion ? 0 : (sIdx * 4 + lIdx) * 0.035,
                              duration: 0.2,
                            }}
                          >
                            <NavLink
                              to={item.to}
                              end={item.to === '/'}
                              className={({ isActive }) =>
                                `flex items-center justify-between min-h-[46px] py-2.5 text-lg font-display font-semibold tracking-tight ${
                                  isActive ? 'text-[#C83E1C]' : 'text-[#1C1F24]'
                                }`
                              }
                            >
                              <span>{item.label}</span>
                              <ArrowRight className="w-4 h-4 stroke-[1.5] text-[#5B6470]" />
                            </NavLink>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ))}
                </nav>
              </div>

              <div className="pt-6 mt-6 border-t border-[#E3E1DC] space-y-3">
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
