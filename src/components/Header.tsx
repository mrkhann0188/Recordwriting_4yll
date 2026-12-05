import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, ChevronDown } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

const serviceDropdownLinks = [
  {
    to: '/services',
    label: 'All Services',
    desc: 'Complete catalog of academic & record services',
  },
  {
    to: '/services#record-writing',
    label: 'Record Writing',
    desc: 'Practical & lab records starting at ₹400',
  },
  {
    to: '/assignment-help',
    label: 'Assignment Help',
    desc: '13+ academic subject categories from ₹50',
  },
  {
    to: '/online-assignments',
    label: 'Online Assignment Assistance',
    desc: 'Typed Word/PDF, coding & LMS files from ₹50',
  },
  {
    to: '/thesis-dissertation',
    label: 'Thesis & Dissertation',
    desc: 'Dedicated PG, Medical & PhD division',
  },
];

const primaryNavLinks = [
  { to: '/courses', label: 'Courses' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/blog', label: 'Guides' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    setDesktopDropdownOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDesktopDropdownOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDesktopDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const isServiceRoute = [
    '/services',
    '/assignment-help',
    '/online-assignments',
    '/thesis-dissertation',
  ].includes(location.pathname);

  const enquiryUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.businessName}, I would like to enquire about your record writing and academic assistance services.`,
  );

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#142B52]/10 shadow-sm shadow-[#142B52]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Lockup */}
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0 focus-visible:rounded-md"
          aria-label="Record Writing 4YLL Home"
        >
          <img
            src={siteConfig.logoPath}
            alt="Record Writing 4YLL official logo"
            className="w-9 h-9 rounded-full object-cover ring-2 ring-[#D5A642]/60 bg-white shrink-0"
          />
          <span className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#142B52] whitespace-nowrap shrink-0">
            {siteConfig.businessName}
          </span>
        </Link>

        {/* Zone 2: Clean Single-Line Navigation with Services Dropdown (Desktop lg+) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium"
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                isActive
                  ? 'text-[#142B52] border-[#D5A642] font-semibold'
                  : 'text-[#142B52]/80 border-transparent hover:text-[#D5A642] hover:border-[#D5A642]/60'
              }`
            }
          >
            Home
          </NavLink>

          {/* Services Dropdown Menu */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDesktopDropdownOpen(true)}
            onMouseLeave={() => setDesktopDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDesktopDropdownOpen((prev) => !prev)}
              aria-expanded={desktopDropdownOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                isServiceRoute
                  ? 'text-[#142B52] border-[#D5A642] font-semibold'
                  : 'text-[#142B52]/80 border-transparent hover:text-[#D5A642] hover:border-[#D5A642]/60'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  desktopDropdownOpen ? 'rotate-180 text-[#D5A642]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {desktopDropdownOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full pt-2 w-80 z-50"
              >
                <div className="rounded-2xl bg-[#FFFFFF] border border-[#142B52]/15 shadow-xl shadow-[#142B52]/12 p-2 space-y-0.5">
                  {serviceDropdownLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      onClick={() => setDesktopDropdownOpen(false)}
                      className="block px-3.5 py-2.5 rounded-xl hover:bg-[#FFF6E8] transition-colors group"
                    >
                      <span className="block text-sm font-semibold text-[#142B52] group-hover:text-[#244A7C] transition-colors">
                        {item.label}
                      </span>
                      <span className="block text-xs text-[#667085] mt-0.5">{item.desc}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {primaryNavLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  isActive
                    ? 'text-[#142B52] border-[#D5A642] font-semibold'
                    : 'text-[#142B52]/80 border-transparent hover:text-[#D5A642] hover:border-[#D5A642]/60'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={enquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#142B52] text-[#FFFFFF] hover:bg-[#244A7C] border border-[#142B52] transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#D5A642]" aria-hidden="true" />
            <span>WhatsApp Enquiry</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#142B52]/20 bg-[#EAF1FA]/60 text-[#142B52] hover:bg-[#EAF1FA] transition-colors"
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

      {/* Expandable Mobile / Tablet Navigation Drawer — Pure White & Navy */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[#142B52]/10 bg-[#FFFFFF] px-4 pt-3 pb-6 shadow-2xl max-h-[82vh] overflow-y-auto"
        >
          <div className="flex flex-col space-y-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3.5 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EAF1FA] text-[#142B52] font-semibold'
                    : 'text-[#202938] hover:bg-[#FFF6E8] hover:text-[#142B52]'
                }`
              }
            >
              Home
            </NavLink>

            {/* Expandable Services Submenu on Mobile */}
            <div className="rounded-xl bg-[#FFF6E8] border border-[#F5EBDD] overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className="w-full px-3.5 py-3 flex items-center justify-between text-sm font-semibold text-[#142B52]"
              >
                <span>Services &amp; Divisions</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#D5A642] transition-transform duration-150 ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileServicesOpen && (
                <div className="px-2 pb-2 space-y-1 border-t border-[#F5EBDD] pt-2 bg-[#FFFFFF]">
                  {serviceDropdownLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block px-3 py-2.5 rounded-lg text-sm text-[#142B52] hover:bg-[#EAF1FA] transition-colors"
                    >
                      <span className="block font-semibold">{item.label}</span>
                      <span className="block text-[11px] text-[#667085]">{item.desc}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {primaryNavLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `px-3.5 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EAF1FA] text-[#142B52] font-semibold'
                      : 'text-[#202938] hover:bg-[#FFF6E8] hover:text-[#142B52]'
                  }`
                }
              >
                {item.label === 'Guides' ? 'Blog & Academic Guides' : item.label}
              </NavLink>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-[#142B52]/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={enquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#D5A642] text-[#142B52] text-sm font-semibold hover:bg-[#c69734] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
            <a
              href={siteConfig.telHref}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[#142B52]/20 bg-[#142B52] text-[#FFFFFF] text-sm font-medium hover:bg-[#244A7C] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#D5A642]" aria-hidden="true" />
              <span>Call {siteConfig.displayPhone}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
