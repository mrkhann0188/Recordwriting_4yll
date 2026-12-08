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
    to: '/services#major-minor-projects',
    label: 'Major & Minor Projects',
    desc: 'Research guidance, report formatting & PPT support',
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
    <header className="sticky top-0 z-40 bg-[#F7F0E8]/95 backdrop-blur-md border-b border-[#17243D]/15 shadow-sm shadow-[#17243D]/8">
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
            className="w-9 h-9 rounded-full object-cover ring-2 ring-[#D94F87]/70 bg-white shrink-0"
          />
          <span className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#17243D] whitespace-nowrap shrink-0">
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
                  ? 'text-[#17243D] border-[#D94F87] font-semibold'
                  : 'text-[#17243D]/80 border-transparent hover:text-[#D94F87] hover:border-[#D94F87]/60'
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
                  ? 'text-[#17243D] border-[#D94F87] font-semibold'
                  : 'text-[#17243D]/80 border-transparent hover:text-[#D94F87] hover:border-[#D94F87]/60'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  desktopDropdownOpen ? 'rotate-180 text-[#D94F87]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {desktopDropdownOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full pt-2 w-80 z-50"
              >
                <div className="rounded-2xl bg-[#F7F0E8] border border-[#17243D]/15 shadow-xl shadow-[#17243D]/15 p-2 space-y-1">
                  {serviceDropdownLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      onClick={() => setDesktopDropdownOpen(false)}
                      className="block px-3.5 py-2.5 rounded-xl bg-[#F2DCE6]/45 hover:bg-[#F2DCE6] border border-transparent hover:border-[#17243D]/15 transition-colors group"
                    >
                      <span className="block text-sm font-semibold text-[#17243D] group-hover:text-[#BE3B72] transition-colors">
                        {item.label}
                      </span>
                      <span className="block text-xs text-[#625966] mt-0.5">{item.desc}</span>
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
                    ? 'text-[#17243D] border-[#D94F87] font-semibold'
                    : 'text-[#17243D]/80 border-transparent hover:text-[#D94F87] hover:border-[#D94F87]/60'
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
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#D94F87] text-[#FFFFFF] hover:bg-[#BE3B72] shadow-sm shadow-[#D94F87]/25 transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#FFFFFF]" aria-hidden="true" />
            <span>WhatsApp Enquiry</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#17243D]/20 bg-[#F2DCE6] text-[#17243D] hover:bg-[#E9DFF0] transition-colors"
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

      {/* Expandable Mobile / Tablet Navigation Drawer — Warm Cream & Blush */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[#17243D]/15 bg-[#F7F0E8] px-4 pt-3 pb-6 shadow-2xl max-h-[82vh] overflow-y-auto"
        >
          <div className="flex flex-col space-y-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3.5 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#DDE5F1] text-[#17243D] font-semibold'
                    : 'text-[#302B32] hover:bg-[#F2DCE6] hover:text-[#17243D]'
                }`
              }
            >
              Home
            </NavLink>

            {/* Expandable Services Submenu on Mobile */}
            <div className="rounded-xl bg-[#F2DCE6] border border-[#17243D]/15 overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className="w-full px-3.5 py-3 flex items-center justify-between text-sm font-semibold text-[#17243D]"
              >
                <span>Services &amp; Divisions</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#D94F87] transition-transform duration-150 ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileServicesOpen && (
                <div className="px-2 pb-2 space-y-1 border-t border-[#17243D]/10 pt-2 bg-[#F7F0E8]">
                  {serviceDropdownLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block px-3 py-2.5 rounded-lg text-sm text-[#17243D] bg-[#E9DFF0]/55 hover:bg-[#DDE5F1] transition-colors"
                    >
                      <span className="block font-semibold">{item.label}</span>
                      <span className="block text-[11px] text-[#625966]">{item.desc}</span>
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
                      ? 'bg-[#DDE5F1] text-[#17243D] font-semibold'
                      : 'text-[#302B32] hover:bg-[#F2DCE6] hover:text-[#17243D]'
                  }`
                }
              >
                {item.label === 'Guides' ? 'Blog & Academic Guides' : item.label}
              </NavLink>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-[#17243D]/15 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={enquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-sm font-semibold hover:bg-[#BE3B72] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
            <a
              href={siteConfig.telHref}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[#17243D]/20 bg-[#17243D] text-[#F7F0E8] text-sm font-medium hover:bg-[#233558] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
              <span>Call {siteConfig.displayPhone}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
