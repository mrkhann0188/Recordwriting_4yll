import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, Instagram, Mail, ArrowRight } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { mainNavigation } from '../data/navigationData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1B34] text-[#F1F5F9] border-t-2 border-[#D4AF37]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <img
                src={siteConfig.logoPath}
                alt="Record Writing 4YLL official logo"
                className="w-12 h-12 rounded-full object-cover border-2 border-[#D4AF37] bg-white shrink-0"
              />
              <div>
                <span className="block font-display text-lg font-bold text-white group-hover:text-[#2DD4BF] transition-colors">
                  {siteConfig.businessName}
                </span>
                <span className="block text-xs text-[#D4AF37]">
                  Hyderabad &amp; International Desk
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#CBD5E1]">
              {siteConfig.tagline} Practical records, handwritten &amp; online assignments, thesis
              formatting, project reports, PPTs, and academic documentation support.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#112647] border border-[#1E3A5F] hover:border-[#2DD4BF] text-xs text-[#E2E8F0] hover:text-[#2DD4BF] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                <span>{siteConfig.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* 8 Main Sections */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#2DD4BF] mb-4">
              Main Sections
            </h2>
            <ul className="space-y-2.5 text-sm">
              {mainNavigation.map((sec) => (
                <li key={sec.id}>
                  <Link
                    to={sec.to}
                    className="inline-flex items-center gap-1.5 text-[#CBD5E1] hover:text-[#2DD4BF] transition-colors"
                  >
                    <ArrowRight className="w-3 h-3 text-[#D4AF37]" aria-hidden="true" />
                    <span>{sec.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Service Shortcuts */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#2DD4BF] mb-4">
              Popular Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/record-writing#engineering-practical-records"
                  className="text-[#CBD5E1] hover:text-[#FDE68A] transition-colors"
                >
                  Engineering Practical Records
                </Link>
              </li>
              <li>
                <Link
                  to="/record-writing#intermediate-practical-records"
                  className="text-[#CBD5E1] hover:text-[#FDE68A] transition-colors"
                >
                  Intermediate MPC &amp; BiPC Records
                </Link>
              </li>
              <li>
                <Link
                  to="/record-writing#pharmacy-medical-records"
                  className="text-[#CBD5E1] hover:text-[#FDE68A] transition-colors"
                >
                  Pharmacy &amp; Medical Records
                </Link>
              </li>
              <li>
                <Link
                  to="/online-academic-support#ppt-presentation-designing"
                  className="text-[#CBD5E1] hover:text-[#FDE68A] transition-colors"
                >
                  PPT &amp; Presentation Designing
                </Link>
              </li>
              <li>
                <Link
                  to="/online-academic-support#pdf-to-word-conversion"
                  className="text-[#CBD5E1] hover:text-[#FDE68A] transition-colors"
                >
                  PDF to Word Conversion
                </Link>
              </li>
              <li>
                <Link
                  to="/thesis-dissertation"
                  className="text-[#CBD5E1] hover:text-[#FDE68A] transition-colors"
                >
                  Thesis &amp; Dissertation Formatting
                </Link>
              </li>
              <li>
                <Link
                  to="/contact#upload-requirements"
                  className="text-[#CBD5E1] hover:text-[#FDE68A] transition-colors"
                >
                  Upload Requirements
                </Link>
              </li>
              <li>
                <Link
                  to="/contact#track-order"
                  className="text-[#CBD5E1] hover:text-[#FDE68A] transition-colors"
                >
                  Track Your Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#2DD4BF] mb-4">
              Contact Details
            </h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5 text-[#CBD5E1]">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${siteConfig.businessName}!\n\nI would like to enquire about your services and request a quotation.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-white hover:text-[#2DD4BF] transition-colors tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
                  <span>WhatsApp: {siteConfig.displayPhone}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.telHref}
                  className="flex items-center gap-2.5 text-white hover:text-[#2DD4BF] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <span>Call: {siteConfig.displayPhone}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.emailHref}
                  className="flex items-center gap-2.5 text-[#CBD5E1] hover:text-[#2DD4BF] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-[#1E3A5F] bg-[#071224]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[#94A3B8] pb-20 sm:pb-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-1">
            <span>{siteConfig.streetAddress}</span>
            <span>Records from ₹400 · Assignments from ₹50</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <Link to="/privacy-policy" className="hover:text-[#2DD4BF] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-[#2DD4BF] transition-colors">
              Terms
            </Link>
            <span>© {year} {siteConfig.businessName}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
