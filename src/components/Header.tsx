import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

const navLinks = [
  { to: '/', label: 'Home', mobileLabel: 'Home' },
  { to: '/services', label: 'Services', mobileLabel: 'Services' },
  { to: '/assignment-help', label: 'Assignment Help', mobileLabel: 'Assignment Help' },
  { to: '/thesis-dissertation', label: 'Thesis & Dissertation', mobileLabel: 'Thesis & Dissertation' },
  {
    to: '/online-assignments',
    label: 'Online Assistance',
    mobileLabel: 'Online Assignment Assistance',
  },
  { to: '/gallery', label: 'Gallery', mobileLabel: 'Gallery' },
  { to: '/about', label: 'About Us', mobileLabel: 'About Us' },
  { to: '/contact', label: 'Contact Us', mobileLabel: 'Contact Us' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const enquiryUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.businessName}, I would like to enquire about your record writing and academic assistance services.`,
  );

  return (
    <header className="sticky top-0 z-40 bg-[#071124]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Lockup (Logo + single-line brand name only) */}
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0 focus-visible:rounded-md"
          aria-label="Record Writing 4YLL Home"
        >
          <img
            src={siteConfig.logoPath}
            alt="Record Writing 4YLL official logo"
            className="w-9 h-9 rounded-full object-cover ring-1 ring-amber-400/40 bg-white shrink-0"
          />
          <span className="font-display text-base sm:text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0">
            {siteConfig.businessName}
          </span>
        </Link>

        {/* Zone 2: Clean single-line navigation links (Desktop XL) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-5 text-[13px] font-medium"
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  isActive
                    ? 'text-amber-300 border-amber-400'
                    : 'text-slate-300 border-transparent hover:text-white hover:border-white/30'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action on desktop + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={enquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#f6c445] text-[#071124] hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>WhatsApp Enquiry</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Mobile / Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile Navigation"
          className="xl:hidden border-t border-white/10 bg-[#071124] px-4 pt-3 pb-5 shadow-2xl"
        >
          <div className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-amber-400/15 text-amber-300'
                      : 'text-slate-200 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.mobileLabel}
              </NavLink>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={enquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#f6c445] text-[#071124] text-sm font-semibold hover:bg-amber-300 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
            <a
              href={siteConfig.telHref}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-white/15 bg-white/5 text-white text-sm font-medium hover:bg-white/10 transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-amber-300" aria-hidden="true" />
              <span>Call {siteConfig.displayPhone}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
