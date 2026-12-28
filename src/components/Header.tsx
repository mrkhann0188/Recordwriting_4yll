import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Calculator,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import {
  mainNavigation,
  buildQuickEstimationWhatsAppUrl,
  type NavSectionItem,
} from '../data/navigationData';
import { useEstimateModal } from '../context/EstimateModalContext';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>('record-writing');
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const location = useLocation();
  const { openEstimateModal } = useEstimateModal();

  // Close menus on route/hash navigation
  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdownId(null);
  }, [location.pathname, location.hash, location.search]);

  // Track scroll for sticky elevation
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Outside click & Escape handling
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdownId(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdownId(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const clearHoverTimeout = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const handleMouseEnter = (id: string) => {
    clearHoverTimeout();
    setOpenDropdownId(id);
  };

  const handleMouseLeave = () => {
    clearHoverTimeout();
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenDropdownId(null);
    }, 150);
  };

  const isSectionActive = (section: NavSectionItem) => {
    return section.matchPaths.includes(location.pathname);
  };

  const activeDropdownSection = mainNavigation.find((s) => s.id === openDropdownId) ?? null;

  return (
    <header
      className={`sticky top-0 z-40 transition-shadow duration-300 ${
        scrolled ? 'shadow-2xl shadow-[#071224]/45' : 'shadow-md'
      }`}
    >
      {/* Top Slim Institutional Bar */}
      <div className="hidden md:block bg-[#071224] text-[#CBD5E1] border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-[11px] font-medium">
          <div className="flex items-center gap-4 min-w-0">
            <span className="text-[#FDE68A] font-semibold truncate">{siteConfig.tagline}</span>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-[#94A3B8] whitespace-nowrap">
              <MapPin className="w-3 h-3 text-[#2DD4BF]" aria-hidden="true" />
              <span>Tarnaka, Habsiguda, Hyderabad</span>
            </span>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <a
              href={siteConfig.emailHref}
              className="hidden lg:inline-flex items-center gap-1.5 hover:text-[#2DD4BF] transition-colors"
            >
              <Mail className="w-3 h-3 text-[#D4AF37]" aria-hidden="true" />
              <span>{siteConfig.email}</span>
            </a>
            <a
              href={buildQuickEstimationWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white hover:text-[#2DD4BF] transition-colors font-semibold tabular-nums"
            >
              <MessageCircle className="w-3 h-3 text-[#25D366]" aria-hidden="true" />
              <span>WhatsApp: {siteConfig.displayPhone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div
        ref={navRef}
        onMouseLeave={handleMouseLeave}
        className="relative bg-[#0B1B34] border-b border-[#14B8A6]/35"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-3">
          {/* Official Brand Logo (original uploaded image unchanged) */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 group"
            aria-label="Record Writing 4YLL Home"
          >
            <img
              src={siteConfig.logoPath}
              alt="Record Writing 4YLL official logo"
              className="w-10 h-10 rounded-full object-cover border-2 border-[#D4AF37] bg-white shadow-sm shrink-0 transition-transform duration-300 group-hover:scale-105"
            />
            <div className="leading-tight">
              <span className="block font-display text-[15px] sm:text-base font-bold text-white group-hover:text-[#2DD4BF] transition-colors whitespace-nowrap">
                {siteConfig.businessName}
              </span>
              <span className="hidden sm:block text-[10px] font-medium text-[#D4AF37] whitespace-nowrap tracking-wide">
                Academic Studio · Hyderabad
              </span>
            </div>
          </Link>

          {/* Desktop Horizontal Navigation — ALL 8 Main Sections Visible Directly */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center justify-center gap-0.5 flex-1 min-w-0 px-2"
          >
            {mainNavigation.map((section) => {
              const active = isSectionActive(section);
              const isOpen = openDropdownId === section.id;

              return (
                <div
                  key={section.id}
                  onMouseEnter={() => handleMouseEnter(section.id)}
                  className="relative"
                >
                  <div
                    className={`flex items-center rounded-lg transition-colors duration-200 ${
                      active
                        ? 'bg-[#112647] border border-[#14B8A6]/55'
                        : isOpen
                          ? 'bg-[#112647] border border-[#D4AF37]/40'
                          : 'border border-transparent hover:bg-[#112647]/70'
                    }`}
                  >
                    <Link
                      to={section.to}
                      onClick={() => setOpenDropdownId(null)}
                      className={`pl-2.5 pr-1 py-2 text-[12px] 2xl:text-[13px] whitespace-nowrap transition-colors ${
                        active || isOpen
                          ? 'text-white font-semibold'
                          : 'text-[#E2E8F0] hover:text-white font-medium'
                      }`}
                    >
                      {section.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdownId((prev) => (prev === section.id ? null : section.id))
                      }
                      aria-expanded={isOpen}
                      aria-haspopup="menu"
                      aria-label={`Toggle ${section.label} submenu`}
                      className="pr-2 pl-0.5 py-2 text-[#94A3B8] hover:text-[#2DD4BF] transition-colors cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#D4AF37]' : active ? 'text-[#2DD4BF]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openEstimateModal()}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg text-xs font-bold bg-gradient-to-r from-[#0D9488] to-[#1D4ED8] hover:from-[#0F766E] hover:to-[#1E40AF] text-white border border-[#2DD4BF]/40 shadow-md shadow-[#0D9488]/20 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
            >
              <Calculator className="w-3.5 h-3.5 text-[#FDE68A]" aria-hidden="true" />
              <span>Get Estimation</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#334155] bg-[#112647] text-white hover:border-[#2DD4BF]/60 transition-colors cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-[#2DD4BF]" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop Animated Mega-Menu Panel */}
        <AnimatePresence>
          {activeDropdownSection && (
            <motion.div
              key={activeDropdownSection.id}
              role="menu"
              aria-label={`${activeDropdownSection.label} submenu`}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={clearHoverTimeout}
              onMouseLeave={handleMouseLeave}
              className="hidden xl:block absolute left-0 right-0 top-full bg-[#FBF7F0] border-b-2 border-[#D4AF37] shadow-2xl shadow-[#071224]/30 z-50"
            >
              <div className="max-w-[1440px] mx-auto px-6 lg:px-8 py-6 grid grid-cols-12 gap-6 items-start">
                {/* Left Section Highlight Panel */}
                <div className="col-span-4 rounded-2xl bg-gradient-to-br from-[#0B1B34] via-[#112647] to-[#12326B] text-white p-6 border border-[#14B8A6]/35 shadow-lg">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2DD4BF]">
                    Dedicated Section
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-white leading-tight">
                    {activeDropdownSection.label}
                  </h3>
                  <p className="mt-2.5 text-xs text-[#CBD5E1] leading-relaxed">
                    {activeDropdownSection.tagline}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <Link
                      to={activeDropdownSection.to}
                      onClick={() => setOpenDropdownId(null)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-[#0B1B34] hover:bg-[#EAF6F5] text-xs font-bold transition-colors"
                    >
                      <span>{activeDropdownSection.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0D9488]" aria-hidden="true" />
                    </Link>
                    <a
                      href={buildQuickEstimationWhatsAppUrl(activeDropdownSection.label)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>

                {/* Right Multi-Column Subsections Grid */}
                <div className="col-span-8 grid grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {activeDropdownSection.items.map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      role="menuitem"
                      onClick={() => setOpenDropdownId(null)}
                      className="group rounded-xl p-3 bg-white border border-[#CBD5E1]/80 hover:border-[#0D9488] hover:bg-[#EAF6F5] transition-all flex flex-col justify-between"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-bold text-[#0B1B34] group-hover:text-[#0D9488] leading-snug">
                          {item.label}
                        </span>
                        <ArrowRight
                          className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#0D9488] group-hover:translate-x-0.5 transition-all shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      </div>
                      {item.description && (
                        <span className="mt-1 text-[11px] text-[#475569] leading-snug">
                          {item.description}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile & Tablet Drawer with Expandable Accordion Submenus */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="xl:hidden border-t border-[#14B8A6]/30 bg-[#0B1B34] overflow-hidden shadow-2xl"
          >
            <div className="max-h-[78vh] overflow-y-auto px-4 py-4 space-y-2">
              {mainNavigation.map((section) => {
                const isExpanded = mobileExpandedId === section.id;
                const active = isSectionActive(section);
                return (
                  <div
                    key={section.id}
                    className={`rounded-xl border overflow-hidden transition-colors ${
                      active
                        ? 'border-[#14B8A6]/60 bg-[#112647]'
                        : 'border-[#1E3A5F] bg-[#0F213E]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        to={section.to}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex-1 px-4 py-3 text-sm font-semibold text-white hover:text-[#2DD4BF] transition-colors"
                      >
                        {section.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpandedId((prev) => (prev === section.id ? null : section.id))
                        }
                        aria-expanded={isExpanded}
                        aria-label={`Expand ${section.label}`}
                        className="px-4 py-3 text-[#CBD5E1] hover:text-[#D4AF37] border-l border-white/10 cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-[#D4AF37]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.18 }}
                          className="overflow-hidden border-t border-white/10 bg-[#071224]"
                        >
                          <div className="p-2.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                            {section.items.map((item) => (
                              <Link
                                key={item.label}
                                to={item.to}
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs text-[#E2E8F0] hover:bg-[#112647] hover:text-[#2DD4BF] transition-colors"
                              >
                                <span>{item.label}</span>
                                <ArrowRight className="w-3 h-3 text-[#D4AF37] shrink-0" aria-hidden="true" />
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="pt-3 border-t border-[#1E3A5F] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openEstimateModal();
                  }}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#1D4ED8] text-white text-xs font-bold cursor-pointer"
                >
                  <Calculator className="w-4 h-4 text-[#FDE68A]" aria-hidden="true" />
                  <span>Get Price Estimation</span>
                </button>
                <a
                  href={siteConfig.telHref}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[#334155] bg-[#112647] text-white text-xs font-semibold tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Call {siteConfig.displayPhone}</span>
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
